"use client"

import { useState } from "react"
import { WizardProgress } from "@/components/create/wizard-progress"
import { BrandInputsStep } from "@/components/create/brand-inputs-step"
import { ContentSettingsStep } from "@/components/create/content-settings-step"
import { GenerationLoadingStep } from "@/components/create/generation-loading-step"
import { ReviewStep } from "@/components/create/review-step"

export default function CreatePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    logo: null,
    brandVoice: "",
    keywords: [] as string[],
    colors: ["#8b5cf6", "#ec4899", "#3b82f6"],
    topic: "",
    platforms: [] as string[],
    tone: "",
    includeHashtags: true,
    includeCTA: true,
    generateVariations: false,
  })

  const totalSteps = 3

  const handleNext = () => {
    if (currentStep === 2) {
      // Start generation
      setCurrentStep(3)
      // Simulate generation
      setTimeout(() => {
        setCurrentStep(4)
      }, 3000)
    } else {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    setCurrentStep(currentStep - 1)
  }

  return (
    <div className="max-w-4xl mx-auto">
      {currentStep <= totalSteps && <WizardProgress currentStep={currentStep} totalSteps={totalSteps} />}

      <div className="mt-12">
        {currentStep === 1 && <BrandInputsStep formData={formData} setFormData={setFormData} onNext={handleNext} />}
        {currentStep === 2 && (
          <ContentSettingsStep formData={formData} setFormData={setFormData} onNext={handleNext} onBack={handleBack} />
        )}
        {currentStep === 3 && <GenerationLoadingStep />}
        {currentStep === 4 && <ReviewStep onBack={handleBack} />}
      </div>
    </div>
  )
}
