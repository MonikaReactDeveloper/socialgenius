import { Brain, Share2, Shield, Blocks, Calendar, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI That Gets Your Brand",
    description: "Learns your voice, style, and values to create authentic content",
  },
  {
    icon: Share2,
    title: "Publish Everywhere",
    description: "Instagram, Facebook, LinkedIn, Twitter, TikTok in one click",
  },
  {
    icon: Shield,
    title: "Never Miss Brand Standards",
    description: "Consistent colors, fonts, and tone across all platforms",
  },
  {
    icon: Blocks,
    title: "White-Label Ready",
    description: "Embed in your platform or download for custom use",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Best time predictions for each platform automatically",
  },
  {
    icon: TrendingUp,
    title: "Real Analytics",
    description: "Track what works across all channels in one dashboard",
  },
]

export function LandingFeatures() {
  return (
    <section id="features" className="py-24 px-6 bg-background-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Why Teams Love <span className="gradient-text">SocialGenius</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="bg-background rounded-2xl p-8 shadow-md card-hover">
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-foreground-muted leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
