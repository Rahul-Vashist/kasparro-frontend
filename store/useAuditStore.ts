import { create } from "zustand"

interface AuditState {
  selectedModuleId: string
  setModule: (id: string) => void
}

export const useAuditStore = create<AuditState>((set) => ({
  selectedModuleId: "ai_visibility",
  setModule: (id) => set({ selectedModuleId: id }),
}))
