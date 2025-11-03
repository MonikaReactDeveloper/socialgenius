"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Minus } from "lucide-react"

const categories = ["All", "LinkedIn", "Facebook", "Instagram", "YouTube"]

const stats = [
  { id: 1, platform: "LinkedIn", title: "Post Engagement Rate", value: "12.4%" },
  { id: 2, platform: "LinkedIn", title: "Post Reactions", value: "850" },
  { id: 3, platform: "LinkedIn", title: "Post Comments", value: "320" },
  { id: 4, platform: "Facebook", title: "Post Engagement Rate", value: "9.8%" },
  { id: 5, platform: "Facebook", title: "Post Reactions", value: "1.2k" },
  { id: 6, platform: "Instagram", title: "Post Engagement Rate", value: "18.5%" },
  { id: 7, platform: "Instagram", title: "Post Reactions", value: "2.4k" },
  { id: 8, platform: "Instagram", title: "Post Comments", value: "780" },
  { id: 9, platform: "YouTube", title: "Video Engagement Rate", value: "15.2%" },
  { id: 10, platform: "YouTube", title: "Video Reactions", value: "5.1k" },
  { id: 11, platform: "YouTube", title: "Video Comments", value: "1.4k" },
  { id: 12, platform: "Instagram", title: "Post Likes", value: "1k" },
]

const calculatorPlatforms = ["Facebook", "Instagram", "LinkedIn", "YouTube"]

const calculatorFields = ["Followers", "Posts", "Comments", "Shares", "Likes", "Saves", "Clicks", "DMs"]

export default function EngagementTools() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [expanded, setExpanded] = useState<string | null>(null)

  // Track values for each platform separately
  const [values, setValues] = useState<Record<string, Record<string, number>>>({
    Facebook: {},
    Instagram: {},
    LinkedIn: {},
    YouTube: {},
  })

  const handleChange = (platform: string, field: string, val: string) => {
    setValues((prev) => ({
      ...prev,
      [platform]: {
        ...prev[platform],
        [field]: Number(val) || 0,
      },
    }))
  }

  const calculateEngagement = (platform: string) => {
    const data = values[platform] || {}
    const followers = data["Followers"] || 0
    if (followers === 0) return 0

    const interactions =
      (data["Comments"] || 0) +
      (data["Shares"] || 0) +
      (data["Likes"] || 0) +
      (data["Saves"] || 0) +
      (data["Clicks"] || 0) +
      (data["DMs"] || 0)

    return ((interactions / followers) * 100).toFixed(2)
  }

  const filteredStats =
    selectedCategory === "All"
      ? stats
      : stats.filter((stat) => stat.platform === selectedCategory)

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold mb-8 text-orange-500">Engagement Tools</h1>

      {/* Filter Bar */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {categories.map((category) => (
          <Button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-6 py-2 text-sm font-semibold transition ${
              selectedCategory === category
                ? "bg-orange-500 text-black"
                : "bg-gray-800 text-white hover:bg-orange-600"
            }`}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-12">
        {filteredStats.map((stat) => (
          <motion.div
            key={stat.id}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Card className="bg-black border border-orange-500 rounded-2xl shadow-lg">
              <CardContent className="p-6 text-center">
                <h3 className="text-lg font-semibold text-orange-400">{stat.platform}</h3>
                <p className="text-sm text-gray-400 mt-1">{stat.title}</p>
                <p className="text-2xl font-bold mt-4">{stat.value}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Engagement Calculator Section */}
      <h2 className="text-2xl font-bold mb-6 text-orange-500">Engagement Calculator</h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {calculatorPlatforms.map((platform) => (
          <motion.div
            key={platform}
            layout
            transition={{ layout: { duration: 0.5, type: "spring" } }}
          >
            <Card className="bg-black border border-orange-500 rounded-2xl shadow-lg">
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-orange-400">
                    {platform} Calculator
                  </h3>
                  <button
                    onClick={() =>
                      setExpanded(expanded === platform ? null : platform)
                    }
                    className="text-orange-500 hover:text-orange-400"
                  >
                    {expanded === platform ? <Minus size={20} /> : <Plus size={20} />}
                  </button>
                </div>

                <AnimatePresence>
                  {expanded === platform && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 space-y-2"
                    >
                      {calculatorFields.map((field) => (
                        <div
                          key={field}
                          className="flex justify-between items-center bg-gray-950 p-2 rounded-lg"
                        >
                          <span className="text-sm text-gray-300">{field}</span>
                          <input
                            type="number"
                            placeholder="0"
                            value={values[platform]?.[field] ?? ""}
                            onChange={(e) =>
                              handleChange(platform, field, e.target.value)
                            }
                            className="w-24 px-2 py-1 text-white text-sm rounded"
                          />
                        </div>
                      ))}

                      {/* Engagement Rate Result */}
                      <div className="mt-4 p-3 bg-gray-800 rounded-lg text-center">
                        <p className="text-sm text-gray-300">Engagement Rate</p>
                        <p className="text-xl font-bold text-orange-400">
                          {calculateEngagement(platform)}%
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
