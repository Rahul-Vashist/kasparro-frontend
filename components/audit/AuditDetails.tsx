"use client"

import modules from "@/data/audit-modules.json"
import { useAuditStore } from "@/store/useAuditStore"

export default function AuditDetails() {
  const { selectedModuleId } = useAuditStore()
  const module = modules.find((m) => m.id === selectedModuleId)

  if (!module) {
    return (
      <div className="flex-1 p-6">
        <p className="text-gray-400">Select an audit module</p>
      </div>
    )
  }

  return (
    <div className="flex-1 p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">{module.name}</h1>
        <p className="text-gray-400 mt-1">
          Score: <span className="text-white">{module.score}</span>
        </p>
      </div>

      {/* Insights */}
      <section>
        <h2 className="text-sm uppercase tracking-wide text-gray-400 mb-2">
          Insights
        </h2>
        <ul className="space-y-2">
          {module.insights.map((insight) => (
            <li
              key={insight}
              className="border border-gray-800 rounded-md p-3"
            >
              {insight}
            </li>
          ))}
        </ul>
      </section>

      {/* Issues */}
      <section>
        <h2 className="text-sm uppercase tracking-wide text-gray-400 mb-2">
          Issues
        </h2>
        <ul className="space-y-2">
          {module.issues.map((issue) => (
            <li
              key={issue}
              className="border border-gray-800 rounded-md p-3"
            >
              {issue}
            </li>
          ))}
        </ul>
      </section>

      {/* Recommendations */}
      <section>
        <h2 className="text-sm uppercase tracking-wide text-gray-400 mb-2">
          Recommendations
        </h2>
        <ul className="space-y-2">
          {module.recommendations.map((rec) => (
            <li
              key={rec}
              className="border border-gray-800 rounded-md p-3"
            >
              {rec}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
