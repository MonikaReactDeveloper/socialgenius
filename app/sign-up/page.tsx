import { SignUpForm } from "@/components/auth/sign-up-form"
import Link from "next/link"
import { Sparkles } from "lucide-react"

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0 mesh-gradient gradient-primary opacity-20" />

      <div className="w-full max-w-md relative z-10">
        <div className="bg-background rounded-3xl shadow-2xl p-12">
          {/* Logo */}
          <Link href="/" className="flex items-center justify-center gap-2 mb-8">
            <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <span className="text-2xl font-heading font-bold gradient-text">SocialGenius</span>
          </Link>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-heading font-bold text-foreground mb-2">Create your account</h1>
            <p className="text-foreground-muted">Start creating stunning content in minutes</p>
          </div>

          <SignUpForm />

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-foreground-muted">
              Already have an account?{" "}
              <Link href="/sign-in" className="text-primary hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
