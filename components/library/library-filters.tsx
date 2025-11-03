"use client"

import { Search, Grid3x3, List, ChevronDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface LibraryFiltersProps {
  viewMode: "grid" | "list"
  setViewMode: (mode: "grid" | "list") => void
}

const statusFilters = ["All", "Published", "Scheduled", "Draft"]

export function LibraryFilters({ viewMode, setViewMode }: LibraryFiltersProps) {
  return (
    <div className="bg-background/80 backdrop-blur-lg rounded-2xl shadow-sm p-4 sticky top-24 z-30 border border-border">
      <div className="flex flex-wrap items-center gap-4">
        {/* Search */}
        <div className="flex-1 min-w-[300px]">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
            <Input
              type="search"
              placeholder="Search posts..."
              className="w-full h-12 pl-12 rounded-full bg-background-subtle border-0"
            />
          </div>
        </div>

        {/* Status Filters */}
        <div className="flex items-center gap-2">
          {statusFilters.map((status) => (
            <button
              key={status}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                status === "All"
                  ? "gradient-primary text-white shadow-lg"
                  : "bg-background-subtle text-foreground hover:bg-background-muted"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Platform Filter */}
        <Button variant="outline" className="rounded-full bg-transparent">
          Platforms
          <ChevronDown className="ml-2 w-4 h-4" />
        </Button>

        {/* Date Range */}
        <Button variant="outline" className="rounded-full bg-transparent">
          Date Range
          <ChevronDown className="ml-2 w-4 h-4" />
        </Button>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-background-subtle rounded-full p-1">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-full transition-all ${
              viewMode === "grid" ? "bg-background shadow-sm" : "hover:bg-background/50"
            }`}
          >
            <Grid3x3 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-full transition-all ${
              viewMode === "list" ? "bg-background shadow-sm" : "hover:bg-background/50"
            }`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>

        {/* Sort */}
        <Button variant="outline" className="rounded-full bg-transparent">
          Sort by: Newest
          <ChevronDown className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
