"use client"

import { useState } from "react"
import { SettingsSidebar } from "@/components/settings/settings-sidebar"
import { ConnectionsTab } from "@/components/settings/connections-tab"
import { APITab } from "@/components/settings/api-tab"
import { AIPreferencesTab } from "@/components/settings/ai-preferences-tab"
import Account from "@/components/settings/account"
import Notification from "@/components/settings/notification"
import Billing from "@/components/settings/billing"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("connections")

  return (
    <div className="grid lg:grid-cols-[240px_1fr] gap-8">
      <SettingsSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div>
               {activeTab === "account" && <Account />}
               {activeTab === "notification" && <Notification />}
        {activeTab === "connections" && <ConnectionsTab />}
        {activeTab === "api" && <APITab />}
        {activeTab === "ai" && <AIPreferencesTab />}
             {activeTab === "billing" && <Billing />}
      </div>
    </div>
  )
}
