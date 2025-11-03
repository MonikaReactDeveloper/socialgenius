"use client";

import {
  Users,
  BarChart3,
  Activity,
  TrendingUp,
  MessageCircle,
  Clock,
  Download,
} from "lucide-react";
import { useState } from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const userGrowthData = [
  { month: "Jan", users: 400 },
  { month: "Feb", users: 600 },
  { month: "Mar", users: 900 },
  { month: "Apr", users: 1300 },
  { month: "May", users: 1700 },
  { month: "Jun", users: 2200 },
];

const platformData = [
  { name: "Instagram", value: 45 },
  { name: "Twitter", value: 25 },
  { name: "LinkedIn", value: 20 },
  { name: "YouTube", value: 10 },
];

const COLORS = ["#E67E22", "#3498DB", "#1ABC9C", "#E74C3C"];

export default function Reports() {
  const [selectedRange, setSelectedRange] = useState("monthly");

  return (
    <div className="p-6 space-y-8 text-white">
      <div className="flex flex-wrap justify-between items-center">
        <h1 className="text-3xl font-bold text-orange-500">Reports & Analytics</h1>
        <div className="flex items-center gap-3">
          <select
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
            className="bg-gray-800 text-sm text-white border border-gray-700 rounded-lg px-3 py-2"
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
          <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
            <Download size={16} /> Export Report
          </button>
        </div>
      </div>

      {/* 📊 Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Total Users", icon: Users, value: "2,450", trend: "+8%" },
          { title: "Active Users", icon: Activity, value: "1,820", trend: "+5%" },
          { title: "Avg. Engagement Rate", icon: MessageCircle, value: "62%", trend: "+3%" },
          { title: "Avg. Response Time", icon: Clock, value: "2.3s", trend: "-1%" },
        ].map((card, index) => (
          <div
            key={index}
            className="bg-gray-900 p-6 rounded-2xl flex items-center justify-between hover:bg-gray-800 transition-all shadow-md"
          >
            <div>
              <p className="text-sm text-gray-400">{card.title}</p>
              <h3 className="text-2xl font-semibold mt-2">{card.value}</h3>
              <span
                className={`text-xs font-semibold ${
                  card.trend.startsWith("+") ? "text-green-400" : "text-red-400"
                }`}
              >
                {card.trend} from last {selectedRange}
              </span>
            </div>
            <card.icon className="w-10 h-10 text-orange-500" />
          </div>
        ))}
      </div>

      {/* 📈 User Growth Chart */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <BarChart3 className="text-orange-500" /> User Growth Overview
          </h2>
          <p className="text-sm text-gray-400">
            Total user increase trend over time
          </p>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={userGrowthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="month" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip contentStyle={{ backgroundColor: "#222", border: "none" }} />
            <Line
              type="monotone"
              dataKey="users"
              stroke="#FFA500"
              strokeWidth={2}
              dot={{ fill: "#FFA500" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 🥧 Platform Performance Chart */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <TrendingUp className="text-orange-500" /> Platform Distribution
          </h2>
          <p className="text-sm text-gray-400">
            Percentage of users active on each social media platform
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={platformData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {platformData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#222", border: "none" }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>

          <div className="space-y-3 text-sm text-gray-300">
            {platformData.map((p, i) => (
              <div key={i} className="flex items-center justify-between gap-6 border-b border-gray-700 pb-2">
                <span className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[i] }}
                  ></div>
                  {p.name}
                </span>
                <span className="font-semibold">{p.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 📃 Summary Section */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-orange-500">
          Summary Report
        </h2>
        <ul className="space-y-3 text-gray-300 text-sm">
          <li>📈 User registrations increased by <b>28%</b> compared to last month.</li>
          <li>💬 Engagement rate improved by <b>14%</b> across all platforms.</li>
          <li>🚀 Highest traffic source: <b>Instagram (45%)</b>.</li>
          <li>⚙️ Top performing campaign: <b>“AI Launch 2025”</b>.</li>
          <li>🕒 Average content approval time reduced to <b>2.3s</b>.</li>
        </ul>
      </div>
    </div>
  );
}
