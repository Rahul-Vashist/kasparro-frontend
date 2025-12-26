"use client"

import modules from "@/data/audit-modules.json"
import { useAuditStore } from "@/store/useAuditStore"

export default function AuditSidebar() {
  const { selectedModuleId, setModule } = useAuditStore()

  return (
    <aside className="w-64 border-r border-gray-800 p-4 space-y-1">
      {modules.map((module) => (
        <button
          key={module.id}
          onClick={() => setModule(module.id)}
          className={`w-full text-left px-3 py-2 rounded text-sm ${
            selectedModuleId === module.id
              ? "bg-gray-800 text-white"
              : "text-gray-400 hover:bg-gray-900 hover:text-white"
          }`}
        >
          {module.name}
        </button>
      ))}
    </aside>
  )
}
