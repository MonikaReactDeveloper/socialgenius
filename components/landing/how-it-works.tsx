import { Upload, Sparkles, Edit, Send } from "lucide-react"

const steps = [
  {
    number: 1,
    icon: Upload,
    title: "Upload Your Brand",
    description: "Logo, colors, voice guidelines",
  },
  {
    number: 2,
    icon: Sparkles,
    title: "AI Creates Magic",
    description: "Content for all platforms in 30 seconds",
  },
  {
    number: 3,
    icon: Edit,
    title: "Perfect It",
    description: "Review, edit, or regenerate instantly",
  },
  {
    number: 4,
    icon: Send,
    title: "Publish Everywhere",
    description: "Schedule or post immediately",
  },
]

export function LandingHowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Get Started in <span className="gradient-text">4 Simple Steps</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-20" />

          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div key={step.number} className="relative text-center">
                <div className="relative inline-flex items-center justify-center w-32 h-32 rounded-full gradient-primary mb-6 shadow-xl">
                  <div className="absolute inset-2 bg-background rounded-full flex items-center justify-center">
                    <Icon className="w-12 h-12 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-foreground-muted">{step.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
