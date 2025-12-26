import { create } from "zustand"

interface BrandState {
  selectedBrand: string
  setBrand: (id: string) => void
}

export const useBrandStore = create<BrandState>((set) => ({
  selectedBrand: "brand1",
  setBrand: (id) => set({ selectedBrand: id }),
}))
