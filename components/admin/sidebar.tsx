"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  BarChart3,
  Settings,
  UserCog,
  ShieldCheck,
  Database,
  FolderKanban,
  MessageSquare,
  Activity,
  Sparkles,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

// Admin navigation links
const adminNavigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "User Management", href: "/admin/users", icon: Users },
  { name: "Content Review", href: "/admin/content-review", icon: ClipboardList },
  { name: "Reports & Analytics", href: "/admin/reports", icon: BarChart3 },
  { name: "Category Management", href: "/admin/categories", icon: FolderKanban },
  { name: "Database", href: "/admin/database", icon: Database },
  { name: "Moderation", href: "/admin/moderation", icon: ShieldCheck },
    { name: "Set Permission", href: "/admin/permission", icon: ShieldCheck },
  { name: "Feedback & Support", href: "/admin/feedback", icon: MessageSquare },
  { name: "System Logs", href: "/admin/system-logs", icon: Activity },
  { name: "Settings", href: "/admin/settings", icon: Settings },
]

// Define admin type
interface Admin {
  name?: string
  image?: string
  role?: string
  tier?: string
}

interface AdminSidebarProps {
  admin?: Admin
}

export function AdminSidebar({ admin }: AdminSidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="max-lg:hidden fixed left-0 top-0 bottom-0 w-[280px] bg-background-card border-r border-border flex flex-col">
      {/* Logo Section */}
      <div className="h-20 flex items-center px-6 border-b border-border">
        <Link href="/admin/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-green-400 flex items-center justify-center shadow-glow">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white">Admin Panel</span>
        </Link>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-6 space-y-2">
        {adminNavigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 h-12 rounded-xl transition-all font-medium",
                isActive
                  ? "bg-white text-black shadow-lg"
                  : "text-foreground-muted hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Admin Card */}
      <div className="p-6 border-t border-border">
        <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
          <Avatar className="w-10 h-10">
            <AvatarImage src={admin?.image || ""} />
            <AvatarFallback>
              {admin?.name?.split(" ").map((n) => n[0]).join("") || "AD"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-foreground text-sm truncate">
              {admin?.name || "Admin User"}
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-foreground-muted">
                {admin?.role || "Super Admin"}
              </span>
              <div className="px-2 py-0.5 rounded-full bg-warning/10 text-warning text-xs font-medium">
                {admin?.tier || "Level 1"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
