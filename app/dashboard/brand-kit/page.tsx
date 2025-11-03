import { BrandKitHeader } from "@/components/brand-kit/brand-kit-header"
import { BrandLogos } from "@/components/brand-kit/brand-logos"
import { BrandColors } from "@/components/brand-kit/brand-colors"
import { BrandTypography } from "@/components/brand-kit/brand-typography"
import { BrandVoice } from "@/components/brand-kit/brand-voice"
import { BrandGuidelines } from "@/components/brand-kit/brand-guidelines"
import { AITrainingStatus } from "@/components/brand-kit/ai-training-status"

export default function BrandKitPage() {
  return (
    <div className="space-y-8">
      <BrandKitHeader />

      <div className="grid lg:grid-cols-2 gap-6">
        <BrandLogos />
        <BrandColors />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <BrandTypography />
        <BrandVoice />
      </div>

      <BrandGuidelines />

      <AITrainingStatus />
    </div>
  )
}
