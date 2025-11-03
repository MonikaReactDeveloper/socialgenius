import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import Link from "next/link"

export function LandingHero() {
  return (
    <section className="relative pt-40 pb-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-accent-orange/10 via-transparent to-accent-green/10" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-orange/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-green/20 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-white text-sm font-medium mb-10 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green"></span>
          </span>
          AI-Powered Content Generation
        </div>

        <h1 className="text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-8 text-balance leading-tight">
          Create Scroll-Stopping Social Content in{" "}
          <span className="bg-gradient-to-r from-accent-orange to-accent-green bg-clip-text text-transparent">
            Seconds
          </span>
        </h1>

        <p className="text-xl lg:text-2xl text-foreground-muted mb-14 max-w-3xl mx-auto leading-relaxed">
          AI generates beautiful, on-brand posts from your vision. Review, edit, and publish to all platforms instantly.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-16">
          <Link href="/sign-up">
            <Button size="lg" className="h-14 px-10 text-lg font-semibold">
              Start Creating Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="h-14 px-10 text-lg font-semibold bg-transparent">
            <Play className="mr-2 w-5 h-5" />
            Watch Demo
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-foreground-muted">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            No credit card required
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            5-min setup
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Cancel anytime
          </div>
        </div>

        {/* Hero mockup */}
        <div className="mt-20 relative">
          <div className="absolute inset-0 gradient-primary opacity-20 blur-3xl" />
          <div className="relative bg-background rounded-3xl shadow-2xl border border-border p-8">
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-2xl gradient-primary flex items-center justify-center">
                  <Play className="w-10 h-10 text-white" />
                </div>
                <p className="text-foreground-muted">Dashboard Preview</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
