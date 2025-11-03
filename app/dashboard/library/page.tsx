"use client"

import { useState } from "react"
import { LibraryHeader } from "@/components/library/library-header"
import { LibraryFilters } from "@/components/library/library-filters"
import { LibraryGrid } from "@/components/library/library-grid"
import { LibraryList } from "@/components/library/library-list"
import { LibraryEmpty } from "@/components/library/library-empty"

const mockPosts = [
  {
    id: 1,
    thumbnail: "/placeholder.svg?height=400&width=400",
    caption:
      "Excited to announce our new product launch! Check out the amazing features that will transform your workflow...",
    platforms: ["Instagram", "Facebook", "Twitter"],
    status: "Published",
    date: "2024-10-10",
    engagement: { likes: 1234, comments: 89, shares: 45 },
  },
  {
    id: 2,
    thumbnail: "/placeholder.svg?height=400&width=400",
    caption: "Behind the scenes of our creative process. Swipe to see how we bring ideas to life...",
    platforms: ["Instagram", "TikTok"],
    status: "Scheduled",
    date: "2024-10-12",
    engagement: null,
  },
  {
    id: 3,
    thumbnail: "/placeholder.svg?height=400&width=400",
    caption: "Tips for growing your social media presence in 2025. Save this post for later reference...",
    platforms: ["LinkedIn", "Twitter"],
    status: "Draft",
    date: "2024-10-09",
    engagement: null,
  },
  {
    id: 4,
    thumbnail: "/placeholder.svg?height=400&width=400",
    caption: "Customer success story: How we helped increase engagement by 150% in just 3 months...",
    platforms: ["LinkedIn", "Facebook"],
    status: "Published",
    date: "2024-10-08",
    engagement: { likes: 892, comments: 56, shares: 23 },
  },
  {
    id: 5,
    thumbnail: "/placeholder.svg?height=400&width=400",
    caption: "Join us for our upcoming webinar on social media marketing strategies that actually work...",
    platforms: ["Instagram", "Facebook", "LinkedIn"],
    status: "Scheduled",
    date: "2024-10-15",
    engagement: null,
  },
  {
    id: 6,
    thumbnail: "/placeholder.svg?height=400&width=400",
    caption: "Monday motivation: Start your week with these productivity tips from our team...",
    platforms: ["Instagram", "Twitter"],
    status: "Published",
    date: "2024-10-07",
    engagement: { likes: 567, comments: 34, shares: 12 },
  },
]

export default function LibraryPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedPosts, setSelectedPosts] = useState<number[]>([])
  const [posts] = useState(mockPosts)

  return (
    <div className="space-y-6">
      <LibraryHeader totalPosts={posts.length} />
      <LibraryFilters viewMode={viewMode} setViewMode={setViewMode} />

      {posts.length === 0 ? (
        <LibraryEmpty />
      ) : viewMode === "grid" ? (
        <LibraryGrid posts={posts} selectedPosts={selectedPosts} setSelectedPosts={setSelectedPosts} />
      ) : (
        <LibraryList posts={posts} selectedPosts={selectedPosts} setSelectedPosts={setSelectedPosts} />
      )}

      {selectedPosts.length > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-foreground text-background rounded-full shadow-2xl px-6 py-4 flex items-center gap-4 z-50">
          <span className="font-medium">{selectedPosts.length} posts selected</span>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 rounded-full bg-error hover:bg-error/90 transition-colors">Delete</button>
            <button className="px-4 py-2 rounded-full bg-info hover:bg-info/90 transition-colors">Reschedule</button>
            <button className="px-4 py-2 rounded-full bg-success hover:bg-success/90 transition-colors">Export</button>
            <button
              onClick={() => setSelectedPosts([])}
              className="px-4 py-2 rounded-full bg-background-muted text-foreground hover:bg-background transition-colors"
            >
              Deselect All
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
