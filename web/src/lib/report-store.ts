import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface ReportItem {
  id: string
  title: string
  category: string
  type: string
}

interface ReportStore {
  reportItems: ReportItem[]
  addToReport: (item: ReportItem) => void
  removeFromReport: (id: string) => void
  reorderReport: (fromIndex: number, toIndex: number) => void
  clearReport: () => void
}

export const useReportStore = create<ReportStore>()(
  persist(
    (set) => ({
      reportItems: [],
      addToReport: (item) =>
        set((state) => {
          // Check if item already exists
          const exists = state.reportItems.some((i) => i.id === item.id)
          if (exists) {
            return state
          }
          return { reportItems: [...state.reportItems, item] }
        }),
      removeFromReport: (id) =>
        set((state) => ({
          reportItems: state.reportItems.filter((item) => item.id !== id),
        })),
      reorderReport: (fromIndex, toIndex) =>
        set((state) => {
          const newItems = [...state.reportItems]
          const [removed] = newItems.splice(fromIndex, 1)
          newItems.splice(toIndex, 0, removed)
          return { reportItems: newItems }
        }),
      clearReport: () => set({ reportItems: [] }),
    }),
    {
      name: "esg-report-storage",
    },
  ),
)
