import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
  {
    quote: "SocialGenius cut our content creation time by 80%. The AI truly understands our brand voice.",
    author: "Sarah Chen",
    role: "Marketing Director",
    company: "TechFlow",
    avatar: "/professional-woman-diverse.png",
  },
  {
    quote: "Finally, a tool that makes multi-platform posting effortless. Our engagement is up 150%.",
    author: "Marcus Johnson",
    role: "Social Media Manager",
    company: "GrowthLabs",
    avatar: "/professional-man.jpg",
  },
  {
    quote: "The white-label feature is perfect for our agency. Clients love the consistent quality.",
    author: "Emily Rodriguez",
    role: "Agency Owner",
    company: "Creative Spark",
    avatar: "/professional-woman-2.png",
  },
]

const companies = ["TechFlow", "GrowthLabs", "Creative Spark", "InnovateCo", "BrandWorks", "Digital Edge"]

export function LandingSocialProof() {
  return (
    <section className="py-24 px-6 bg-background-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Trusted by <span className="gradient-text">10,000+ Marketing Teams</span>
          </h2>
        </div>

        {/* Company logos */}
        <div className="flex flex-wrap items-center justify-center gap-12 mb-20 opacity-50">
          {companies.map((company) => (
            <div key={company} className="text-2xl font-heading font-bold text-foreground-muted">
              {company}
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-background rounded-xl p-6 shadow-md card-hover">
              <div className="flex items-start gap-4 mb-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={testimonial.avatar || "/placeholder.svg"} />
                  <AvatarFallback>
                    {testimonial.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-foreground-muted">{testimonial.role}</div>
                  <div className="text-sm text-primary">{testimonial.company}</div>
                </div>
              </div>
              <p className="text-foreground-muted leading-relaxed">"{testimonial.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
