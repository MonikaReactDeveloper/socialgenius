"use client"

import { BarChart, LineChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Users, Activity, MessageCircle, Share2, Instagram, Facebook, Linkedin, Youtube } from "lucide-react"

const kpiData = [
  { title: "Total Accounts", value: "48", icon: Users },
  { title: "Total Posts", value: "1,243", icon: MessageCircle },
  { title: "Total Engagements", value: "56.8K", icon: Share2 },
  { title: "Active Users", value: "312", icon: Activity },
]

const engagementData = [
  { month: "Jan", likes: 4000, comments: 2400 },
  { month: "Feb", likes: 3000, comments: 1398 },
  { month: "Mar", likes: 2000, comments: 9800 },
  { month: "Apr", likes: 2780, comments: 3908 },
  { month: "May", likes: 1890, comments: 4800 },
  { month: "Jun", likes: 2390, comments: 3800 },
]

const platformData = [
  { platform: "Facebook", followers: 12000, engagement: 7.2 },
  { platform: "Instagram", followers: 18500, engagement: 8.9 },
  { platform: "LinkedIn", followers: 8500, engagement: 6.1 },
  { platform: "YouTube", followers: 6400, engagement: 5.3 },
]

export default function Dashboard() {
  return (
    <div className="p-8">
      {/* Header */}
      <h1 className="text-3xl font-bold text-white mb-8">Admin Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        {kpiData.map((item, index) => {
          const Icon = item.icon
          return (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center gap-4 hover:bg-white/10 transition"
            >
              <div className="bg-gradient-to-br from-orange-500 to-green-400 p-3 rounded-xl">
                <Icon className="text-white w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{item.title}</p>
                <p className="text-2xl font-bold text-white">{item.value}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Platform Performance Table */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Platform Performance</h2>
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-400 text-sm border-b border-white/10">
              <th className="py-2">Platform</th>
              <th>Followers</th>
              <th>Engagement Rate</th>
            </tr>
          </thead>
          <tbody>
            {platformData.map((item, index) => (
              <tr key={index} className="text-white border-b border-white/10 last:border-none">
                <td className="py-2 flex items-center gap-2">
                  {item.platform === "Facebook" && <Facebook className="w-5 h-5 text-blue-400" />}
                  {item.platform === "Instagram" && <Instagram className="w-5 h-5 text-pink-500" />}
                  {item.platform === "LinkedIn" && <Linkedin className="w-5 h-5 text-blue-300" />}
                  {item.platform === "YouTube" && <Youtube className="w-5 h-5 text-red-500" />}
                  {item.platform}
                </td>
                <td>{item.followers.toLocaleString()}</td>
                <td>{item.engagement}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-10">
        {/* Engagement Line Chart */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Engagement Trends</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="month" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="likes" stroke="#f97316" />
              <Line type="monotone" dataKey="comments" stroke="#22c55e" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Platform Bar Chart */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Platform Comparison</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={platformData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="platform" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Legend />
              <Bar dataKey="followers" fill="#f97316" />
              <Bar dataKey="engagement" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer Section */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center text-gray-400">
        © {new Date().getFullYear()} SocialGenius Admin Panel — All rights reserved.
      </div>
    </div>
  )
}
