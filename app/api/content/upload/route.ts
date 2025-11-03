import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo purposes
// In production, use a database like Supabase or Neon
const contentLibrary: any[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { imageUrl, caption, hashtags, cta, platform, brandName, brandData, contentRequest, allResults } = body

    console.log("[v0] Upload request:", { platform, brandName })

    // Create content entry
    const contentEntry = {
      id: `content-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      brandName,
      platform,
      imageUrl,
      caption,
      hashtags,
      cta,
      brandData,
      contentRequest,
      allResults,
      createdAt: new Date().toISOString(),
      status: "draft",
    }

    // Store in library
    contentLibrary.push(contentEntry)

    console.log("[v0] Content saved:", contentEntry.id)
    console.log("[v0] Library size:", contentLibrary.length)

    return NextResponse.json({
      success: true,
      contentId: contentEntry.id,
      message: "Content saved to library successfully",
    })
  } catch (error) {
    console.error("[v0] Upload error:", error)
    return NextResponse.json({ error: "Failed to save content" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    // Return all content from library
    return NextResponse.json({
      success: true,
      content: contentLibrary,
      total: contentLibrary.length,
    })
  } catch (error) {
    console.error("[v0] Get library error:", error)
    return NextResponse.json({ error: "Failed to fetch library" }, { status: 500 })
  }
}
