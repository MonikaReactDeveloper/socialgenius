export function DashboardHeader() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div>
      <h1 className="text-3xl font-heading font-bold text-foreground mb-1">Good morning, Alex</h1>
      <p className="text-foreground-muted">{currentDate}</p>
    </div>
  )
}
