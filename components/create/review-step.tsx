"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Sparkles, Upload, X } from "lucide-react"
import Image from "next/image"

interface ReviewStepProps {
  onBack: () => void
}

const platforms = ["Instagram", "Facebook", "Twitter", "LinkedIn", "TikTok"]

export function ReviewStep({ onBack }: ReviewStepProps) {
  const [activePlatform, setActivePlatform] = useState("Instagram")
  const [caption, setCaption] = useState(
    "Excited to announce our new eco-friendly product line! 🌱 We've been working hard to create sustainable solutions that don't compromise on quality. Swipe to see our latest innovations and join us in making a difference. #Sustainability #EcoFriendly #Innovation",
  )
  const [hashtags, setHashtags] = useState(["Sustainability", "EcoFriendly", "Innovation", "GreenLiving"])

  return (
    <div className="grid lg:grid-cols-[65%_35%] gap-6">
      {/* Left Panel - Preview */}
      <div className="bg-background rounded-2xl shadow-sm p-8">
        <div className="mb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {platforms.map((platform) => (
              <button
                key={platform}
                onClick={() => setActivePlatform(platform)}
                className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                  activePlatform === platform
                    ? "gradient-primary text-white shadow-lg"
                    : "bg-background-subtle text-foreground hover:bg-background-muted"
                }`}
              >
                {platform}
              </button>
            ))}
          </div>
        </div>

        {/* Phone Mockup */}
        <div className="max-w-md mx-auto">
          <div className="bg-background-subtle rounded-3xl shadow-2xl p-4 border-8 border-foreground">
            <div className="bg-background rounded-2xl overflow-hidden">
              {/* Post Header */}
              <div className="flex items-center gap-3 p-4 border-b border-border">
                <div className="w-10 h-10 rounded-full gradient-primary" />
                <div>
                  <div className="font-semibold text-foreground">Your Brand Name</div>
                  <div className="text-xs text-foreground-muted">Just now</div>
                </div>
              </div>

              {/* Post Image */}
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 relative">
                <Image src="/placeholder.svg?height=400&width=400" alt="Post preview" fill className="object-cover" />
              </div>

              {/* Post Actions */}
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-4">
                  <button className="hover:opacity-70">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </button>
                  <button className="hover:opacity-70">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                  </button>
                  <button className="hover:opacity-70">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                      />
                    </svg>
                  </button>
                </div>

                {/* Caption */}
                <div className="text-sm">
                  <span className="font-semibold">Your Brand Name</span>{" "}
                  <span className="text-foreground-muted">{caption}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center space-y-1">
            <div className="text-sm text-foreground-muted">{caption.length}/2200 characters</div>
            <div className="text-xs text-success">1080x1080 • Perfect for Instagram</div>
          </div>
        </div>
      </div>

      {/* Right Panel - Edit Controls */}
      <div className="space-y-6">
        <div className="bg-background rounded-2xl shadow-sm p-6 space-y-6">
          {/* Caption Editor */}
          <div className="space-y-2">
            <Label htmlFor="caption">Edit Caption</Label>
            <div className="relative">
              <Textarea
                id="caption"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="h-48 rounded-xl resize-none pr-12"
              />
              <Button size="sm" variant="ghost" className="absolute top-2 right-2 text-primary">
                <Sparkles className="w-4 h-4 mr-1" />
                Regenerate
              </Button>
            </div>
          </div>

          {/* Image Section */}
          <div className="space-y-2">
            <Label>Post Image</Label>
            <div className="relative aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
              <Image src="/placeholder.svg?height=200&width=200" alt="Post image" fill className="object-cover" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                <Sparkles className="w-4 h-4 mr-1" />
                Regenerate
              </Button>
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                <Upload className="w-4 h-4 mr-1" />
                Upload
              </Button>
            </div>
          </div>

          {/* Hashtags */}
          <div className="space-y-2">
            <Label>Hashtags</Label>
            <div className="flex flex-wrap gap-2">
              {hashtags.map((tag, index) => (
                <div
                  key={index}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-info/10 text-info font-medium text-sm"
                >
                  #{tag}
                  <button
                    onClick={() => setHashtags(hashtags.filter((_, i) => i !== index))}
                    className="hover:bg-info/20 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="bg-background rounded-2xl shadow-sm p-4 space-y-3">
          <Button variant="outline" className="w-full h-12 rounded-xl text-error border-error bg-transparent">
            Decline
          </Button>
          <Button variant="outline" className="w-full h-12 rounded-xl bg-transparent">
            Save Draft
          </Button>
          <Button className="w-full h-12 rounded-xl btn-gradient">Approve & Publish</Button>
        </div>
      </div>
    </div>
  )
}
