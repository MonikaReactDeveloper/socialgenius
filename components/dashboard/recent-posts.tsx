import { Button } from "@/components/ui/button"
import { MoreVertical } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Clock } from "lucide-react" // Import Clock component

const posts = [
  {
    id: 1,
    thumbnail: "/placeholder.svg?height=80&width=80",
    caption: "Excited to announce our new product launch! Check out the amazing features...",
    platforms: ["Instagram", "Facebook", "Twitter"],
    status: "Published",
    statusColor: "bg-success",
    date: "2 hours ago",
    engagement: { likes: 1234, comments: 89, shares: 45 },
  },
  {
    id: 2,
    thumbnail: "/placeholder.svg?height=80&width=80",
    caption: "Behind the scenes of our creative process. Swipe to see more...",
    platforms: ["Instagram", "TikTok"],
    status: "Scheduled",
    statusColor: "bg-info",
    date: "Tomorrow at 2:00 PM",
    engagement: null,
  },
  {
    id: 3,
    thumbnail: "/placeholder.svg?height=80&width=80",
    caption: "Tips for growing your social media presence in 2025...",
    platforms: ["LinkedIn", "Twitter"],
    status: "Draft",
    statusColor: "bg-muted",
    date: "Edited 1 day ago",
    engagement: null,
  },
  {
    id: 4,
    thumbnail: "/placeholder.svg?height=80&width=80",
    caption: "Customer success story: How we helped increase engagement by 150%...",
    platforms: ["LinkedIn", "Facebook"],
    status: "Published",
    statusColor: "bg-success",
    date: "3 days ago",
    engagement: { likes: 892, comments: 56, shares: 23 },
  },
  {
    id: 5,
    thumbnail: "/placeholder.svg?height=80&width=80",
    caption: "Join us for our upcoming webinar on social media marketing strategies...",
    platforms: ["Instagram", "Facebook", "LinkedIn"],
    status: "Scheduled",
    statusColor: "bg-info",
    date: "Next week",
    engagement: null,
  },
]

const platformColors: Record<string, string> = {
  Instagram: "bg-gradient-to-br from-purple-500 to-pink-500",
  Facebook: "bg-blue-600",
  Twitter: "bg-sky-500",
  LinkedIn: "bg-blue-700",
  TikTok: "bg-black",
}

export function RecentPosts() {
  return (
    <div className="bg-background rounded-2xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-heading font-bold text-foreground">Recent Posts</h2>
        <Link href="/dashboard/library">
          <Button variant="ghost" className="text-primary">
            View All Posts →
          </Button>
        </Link>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="flex items-center gap-4 p-4 rounded-xl hover:bg-background-subtle transition-colors"
          >
            {/* Thumbnail */}
            <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
              <Image src={post.thumbnail || "/placeholder.svg"} alt="Post thumbnail" fill className="object-cover" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-foreground font-medium line-clamp-2 mb-2">{post.caption}</p>
              <div className="flex items-center gap-2 flex-wrap">
                {/* Platform badges */}
                {post.platforms.map((platform) => (
                  <div
                    key={platform}
                    className={`${platformColors[platform]} text-white text-xs px-2 py-1 rounded-full font-medium`}
                  >
                    {platform}
                  </div>
                ))}
              </div>
            </div>

            {/* Status & Date */}
            <div className="flex flex-col items-end gap-2 flex-shrink-0">
              <div className={`${post.statusColor} text-white text-xs px-3 py-1 rounded-full font-medium`}>
                {post.status}
              </div>
              <div className="text-xs text-foreground-muted flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {post.date}
              </div>
            </div>

            {/* Actions */}
            <Button variant="ghost" size="icon" className="flex-shrink-0">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
