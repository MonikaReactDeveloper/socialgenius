import { Button } from "@/components/ui/button"
import { Check, AlertCircle } from "lucide-react"

const checklist = [
  { label: "Logo uploaded", completed: true },
  { label: "Colors defined", completed: true },
  { label: "Voice documented", completed: true },
  { label: "Typography set", completed: false },
]

export function AITrainingStatus() {
  const progress = (checklist.filter((item) => item.completed).length / checklist.length) * 100

  return (
    <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl shadow-xl p-8 text-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-heading font-bold mb-2">AI Brand Training: {Math.round(progress)}% Complete</h2>
        <p className="text-white/90 mb-6">Help AI understand your brand better by completing all sections</p>

        <div className="h-3 bg-white/20 rounded-full overflow-hidden mb-6">
          <div className="h-full bg-white transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {checklist.map((item, index) => (
            <div key={index} className="flex items-center gap-3 p-4 rounded-xl bg-white/10 backdrop-blur-sm">
              {item.completed ? (
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-primary" />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full bg-warning flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-4 h-4 text-white" />
                </div>
              )}
              <span className="font-medium">{item.label}</span>
            </div>
          ))}
        </div>

        <Button className="w-full md:w-auto bg-white text-primary hover:bg-white/90 h-14 px-8 rounded-xl text-lg font-semibold shadow-lg">
          Train AI on All Assets
        </Button>
      </div>
    </div>
  )
}
