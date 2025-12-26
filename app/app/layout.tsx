"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  const linkClass = (path: string) =>
    `px-3 py-2 rounded text-sm ${
      pathname === path
        ? "bg-gray-800 text-white"
        : "text-gray-400 hover:bg-gray-900 hover:text-white"
    }`

  return (
    <div className="flex min-h-screen bg-black text-white">
      <aside className="w-56 border-r border-gray-800 p-4">
        <h1 className="text-lg font-semibold mb-6">Kasparro</h1>

        <nav className="flex flex-col gap-1">
          <Link href="/app/dashboard" className={linkClass("/app/dashboard")}>
            Dashboard
          </Link>
          <Link href="/app/audit" className={linkClass("/app/audit")}>
            Audit
          </Link>
          <Link
            href="/app/architecture"
            className={linkClass("/app/architecture")}
          >
            Architecture
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}
