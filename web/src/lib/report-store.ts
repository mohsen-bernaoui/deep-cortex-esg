import { create } from "zustand"
import { persist } from "zustand/middleware"

interface ReportItem {
  id: string
  title: string
  category: string
  type: "chart" | "table" | "metric"
}

interface ReportState {
  reportItems: ReportItem[]
  addToReport: (item: ReportItem) => void
  removeFromReport: (id: string) => void
  reorderReport: (fromIndex: number, toIndex: number) => void
  clearReport: () => void
}

export const useReportStore = create<ReportState>()(
  persist(
    (set, get) => ({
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
      removeFromReport: (id) => set((state) => ({ reportItems: state.reportItems.filter((item) => item.id !== id) })),
      reorderReport: (fromIndex, toIndex) =>
        set((state) => {
          const items = [...state.reportItems]
          const [reorderedItem] = items.splice(fromIndex, 1)
          items.splice(toIndex, 0, reorderedItem)
          return { reportItems: items }
        }),
      clearReport: () => set({ reportItems: [] }),
    }),
    {
      name: "report-storage",
    },
  ),
)
