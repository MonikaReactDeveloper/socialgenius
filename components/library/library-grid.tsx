import { MoreVertical, Heart, MessageCircle, Share2 } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import Image from "next/image"

interface Post {
  id: number
  thumbnail: string
  caption: string
  platforms: string[]
  status: string
  date: string
  engagement: { likes: number; comments: number; shares: number } | null
}

interface LibraryGridProps {
  posts: Post[]
  selectedPosts: number[]
  setSelectedPosts: (posts: number[]) => void
}

const platformColors: Record<string, string> = {
  Instagram: "bg-gradient-to-br from-purple-500 to-pink-500",
  Facebook: "bg-blue-600",
  Twitter: "bg-sky-500",
  LinkedIn: "bg-blue-700",
  TikTok: "bg-black",
}

const statusColors: Record<string, string> = {
  Published: "bg-success",
  Scheduled: "bg-info",
  Draft: "bg-muted text-foreground",
}

export function LibraryGrid({ posts, selectedPosts, setSelectedPosts }: LibraryGridProps) {
  const togglePost = (postId: number) => {
    setSelectedPosts(
      selectedPosts.includes(postId) ? selectedPosts.filter((id) => id !== postId) : [...selectedPosts, postId],
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <div key={post.id} className="bg-background rounded-2xl shadow-sm overflow-hidden card-hover group relative">
          {/* Checkbox */}
          <div className="absolute top-4 left-4 z-10">
            <Checkbox
              checked={selectedPosts.includes(post.id)}
              onCheckedChange={() => togglePost(post.id)}
              className="bg-background shadow-lg"
            />
          </div>

          {/* Status Badge */}
          <div className="absolute top-4 right-4 z-10">
            <div className={`${statusColors[post.status]} text-white text-xs px-3 py-1 rounded-full font-medium`}>
              {post.status}
            </div>
          </div>

          {/* Thumbnail */}
          <div className="relative aspect-square bg-gradient-to-br from-primary/20 to-secondary/20">
            <Image src={post.thumbnail || "/placeholder.svg"} alt="Post thumbnail" fill className="object-cover" />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
              {post.engagement && (
                <div className="flex items-center gap-4 text-white text-sm">
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    {post.engagement.likes}
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    {post.engagement.comments}
                  </div>
                  <div className="flex items-center gap-1">
                    <Share2 className="w-4 h-4" />
                    {post.engagement.shares}
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2 mt-2">
                <button className="flex-1 bg-background text-foreground px-4 py-2 rounded-lg font-medium hover:bg-background/90 transition-colors">
                  Edit
                </button>
                <button className="flex-1 bg-background text-foreground px-4 py-2 rounded-lg font-medium hover:bg-background/90 transition-colors">
                  Duplicate
                </button>
                <button className="bg-background text-foreground p-2 rounded-lg hover:bg-background/90 transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <p className="text-foreground font-medium line-clamp-2 mb-3">{post.caption}</p>

            <div className="flex items-center justify-between">
              {/* Platform Badges */}
              <div className="flex items-center gap-1">
                {post.platforms.slice(0, 3).map((platform, index) => (
                  <div
                    key={platform}
                    className={`w-8 h-8 rounded-full ${platformColors[platform]} flex items-center justify-center text-white text-xs font-bold ${
                      index > 0 ? "-ml-2" : ""
                    } border-2 border-background`}
                  >
                    {platform[0]}
                  </div>
                ))}
                {post.platforms.length > 3 && (
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-foreground text-xs font-bold -ml-2 border-2 border-background">
                    +{post.platforms.length - 3}
                  </div>
                )}
              </div>

              {/* Date */}
              <div className="text-xs text-foreground-muted">
                {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
