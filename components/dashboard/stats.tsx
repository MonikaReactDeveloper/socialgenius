import { Zap, TrendingUp, Clock, Sparkles } from "lucide-react"

const stats = [
  {
    label: "Posts Created",
    value: "127",
    icon: Zap,
  },
  {
    label: "Avg Engagement",
    value: "89%",
    icon: TrendingUp,
  },
  {
    label: "Scheduled",
    value: "23",
    icon: Clock,
  },
  {
    label: "Credits Left",
    value: "8.2k",
    icon: Sparkles,
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div key={stat.label} className="bg-background rounded-2xl shadow-sm p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-5xl font-heading font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-sm text-foreground-muted">{stat.label}</div>
              </div>
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
