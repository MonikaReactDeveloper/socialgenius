"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

export function BrandColors() {
  const [colors, setColors] = useState(["#8b5cf6", "#ec4899", "#3b82f6", "#10b981", "#f59e0b"])

  return (
    <div className="bg-background rounded-2xl shadow-sm p-6">
      <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Brand Colors</h2>

      <div className="grid grid-cols-5 gap-4">
        {colors.map((color, index) => (
          <div key={index} className="space-y-2">
            <div className="relative group">
              <input
                type="color"
                value={color}
                onChange={(e) => {
                  const newColors = [...colors]
                  newColors[index] = e.target.value
                  setColors(newColors)
                }}
                className="w-full aspect-square rounded-2xl cursor-pointer shadow-md"
                style={{ backgroundColor: color }}
              />
            </div>
            <div className="text-center">
              <div className="text-xs font-mono text-foreground-muted uppercase">{color}</div>
            </div>
          </div>
        ))}
        {colors.length < 8 && (
          <button
            onClick={() => setColors([...colors, "#000000"])}
            className="aspect-square border-2 border-dashed border-border rounded-2xl flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-all"
          >
            <Plus className="w-8 h-8 text-foreground-muted" />
          </button>
        )}
      </div>
    </div>
  )
}
