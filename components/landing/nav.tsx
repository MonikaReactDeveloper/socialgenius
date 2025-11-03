import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export function LandingNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-heading font-bold gradient-text">SocialGenius</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-foreground-muted hover:text-foreground transition-colors">
            Features
          </Link>
          <Link href="#how-it-works" className="text-foreground-muted hover:text-foreground transition-colors">
            How It Works
          </Link>
          <Link href="#pricing" className="text-foreground-muted hover:text-foreground transition-colors">
            Pricing
          </Link>
          <Link href="#" className="text-foreground-muted hover:text-foreground transition-colors">
            Enterprise
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/sign-in">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link href="/sign-up">
            <Button className="btn-gradient rounded-full px-6">Get Started</Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}
