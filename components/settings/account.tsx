"use client"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Account() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    newPassword: "",
    confirmPassword: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form Data:", form)
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold text-orange-500 mb-8">Account Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Info */}
        <Card className="bg-black border border-orange-500 rounded-2xl shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-orange-400 mb-4">
              Profile Information
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full p-2 rounded-2xl bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full p-2 rounded-2xl bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <Button
                type="submit"
              className="w-50 flex items-center justify-center text-center gap-3 px-4 h-14 rounded-lg transition-all font-medium bg-gradient-to-r from-orange-500 to-orange-300 text-white shadow-lg hover:opacity-90"
              >
                Save Changes
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Password Settings */}
        <Card className="bg-black border border-orange-500 rounded-2xl shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-orange-400 mb-4">
              Change Password
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Current Password</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter current password"
                  className="w-full p-2 rounded-2xl bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={form.newPassword}
                  onChange={handleChange}
                  placeholder="Enter new password"
                  className="w-full p-2 rounded-2xl bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Confirm New Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm new password"
                  className="w-full p-2 rounded-2xl bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <Button
                type="submit"
                className="w-50 flex items-center justify-center text-center gap-3 px-4 h-14 rounded-lg transition-all font-medium bg-gradient-to-r from-orange-500 to-orange-300 text-white shadow-lg hover:opacity-90"
              >
                Update Password
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="bg-black border border-orange-500 rounded-2xl shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-orange-400 mb-4">
              Notifications
            </h2>
            <div className="space-y-3">
              {["Email Alerts", "Push Notifications", "Weekly Reports"].map(
                (item) => (
                  <label key={item} className="flex items-center gap-2">
                    <input type="checkbox" className="accent-orange-500" />
                    <span className="text-sm text-gray-300">{item}</span>
                  </label>
                )
              )}
            </div>
          </CardContent>
        </Card>

        {/* Connected Accounts */}
        <Card className="bg-black border border-orange-500 rounded-2xl shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-orange-400 mb-4">
              Connected Accounts
            </h2>
            <p className="text-gray-400 text-sm mb-4">
              Manage social media accounts connected to SocialGenius.
            </p>
            <Button  className="w-50 flex items-center justify-center text-center gap-3 px-4 h-14 rounded-lg transition-all font-medium bg-gradient-to-r from-orange-500 to-orange-300 text-white shadow-lg hover:opacity-90">
              Connect New Account
            </Button>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card className="bg-black border border-orange-500 rounded-2xl shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-orange-400 mb-4">
              Privacy Settings
            </h2>
            <div className="space-y-3">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-orange-500" />
                <span className="text-sm text-gray-300">
                  Make profile private
                </span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-orange-500" />
                <span className="text-sm text-gray-300">
                  Hide engagement stats from others
                </span>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="bg-black border border-red-500 rounded-2xl shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-red-500 mb-4">Danger Zone</h2>
            <p className="text-gray-400 text-sm mb-4">
              Once you delete your account, all your data will be permanently removed.
            </p>
            <Button className="bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700">
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
