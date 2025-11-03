"use client"

import { Users as UsersIcon, UserPlus, Activity, Crown, Facebook, Instagram, Linkedin, Youtube } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const userStats = [
  { title: "Total Users", value: "2,340", icon: UsersIcon },
  { title: "Active Users", value: "1,825", icon: Activity },
  { title: "New This Week", value: "156", icon: UserPlus },
  { title: "Premium Users", value: "432", icon: Crown },
]

const usersData = [
  {
    name: "Alex Chen",
    email: "alex.chen@gmail.com",
    joined: "Jan 12, 2024",
    plan: "Pro",
    connected: ["Facebook", "Instagram", "LinkedIn"],
    status: "Active",
  },
  {
    name: "Samantha Lee",
    email: "samlee@socialhub.io",
    joined: "Feb 4, 2024",
    plan: "Free",
    connected: ["Instagram", "YouTube"],
    status: "Inactive",
  },
  {
    name: "Rahul Sharma",
    email: "rahulsharma@content.ai",
    joined: "Mar 22, 2024",
    plan: "Gold",
    connected: ["Facebook", "LinkedIn"],
    status: "Active",
  },
  {
    name: "Jessica Park",
    email: "jessica@brandflow.com",
    joined: "Apr 10, 2024",
    plan: "Pro",
    connected: ["Instagram"],
    status: "Active",
  },
]

const platformStats = [
  { platform: "Facebook", users: 1480 },
  { platform: "Instagram", users: 1920 },
  { platform: "LinkedIn", users: 1023 },
  { platform: "YouTube", users: 876 },
]

export default function Users() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-white mb-8">Users Overview</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        {userStats.map((stat, i) => {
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

      {/* Users Table */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">All Users</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-400 text-sm border-b border-white/10">
                <th className="py-2 px-3">Name</th>
                <th>Email</th>
                <th>Joined</th>
                <th>Plan</th>
                <th>Connected Platforms</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {usersData.map((user, index) => (
                <tr key={index} className="text-white border-b border-white/10 last:border-none">
                  <td className="py-3 px-3 font-medium">{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.joined}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        user.plan === "Free"
                          ? "bg-gray-600 text-white"
                          : user.plan === "Pro"
                          ? "bg-orange-600 text-white"
                          : "bg-green-600 text-white"
                      }`}
                    >
                      {user.plan}
                    </span>
                  </td>
                  <td className="flex items-center gap-2 mt-2">
                    {user.connected.includes("Facebook") && <Facebook className="w-4 h-4 text-blue-400" />}
                    {user.connected.includes("Instagram") && <Instagram className="w-4 h-4 text-pink-500" />}
                    {user.connected.includes("LinkedIn") && <Linkedin className="w-4 h-4 text-blue-300" />}
                    {user.connected.includes("YouTube") && <Youtube className="w-4 h-4 text-red-500" />}
                  </td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        user.status === "Active"
                          ? "bg-green-600/30 text-green-400"
                          : "bg-gray-600/30 text-gray-400"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Platform Stats Bar Chart */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Connected Platforms Overview</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={platformStats}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="platform" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Bar dataKey="users" fill="#f97316" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Footer */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mt-10 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} SocialGenius Admin Panel — User Insights
      </div>
    </div>
  )
}
