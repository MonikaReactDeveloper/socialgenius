"use client"

import { useState } from "react"
import { Bell, Mail, Smartphone, Globe, Facebook, Twitter, Linkedin, Instagram, Github } from "lucide-react"

export default function Notification() {
  const [notifications, setNotifications] = useState({
    general: true,
    social: true,
    security: true,
    marketing: false,
    updates: true,
  })

  const [channels, setChannels] = useState({
    email: true,
    sms: false,
    push: true,
  })

  return (
    <div className="min-h-screen bg-black p-6 md:p-12">
      <div className="max-w-5xl mx-auto bg-gray-980 shadow-md rounded-2xl p-8">
        <h1 className="text-2xl font-bold text-orange-500 mb-6 flex items-center gap-2">
          <Bell className="w-6 h-6 text-orange-500" />
          Notification Settings
        </h1>

        {/* Notification Preferences */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-lg font-semibold text-gray-200 mb-4">Notification Preferences</h2>
            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between bg-gray-800 rounded-lg px-4 py-3">
                  <span className="capitalize text-gray-300">{key} Notifications</span>
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={() =>
                      setNotifications({ ...notifications, [key]: !notifications[key as keyof typeof notifications] })
                    }
                    className="w-5 h-5 accent-orange-500 cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Notification Channels */}
          <div>
            <h2 className="text-lg font-semibold text-gray-200 mb-4">Notification Channels</h2>
            <div className="space-y-4">
              {Object.entries(channels).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between bg-gray-800 rounded-lg px-4 py-3">
                  <span className="capitalize text-gray-300 flex items-center gap-2">
                    {key === "email" && <Mail className="w-5 h-5 text-orange-500" />}
                    {key === "sms" && <Smartphone className="w-5 h-5 text-orange-500" />}
                    {key === "push" && <Globe className="w-5 h-5 text-orange-500" />}
                    {key} Alerts
                  </span>
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={() => setChannels({ ...channels, [key]: !channels[key as keyof typeof channels] })}
                    className="w-5 h-5 accent-orange-500 cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social Media Connectivity */}
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-gray-200 mb-4">Social Media Connectivity</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <button className="flex items-center justify-center gap-2 bg-gray-800 text-orange-500 border border-orange-500 py-3 rounded-lg hover:bg-orange-500 hover:text-white transition">
              <Facebook className="w-5 h-5" /> Connect Facebook
            </button>
            <button className="flex items-center justify-center gap-2 bg-gray-800 text-orange-500 border border-orange-500 py-3 rounded-lg hover:bg-orange-500 hover:text-white transition">
              <Twitter className="w-5 h-5" /> Connect Twitter
            </button>
            <button className="flex items-center justify-center gap-2 bg-gray-800 text-orange-500 border border-orange-500 py-3 rounded-lg hover:bg-orange-500 hover:text-white transition">
              <Linkedin className="w-5 h-5" /> Connect LinkedIn
            </button>
            <button className="flex items-center justify-center gap-2 bg-gray-800 text-orange-500 border border-orange-500 py-3 rounded-lg hover:bg-orange-500 hover:text-white transition">
              <Instagram className="w-5 h-5" /> Connect Instagram
            </button>
            <button className="flex items-center justify-center gap-2 bg-gray-800 text-orange-500 border border-orange-500 py-3 rounded-lg hover:bg-orange-500 hover:text-white transition">
              <Github className="w-5 h-5" /> Connect GitHub
            </button>
            <button className="flex items-center justify-center gap-2 bg-gray-800 text-orange-500 border border-orange-500 py-3 rounded-lg hover:bg-orange-500 hover:text-white transition">
              <Globe className="w-5 h-5" /> Connect Google
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-8 text-right">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg shadow-md transition">
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  )
}
