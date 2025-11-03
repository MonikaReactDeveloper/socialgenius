import { LandingHero } from "@/components/landing/hero"
import { LandingFeatures } from "@/components/landing/features"
import { LandingHowItWorks } from "@/components/landing/how-it-works"
import { LandingSocialProof } from "@/components/landing/social-proof"
import { LandingPricing } from "@/components/landing/pricing"
import { LandingCTA } from "@/components/landing/cta"
import { LandingFooter } from "@/components/landing/footer"
import { LandingNav } from "@/components/landing/nav"
import LandingEnterprise from "@/components/landing/enterprise"
import LandingAbout from "@/components/landing/about"

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <LandingNav />
      <LandingHero />
      <LandingFeatures />
      <LandingHowItWorks />
      <LandingSocialProof />
      <LandingPricing />
      <LandingEnterprise/>
      <LandingAbout/>
      <LandingCTA />
      <LandingFooter />
    </main>
  )
}
