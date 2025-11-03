"use client"

import { Search, Bell, HelpCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function DashboardTopBar() {
  return (
    <header className="fixed top-0 left-0 right-0 lg:left-[280px] h-20 bg-background-card/80 backdrop-blur-xl border-b border-border z-40">
      <div className="h-full px-6 lg:px-8 flex items-center justify-between gap-4">
        <div className="lg:hidden flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-orange to-accent-green flex items-center justify-center shadow-glow">
            <span className="text-white text-sm font-bold">SG</span>
          </div>
        </div>

        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full h-12 pl-12 rounded-full bg-white/5 border-white/10 text-white placeholder:text-foreground-muted"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="relative rounded-full h-12 w-12 hover:bg-white/5">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent-orange rounded-full" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 hidden sm:flex hover:bg-white/5">
            <HelpCircle className="w-5 h-5" />
          </Button>
          <Avatar className="w-10 h-10 cursor-pointer border-2 border-white/10">
            <AvatarImage src="/placeholder.svg?height=40&width=40" />
            <AvatarFallback>AC</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
