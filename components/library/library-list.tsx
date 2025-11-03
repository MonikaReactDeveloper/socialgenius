import { MoreVertical, Clock } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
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

interface LibraryListProps {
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

export function LibraryList({ posts, selectedPosts, setSelectedPosts }: LibraryListProps) {
  const togglePost = (postId: number) => {
    setSelectedPosts(
      selectedPosts.includes(postId) ? selectedPosts.filter((id) => id !== postId) : [...selectedPosts, postId],
    )
  }

  return (
    <div className="bg-background rounded-2xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-background-subtle border-b border-border">
            <tr>
              <th className="w-12 p-4">
                <Checkbox />
              </th>
              <th className="text-left p-4 font-heading font-semibold text-foreground">Content</th>
              <th className="text-left p-4 font-heading font-semibold text-foreground">Platforms</th>
              <th className="text-left p-4 font-heading font-semibold text-foreground">Status</th>
              <th className="text-left p-4 font-heading font-semibold text-foreground">Engagement</th>
              <th className="text-left p-4 font-heading font-semibold text-foreground">Date</th>
              <th className="w-12 p-4"></th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post, index) => (
              <tr
                key={post.id}
                className={`border-b border-border hover:bg-background-subtle transition-colors ${
                  index % 2 === 0 ? "bg-background" : "bg-background-subtle/50"
                }`}
              >
                <td className="p-4">
                  <Checkbox checked={selectedPosts.includes(post.id)} onCheckedChange={() => togglePost(post.id)} />
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br from-primary/20 to-secondary/20">
                      <Image
                        src={post.thumbnail || "/placeholder.svg"}
                        alt="Post thumbnail"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-foreground font-medium line-clamp-2">{post.caption}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    {post.platforms.map((platform) => (
                      <div
                        key={platform}
                        className={`${platformColors[platform]} text-white text-xs px-2 py-1 rounded-full font-medium`}
                      >
                        {platform}
                      </div>
                    ))}
                  </div>
                </td>
                <td className="p-4">
                  <div
                    className={`${statusColors[post.status]} text-white text-xs px-3 py-1 rounded-full font-medium inline-block`}
                  >
                    {post.status}
                  </div>
                </td>
                <td className="p-4">
                  {post.engagement ? (
                    <div className="text-sm text-foreground-muted">
                      {post.engagement.likes} likes • {post.engagement.comments} comments
                    </div>
                  ) : (
                    <div className="text-sm text-foreground-muted">-</div>
                  )}
                </td>
                <td className="p-4">
                  <div className="text-sm text-foreground-muted flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                </td>
                <td className="p-4">
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-border flex items-center justify-between">
        <div className="text-sm text-foreground-muted">
          Showing 1-{posts.length} of {posts.length} posts
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled className="bg-transparent">
            «
          </Button>
          <Button variant="outline" size="sm" className="gradient-primary text-white border-0 bg-transparent">
            1
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent">
            2
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent">
            3
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent">
            »
          </Button>
        </div>
      </div>
    </div>
  )
}
