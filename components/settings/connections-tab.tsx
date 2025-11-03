import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Image from "next/image"

const platforms = [
  {
    id: "instagram",
    name: "Instagram Business",
    logo: "/placeholder.svg?height=64&width=64",
    connected: true,
    account: "@yourbrand",
    lastSynced: "5 minutes ago",
    permissions: ["Publish posts", "Read insights", "Manage comments"],
  },
  {
    id: "facebook",
    name: "Facebook Pages",
    logo: "/placeholder.svg?height=64&width=64",
    connected: true,
    account: "Your Brand Page",
    lastSynced: "10 minutes ago",
    permissions: ["Publish posts", "Read insights", "Manage comments"],
  },
  {
    id: "twitter",
    name: "Twitter",
    logo: "/placeholder.svg?height=64&width=64",
    connected: false,
    account: null,
    lastSynced: null,
    permissions: ["Publish tweets", "Read analytics"],
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    logo: "/placeholder.svg?height=64&width=64",
    connected: true,
    account: "Your Company",
    lastSynced: "1 hour ago",
    permissions: ["Publish posts", "Read analytics"],
  },
  {
    id: "tiktok",
    name: "TikTok",
    logo: "/placeholder.svg?height=64&width=64",
    connected: false,
    account: null,
    lastSynced: null,
    permissions: ["Publish videos", "Read analytics"],
  },
]

export function ConnectionsTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-heading font-bold text-foreground mb-2">Connected Accounts</h2>
        <p className="text-foreground-muted">Manage your social media integrations</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {platforms.map((platform) => (
          <div key={platform.id} className="bg-background rounded-2xl shadow-sm p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-background-subtle flex items-center justify-center flex-shrink-0">
                <Image
                  src={platform.logo || "/placeholder.svg"}
                  alt={platform.name}
                  width={40}
                  height={40}
                  className="rounded"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-heading font-bold text-foreground mb-1">{platform.name}</h3>
                {platform.connected ? (
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-success" />
                    <span className="text-foreground-muted">Connected as {platform.account}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-muted" />
                    <span className="text-foreground-muted">Not connected</span>
                  </div>
                )}
              </div>
            </div>

            {platform.connected && (
              <>
                <div className="text-xs text-foreground-muted mb-3">Last synced: {platform.lastSynced}</div>
                <div className="space-y-2 mb-4">
                  <div className="text-sm font-medium text-foreground">Permissions:</div>
                  {platform.permissions.map((permission) => (
                    <div key={permission} className="flex items-center gap-2 text-sm text-foreground-muted">
                      <Check className="w-4 h-4 text-success" />
                      {permission}
                    </div>
                  ))}
                </div>
              </>
            )}

            <Button
              variant={platform.connected ? "outline" : "default"}
              className={`w-full h-12 rounded-xl ${platform.connected ? "border-error text-error hover:bg-error/10 bg-transparent" : "btn-gradient"}`}
            >
              {platform.connected ? "Disconnect" : "Connect Account"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
