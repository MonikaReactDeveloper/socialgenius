"use client";
import React from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, AreaChart, Area
} from "recharts";

// ---------- Mock data ----------
const metricData = [
  { id: 1, title: "Tweets", value: "65", sub: "from 60" },
  { id: 2, title: "Posts", value: "63", sub: "from 60" },
  { id: 3, title: "IG Posts", value: "12", sub: "from 60" },
  { id: 4, title: "FB Posts", value: "12", sub: "from 60" },
];

const mentionData = [
  { date: "01 Feb", mentions: 12 },
  { date: "05 Feb", mentions: 18 },
  { date: "09 Feb", mentions: 25 },
  { date: "13 Feb", mentions: 30 },
  { date: "17 Feb", mentions: 45 },
  { date: "21 Feb", mentions: 55 },
  { date: "25 Feb", mentions: 62 },
  { date: "28 Feb", mentions: 70 },
];

const trafficData = [
  { name: "Fans", value: 400 },
  { name: "Followers", value: 300 },
  { name: "Other", value: 300 },
];

const postsByDay = [
  { day: "Mon", posts: 20 },
  { day: "Tue", posts: 34 },
  { day: "Wed", posts: 28 },
  { day: "Thu", posts: 42 },
  { day: "Fri", posts: 24 },
  { day: "Sat", posts: 18 },
  { day: "Sun", posts: 10 },
];

const audienceAge = [
  { date: "Jan", "18-24": 2000, "25-30": 3000, "30-35": 2200 },
  { date: "Feb", "18-24": 2800, "25-30": 3800, "30-35": 3000 },
  { date: "Mar", "18-24": 3300, "25-30": 4200, "30-35": 3500 },
];

const fansByPage = [
  { page: "Somos London", fans: 126000 },
  { page: "Somos Vancouver", fans: 62000 },
  { page: "Somos Toronto", fans: 87000 },
];

const chartPalette = {
  orange: "#FF6A00",
  grey: "#6B7280",
  dark: "#111827",
  blueish: "#60A5FA",
};

// ---------- UI ----------
const TopBar = () => (
  <div className="flex items-center justify-between gap-4 mb-6">
    <div className="flex items-center gap-3">
      <button className="px-3 py-1 rounded-md text-sm sl-card flex items-center gap-2">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill={chartPalette.orange}><path d="M3 12h18M3 6h18M3 18h18" /></svg>
        <span className="text-sm">Social Listening</span>
      </button>
      <div className="text-xs text-gray-300 sl-card px-3 py-1 rounded-md">Date range: Dec 23 - Jan 29</div>
    </div>

    <div className="flex items-center gap-3">
      <button className="bg-transparent border border-gray-700 px-3 py-1 rounded-md text-sm">Select social accounts</button>
      <button className="bg-transparent border border-gray-700 px-3 py-1 rounded-md text-sm">Filters</button>
      <button className="bg-orange-500 hover:bg-orange-600 text-black px-3 py-1 rounded-md text-sm font-semibold">Export</button>
    </div>
  </div>
);

const MetricCard = ({ title, value, sub }) => (
  <div className="p-4 sl-card flex flex-col gap-2">
    <div className="flex justify-between items-start">
      <div>
        <div className="text-sm text-gray-300">{title}</div>
        <div className="text-2xl font-bold mt-2">{value}</div>
      </div>
      <div className="flex items-center">
        <div className="w-12 h-12 rounded-full border-2 border-orange-500 flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 12h16" stroke="#FF6A00" strokeWidth="2" strokeLinecap="round"/></svg>
        </div>
      </div>
    </div>
    <div className="text-xs text-gray-400">{sub}</div>
  </div>
);

// ---------- Main page ----------
export default function SocialListening() {
  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-8 lg:p-10">
      <div className="max-w-full mx-auto">
        <TopBar />

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {metricData.map(m => (
            <MetricCard key={m.id} {...m} />
          ))}
        </div>

        {/* Mention chart and engagement */}
        <div className="grid grid-cols-1 gap-6 mt-6 lg:grid-cols-3">
          <div className="lg:col-span-2 sl-card p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-lg font-semibold">Mention count</h3>
                <p className="text-xs text-gray-400">Track mentions over time</p>
              </div>
              <div className="text-xs text-gray-400">12 Feb - 28 Feb</div>
            </div>

            <div style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mentionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="rgba(255,255,255,0.6)" />
                  <YAxis stroke="rgba(255,255,255,0.6)" />
                  <Tooltip />
                  <Line type="monotone" dataKey="mentions" stroke={chartPalette.orange} strokeWidth={3} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="sl-card p-4">
            <h3 className="text-lg font-semibold mb-3">Engagements</h3>
            <div className="text-2xl font-bold mb-3">833K</div>
            <div className="h-32 flex items-center justify-center text-gray-400 text-xs">Sparkline placeholder</div>
          </div>
        </div>

        {/* Lower grid */}
        <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Pie chart */}
          <div className="sl-card p-4">
            <h4 className="text-lg font-semibold mb-3">Traffic by Page</h4>
            <div style={{ height: 180 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={trafficData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} innerRadius={30} paddingAngle={3}>
                    {trafficData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={[chartPalette.orange, chartPalette.blueish, chartPalette.grey][index % 3]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bar chart */}
          <div className="sl-card p-4">
            <h4 className="text-lg font-semibold mb-3">Posts</h4>
            <div style={{ height: 160 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={postsByDay}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="day" stroke="rgba(255,255,255,0.6)" />
                  <YAxis stroke="rgba(255,255,255,0.6)" />
                  <Tooltip />
                  <Bar dataKey="posts" fill={chartPalette.orange} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Area chart */}
          <div className="sl-card p-4">
            <h4 className="text-lg font-semibold mb-3">Audience › Age</h4>
            <div style={{ height: 160 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={audienceAge}>
                  <defs>
                    <linearGradient id="color18" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chartPalette.orange} stopOpacity={0.8}/>
                      <stop offset="95%" stopColor={chartPalette.orange} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="rgba(255,255,255,0.6)" />
                  <YAxis stroke="rgba(255,255,255,0.6)" />
                  <Tooltip />
                  <Area type="monotone" dataKey="18-24" stroke={chartPalette.orange} fillOpacity={1} fill="url(#color18)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
