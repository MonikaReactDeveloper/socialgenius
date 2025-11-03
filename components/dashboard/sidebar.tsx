// "use client"

// import Link from "next/link"
// import { usePathname } from "next/navigation"
// import { Sparkles, Home, FolderOpen, Calendar, BarChart3, Palette, Settings, Brain,Users,LoaderPinwheel,Clock,HandHeart } from "lucide-react"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { cn } from "@/lib/utils"

// const navigation = [
//   { name: "Dashboard", href: "/dashboard", icon: Home },
//   { name: "Create Content", href: "/dashboard/create", icon: Sparkles },
//   { name: "AI Studio", href: "/dashboard/create-ai", icon: Brain },
//   { name: "Library", href: "/dashboard/library", icon: FolderOpen },
//    { name: "Caption Generator", href: "/dashboard/caption-generator", icon: LoaderPinwheel },
//     { name: "Best Time to Post", href: "/dashboard/time-engagement", icon: Clock },
//   { name: "Calendar", href: "/dashboard/calendar", icon: Calendar },
//   { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
//   { name: "Brand Kit", href: "/dashboard/brand-kit", icon: Palette },
//     { name: "Engagement Tools", href: "/dashboard/engagement-tools", icon: Users },
//   { name: "Settings", href: "/dashboard/settings", icon: Settings },
//     { name: "Social Media Listening", href: "/dashboard/social-listening", icon: HandHeart },
// ]

// export function DashboardSidebar() {
//   const pathname = usePathname()

//   return (
//     <aside className="max-lg:hidden fixed left-0 top-0 bottom-0 w-[280px] bg-background-card border-r border-border flex flex-col">
//       {/* Logo */}
//       <div className="h-20 flex items-center px-6 border-b border-border">
//         <Link href="/dashboard" className="flex items-center gap-3">
//           <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-orange to-accent-green flex items-center justify-center shadow-glow">
//             <Sparkles className="w-6 h-6 text-white" />
//           </div>
//           <span className="text-xl font-bold text-white">SocialGenius</span>
//         </Link>
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 p-6 space-y-2">
//         {navigation.map((item) => {
//           const Icon = item.icon
//           const isActive = pathname === item.href
//           return (
//             <Link
//               key={item.name}
//               href={item.href}
//               className={cn(
//                 "flex items-center gap-3 px-4 h-12 rounded-xl transition-all font-medium",
//                 isActive ? "bg-white text-black shadow-lg" : "text-foreground-muted hover:bg-white/5 hover:text-white",
//               )}
//             >
//               <Icon className="w-5 h-5" />
//               <span>{item.name}</span>
//             </Link>
//           )
//         })}
//       </nav>

//       {/* User Card */}
//       <div className="p-6 border-t border-border">
//         <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
//           <Avatar className="w-10 h-10">
//             <AvatarImage src="/placeholder.svg?height=40&width=40" />
//             <AvatarFallback>AC</AvatarFallback>
//           </Avatar>
//           <div className="flex-1 min-w-0">
//             <div className="font-medium text-foreground text-sm truncate">Alex Chen</div>
//             <div className="flex items-center gap-1">
//               <span className="text-xs text-foreground-muted">Pro Plan</span>
//               <div className="px-2 py-0.5 rounded-full bg-warning/10 text-warning text-xs font-medium">Gold</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </aside>
//   )
// }
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Sparkles, Home, FolderOpen, Calendar, BarChart3, Palette, Settings, Brain, Users, LoaderPinwheel, Clock, HandHeart } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Create Content", href: "/dashboard/create", icon: Sparkles },
  { name: "AI Studio", href: "/dashboard/create-ai", icon: Brain },
  { name: "Library", href: "/dashboard/library", icon: FolderOpen },
  { name: "Caption Generator", href: "/dashboard/caption-generator", icon: LoaderPinwheel },
  { name: "Best Time to Post", href: "/dashboard/time-engagement", icon: Clock },
  { name: "Calendar", href: "/dashboard/calendar", icon: Calendar },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Brand Kit", href: "/dashboard/brand-kit", icon: Palette },
  { name: "Engagement Tools", href: "/dashboard/engagement-tools", icon: Users },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
  { name: "Social Media Listening", href: "/dashboard/social-listening", icon: HandHeart },
]

// Define user type
interface User {
  name?: string
  image?: string
  plan?: string
  tier?: string
}

interface DashboardSidebarProps {
  user?: User
}

export function DashboardSidebar({ user }: DashboardSidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="max-lg:hidden fixed left-0 top-0 bottom-0 w-[280px] bg-background-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-border">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-orange to-accent-green flex items-center justify-center shadow-glow">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white">SocialGenius</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-6 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 h-12 rounded-xl transition-all font-medium",
                isActive ? "bg-white text-black shadow-lg" : "text-foreground-muted hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* User Card */}
      <div className="p-6 border-t border-border">
        <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
          <Avatar className="w-10 h-10">
            {/* Show user image if available, otherwise fallback */}
            <AvatarImage src={user?.image || ""} />
            <AvatarFallback>
              {user?.name?.split(" ").map((n) => n[0]).join("") || "AC"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-foreground text-sm truncate">{user?.name || "Alex Chen"}</div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-foreground-muted">{user?.plan || "Pro Plan"}</span>
              <div className="px-2 py-0.5 rounded-full bg-warning/10 text-warning text-xs font-medium">{user?.tier || "Gold"}</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
