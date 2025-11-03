"use client"

import {  HardDrive, Table2, RefreshCcw, Server, Activity, Cloud, FolderOpen } from "lucide-react"
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts"

const dbStats = [
  { title: "Total Records", value: "125.4K", icon: Database },
  { title: "Total Tables", value: "14", icon: Table2 },
  { title: "Storage Used", value: "3.2 GB", icon: HardDrive },
  { title: "Sync Operations", value: "842", icon: RefreshCcw },
]

const tables = [
  { name: "Users", records: 2340, lastUpdated: "Oct 23, 2025 11:42 AM" },
  { name: "Posts", records: 8123, lastUpdated: "Oct 24, 2025 04:10 PM" },
  { name: "Analytics", records: 56740, lastUpdated: "Oct 25, 2025 09:10 AM" },
  { name: "Media Library", records: 18640, lastUpdated: "Oct 24, 2025 08:32 PM" },
  { name: "Social Accounts", records: 941, lastUpdated: "Oct 23, 2025 05:56 PM" },
  { name: "System Logs", records: 21000, lastUpdated: "Oct 25, 2025 08:02 AM" },
]

const COLORS = ["#f97316", "#22c55e", "#3b82f6", "#eab308", "#a855f7", "#ef4444"]

const storageData = [
  { name: "Users", value: 12 },
  { name: "Posts", value: 22 },
  { name: "Analytics", value: 35 },
  { name: "Media Library", value: 18 },
  { name: "Social Accounts", value: 8 },
  { name: "Logs", value: 5 },
]

const recentActivity = [
  { event: "New User Record Added", source: "Users", time: "2 min ago" },
  { event: "Analytics Data Synced", source: "Analytics", time: "10 min ago" },
  { event: "Media File Uploaded", source: "Media Library", time: "30 min ago" },
  { event: "Post Metrics Updated", source: "Posts", time: "1 hr ago" },
  { event: "System Log Generated", source: "Logs", time: "2 hrs ago" },
]

export default function Database() {
  return (
    <div className="p-8">
      {/* Header */}
      <h1 className="text-3xl font-bold text-white mb-8">Database Overview</h1>

      Database Overview Cards
      {/* <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        {dbStats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center gap-4 hover:bg-white/10 transition"
            >
              <div className="bg-gradient-to-br from-orange-500 to-green-400 p-3 rounded-xl">
                <Icon className="text-white w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{stat.title}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Table Summary */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Database Tables</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-400 text-sm border-b border-white/10">
              <th className="py-2 px-3">Table Name</th>
              <th>Records</th>
              <th>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {tables.map((table, index) => (
              <tr key={index} className="text-white border-b border-white/10 last:border-none">
                <td className="py-3 px-3 flex items-center gap-2 font-medium">
                  <Table2 className="w-4 h-4 text-orange-400" />
                  {table.name}
                </td>
                <td>{table.records.toLocaleString()}</td>
                <td className="text-gray-400">{table.lastUpdated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Storage Usage Pie Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-10">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center">
          <h2 className="text-lg font-semibold text-white mb-6">Storage Distribution</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={storageData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                {storageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Data Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((log, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl px-4 py-3 hover:bg-white/10 transition"
              >
                <div className="flex items-center gap-3">
                  <Server className="w-4 h-4 text-green-400" />
                  <div>
                    <p className="text-white text-sm">{log.event}</p>
                    <p className="text-gray-400 text-xs">{log.source}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500">{log.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mt-10 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} SocialGenius Admin Panel — Database Insights */}
      </div>
    </div>
  )
}
