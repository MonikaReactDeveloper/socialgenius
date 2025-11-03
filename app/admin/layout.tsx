import { AdminSidebar } from "@/components/admin/sidebar"



export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = {
    name: "Monika Rathore",
    role: "Super Admin",
    tier: "Gold",
    image: "/admin-avatar.png",
  }

  return (
    <div className="flex">
      <AdminSidebar admin={admin} />
      <main className="ml-[280px] flex-1 p-6 bg-background">{children}</main>
    </div>
  )
}
