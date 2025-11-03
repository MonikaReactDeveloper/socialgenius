"use client";

import { useState } from "react";
import { Tooltip } from "react-tooltip";

interface HeatmapData {
  [day: string]: number[];
}

const engagementData: Record<string, HeatmapData> = {
  Facebook: {
    Sun: [0.6, 0.8, 1.0, 0.9, 0.7, 1.2, 1.5, 1.7, 1.3, 1.0, 0.9, 0.7],
    Mon: [0.5, 0.6, 0.9, 1.0, 1.3, 1.6, 1.7, 1.8, 1.5, 1.2, 0.8, 0.6],
    Tue: [0.4, 0.7, 1.0, 1.3, 1.7, 1.8, 1.7, 1.5, 1.3, 1.0, 0.8, 0.5],
    Wed: [0.6, 0.8, 1.3, 1.7, 1.9, 1.8, 1.5, 1.3, 1.0, 0.9, 0.7, 0.6],
    Thu: [0.5, 0.7, 1.0, 1.4, 1.6, 1.8, 1.7, 1.4, 1.1, 0.8, 0.7, 0.6],
    Fri: [0.6, 0.9, 1.2, 1.6, 1.8, 1.9, 1.7, 1.5, 1.2, 1.0, 0.7, 0.5],
    Sat: [0.7, 0.9, 1.3, 1.5, 1.6, 1.8, 1.7, 1.4, 1.1, 0.8, 0.6, 0.5],
  },
  Instagram: {
    Sun: [0.5, 0.6, 1.0, 1.3, 1.6, 1.8, 1.9, 1.6, 1.3, 1.0, 0.8, 0.5],
    Mon: [0.6, 0.7, 1.2, 1.5, 1.8, 1.9, 1.8, 1.6, 1.2, 0.9, 0.7, 0.6],
    Tue: [0.5, 0.8, 1.1, 1.5, 1.8, 1.9, 1.7, 1.5, 1.3, 1.0, 0.8, 0.6],
    Wed: [0.6, 0.9, 1.3, 1.6, 1.9, 2.0, 1.8, 1.6, 1.3, 1.0, 0.8, 0.6],
    Thu: [0.7, 1.0, 1.4, 1.7, 1.8, 1.9, 1.7, 1.4, 1.1, 0.9, 0.7, 0.6],
    Fri: [0.8, 1.1, 1.5, 1.8, 1.9, 2.0, 1.7, 1.4, 1.2, 1.0, 0.8, 0.6],
    Sat: [0.6, 0.8, 1.2, 1.5, 1.7, 1.8, 1.6, 1.3, 1.0, 0.8, 0.7, 0.5],
  },
  LinkedIn: {
    Sun: [0.3, 0.5, 0.7, 1.0, 1.3, 1.5, 1.6, 1.4, 1.1, 0.8, 0.6, 0.4],
    Mon: [0.5, 0.8, 1.2, 1.6, 1.8, 1.7, 1.6, 1.3, 1.0, 0.8, 0.6, 0.5],
    Tue: [0.6, 0.9, 1.3, 1.7, 1.9, 1.8, 1.5, 1.2, 0.9, 0.7, 0.6, 0.4],
    Wed: [0.7, 1.0, 1.4, 1.8, 1.9, 1.7, 1.4, 1.1, 0.9, 0.7, 0.6, 0.5],
    Thu: [0.6, 0.8, 1.3, 1.7, 1.9, 1.8, 1.5, 1.3, 1.0, 0.8, 0.6, 0.5],
    Fri: [0.5, 0.7, 1.1, 1.5, 1.7, 1.8, 1.6, 1.3, 1.0, 0.8, 0.6, 0.5],
    Sat: [0.4, 0.6, 0.9, 1.2, 1.5, 1.6, 1.4, 1.1, 0.9, 0.7, 0.5, 0.4],
  },
  YouTube: {
    Sun: [0.4, 0.6, 1.0, 1.4, 1.6, 1.8, 1.9, 1.7, 1.4, 1.1, 0.8, 0.6],
    Mon: [0.5, 0.8, 1.2, 1.6, 1.9, 2.0, 1.8, 1.5, 1.2, 1.0, 0.8, 0.6],
    Tue: [0.6, 0.9, 1.3, 1.7, 1.9, 2.0, 1.8, 1.5, 1.3, 1.0, 0.8, 0.6],
    Wed: [0.7, 1.0, 1.4, 1.8, 1.9, 2.0, 1.8, 1.5, 1.3, 1.0, 0.8, 0.6],
    Thu: [0.8, 1.1, 1.5, 1.8, 1.9, 2.0, 1.7, 1.4, 1.1, 0.9, 0.7, 0.6],
    Fri: [0.9, 1.2, 1.6, 1.9, 2.0, 1.9, 1.7, 1.4, 1.2, 1.0, 0.8, 0.6],
    Sat: [0.6, 0.8, 1.2, 1.5, 1.7, 1.8, 1.6, 1.3, 1.0, 0.8, 0.7, 0.5],
  },
};

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const times = [
  "12AM", "2AM", "4AM", "6AM", "8AM", "10AM", "12PM", "2PM", "4PM", "6PM", "8PM", "10PM",
];

export default function TimeEngagement() {
  const [activeTab, setActiveTab] = useState("Facebook");

  const insights: Record<string, string> = {
    Facebook: "Best posting time: Wed 10AM–2PM",
    Instagram: "Best posting time: Thu 11AM–1PM",
    LinkedIn: "Best posting time: Wed 8AM–11AM",
    YouTube: "Best posting time: Fri 6PM–9PM",
  };

  const getColor = (value: number) => {
    if (value < 0.6) return "bg-orange-400";
    if (value < 1.0) return "bg-orange-500";
    if (value < 1.4) return "bg-orange-600";
    if (value < 1.8) return "bg-orange-700";
    return "bg-orange-800";
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-orange-400 text-center">
        Best Time to Post for Engagement
      </h1>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {Object.keys(engagementData).map((platform) => (
          <button
            key={platform}
            onClick={() => setActiveTab(platform)}
            className={`px-4 py-2 rounded-full font-semibold transition-all ${
              activeTab === platform
                ? "bg-orange-500 text-white"
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            {platform}
          </button>
        ))}
      </div>

      {/* Heatmap */}
      <div className="w-full max-w-6xl overflow-x-auto">
        <div className="grid grid-cols-[80px_repeat(12,minmax(40px,1fr))] border border-gray-700 rounded-xl">
          <div className="bg-gray-800 text-sm font-medium p-2 text-center sticky left-0 z-10"></div>
          {times.map((time) => (
            <div key={time} className="text-center text-xs p-2 text-gray-400">
              {time}
            </div>
          ))}
          {days.map((day) => (
            <>
              <div
                key={day}
                className="bg-gray-800 font-semibold text-sm text-center p-2"
              >
                {day}
              </div>
              {engagementData[activeTab][day].map((value, i) => (
                <div
                  key={`${day}-${i}`}
                  className={`h-8 ${getColor(value)} relative group`}
                  data-tooltip-id="engagement-tooltip"
                  data-tooltip-content={`${value.toFixed(2)}%`}
                ></div>
              ))}
            </>
          ))}
        </div>
      </div>

      <Tooltip id="engagement-tooltip" place="top" style={{ background: "#222", color: "#fff" }} />

      {/* Insights */}
      <div className="mt-6 bg-gray-800 px-6 py-4 rounded-xl text-center shadow-sm">
        <p className="text-lg font-medium text-orange-300">{insights[activeTab]}</p>
      </div>
    </div>
  );
}
