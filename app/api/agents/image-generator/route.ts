import { NextResponse } from "next/server"
import * as fal from "@fal-ai/serverless-client"

export async function POST(request: Request) {
  try {
    const falKey = process.env.FAL_KEY

    if (!falKey) {
      console.error("[Image Generator] No fal.ai API key found")
      return NextResponse.json({
        imageUrl: "https://placehold.co/1080x1080/8b5cf6/ffffff?text=Add+FAL_KEY",
        prompt: "Placeholder - API key required",
        error: "FAL_KEY environment variable is required.",
      })
    }

    // Configure fal client
    fal.config({
      credentials: falKey,
    })

    const body = await request.json()
    const { caption, brandColors, style, aspectRatio } = body

    console.log("[Image Generator] Received:", body)

    const imagePrompt = `Professional social media image for: ${caption}

Visual style: ${style || "modern and clean"}
Color palette: ${brandColors?.join(", ") || "vibrant and engaging"}
Aspect ratio: ${aspectRatio || "1:1"}
Mood: Eye-catching, engaging, professional

Create a high-quality image that is visually appealing and on-brand.`

    console.log("[Image Generator] Prompt:", imagePrompt)

    const result = await fal.subscribe("fal-ai/flux/schnell", {
      input: {
        prompt: imagePrompt,
        image_size: aspectRatio === "16:9" ? "landscape_16_9" : aspectRatio === "9:16" ? "portrait_9_16" : "square",
        num_images: 1,
      },
      logs: true,
      onQueueUpdate: (update) => {
        if (update.status === "IN_PROGRESS") {
          console.log("[Image Generator] Progress:", update.logs?.map((log: any) => log.message).join("\n"))
        }
      },
    })

    const imageUrl = result.images?.[0]?.url

    if (!imageUrl) {
      throw new Error("No image URL returned from fal.ai")
    }

    console.log("[Image Generator] Image URL:", imageUrl)

    return NextResponse.json({
      imageUrl,
      prompt: imagePrompt,
      aspectRatio: aspectRatio || "1:1",
    })
  } catch (error: any) {
    console.error("[Image Generator] Error:", error.message)

    return NextResponse.json({
      imageUrl: "https://placehold.co/1080x1080/8b5cf6/ffffff?text=Image+Generation+Failed",
      prompt: "Placeholder image",
      error: error.message,
    })
  }
}
