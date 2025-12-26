"use client"

import AuditSidebar from "@/components/audit/AuditSidebar"
import AuditDetails from "@/components/audit/AuditDetails"

export default function AuditPage() {
  return (
    <div className="flex min-h-full">
      <AuditSidebar />
      <AuditDetails />
    </div>
  )
}
