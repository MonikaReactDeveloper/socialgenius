import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { baseCopy, image, platforms } = body

    console.log("[Optimizer] Received:", { baseCopy, image, platforms })

    if (!baseCopy || !platforms) {
      return NextResponse.json({ error: "Base copy and platforms are required" }, { status: 400 })
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY!,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 3000,
        messages: [
          {
            role: "user",
            content: `Optimize this social media content for multiple platforms:

Base Caption: ${baseCopy.caption}
Hashtags: ${baseCopy.hashtags?.join(" ") || ""}
CTA: ${baseCopy.cta}

Target Platforms: ${platforms.join(", ")}

For each platform, adapt the content considering:
- Instagram: Visual-first, hashtags, emojis, character limit 2,200
- Facebook: Longer form OK, conversational, character limit 63,206
- Twitter: Concise, 280 chars max, trending hashtags
- LinkedIn: Professional, thought leadership, character limit 3,000
- TikTok: Casual, trendy, short hooks, character limit 2,200

Return ONLY a valid JSON object (no markdown) with this structure:
{
  "instagram": {
    "caption": "optimized caption",
    "hashtags": ["tag1", "tag2"],
    "characterCount": 150
  },
  "facebook": {
    "caption": "optimized caption",
    "hashtags": ["tag1", "tag2"],
    "characterCount": 200
  },
  "twitter": {
    "caption": "optimized caption",
    "hashtags": ["tag1", "tag2"],
    "characterCount": 280
  },
  "linkedin": {
    "caption": "optimized caption",
    "hashtags": ["tag1", "tag2"],
    "characterCount": 250
  },
  "tiktok": {
    "caption": "optimized caption",
    "hashtags": ["tag1", "tag2"],
    "characterCount": 180
  }
}

CRITICAL: Return ONLY the JSON object.`,
          },
        ],
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error("[Optimizer] API Error:", error)
      throw new Error(`API request failed: ${response.status}`)
    }

    const data = await response.json()
    const optimizedText = data.content[0].text

    let cleanedText = optimizedText.trim()
    cleanedText = cleanedText.replace(/```json\n?/g, "")
    cleanedText = cleanedText.replace(/```\n?/g, "")
    cleanedText = cleanedText.trim()

    const optimized = JSON.parse(cleanedText)

    console.log("[Optimizer] Optimized content:", optimized)

    return NextResponse.json({
      platforms: optimized,
      imageUrl: image?.imageUrl || null,
    })
  } catch (error: any) {
    console.error("[Optimizer] Error:", error.message)
    return NextResponse.json({ error: "Failed to optimize content", details: error.message }, { status: 500 })
  }
}
