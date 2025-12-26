"use client"

import SnapshotCard from "@/components/dashboard/SnapshotCard"
import dashboardData from "@/data/dashboard.json"
import brands from "@/data/brands.json"
import { useBrandStore } from "@/store/useBrandStore"

export default function DashboardPage() {
  const { selectedBrand, setBrand } = useBrandStore()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        {/* Brand Selector */}
        <select
          value={selectedBrand}
          onChange={(e) => setBrand(e.target.value)}
          className="border rounded px-3 py-2 text-black"
        >
          {brands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>
      </div>

      {/* Snapshot Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SnapshotCard
          label="AI Visibility Score"
          value={dashboardData.aiVisibility}
        />
        <SnapshotCard
          label="Trust / EEAT Score"
          value={dashboardData.eeatScore}
        />
        <SnapshotCard
          label="Non-Branded Keyword Coverage"
          value={`${dashboardData.keywordCoverage}%`}
        />
        <SnapshotCard
          label="Last Audit"
          value={dashboardData.lastAudit}
        />
      </div>
    </div>
  )
}
