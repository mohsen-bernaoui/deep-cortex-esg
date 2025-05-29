import { create } from "zustand"
import { persist } from "zustand/middleware"

interface ReportItem {
  id: string
  title: string
  category: string
  type: "chart" | "table" | "metric"
  modelPath?: string
  targetName?: string
  data?: any // Store the actual data for the component
}

interface ReportState {
  reportItems: ReportItem[]
  addToReport: (item: ReportItem) => void
  removeFromReport: (id: string) => void
  reorderReport: (fromIndex: number, toIndex: number) => void
  clearReport: () => void
  updateReportItemData: (id: string, data: any) => void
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
      removeFromReport: (id) =>
        set((state) => ({
          reportItems: state.reportItems.filter((item) => item.id !== id),
        })),
      reorderReport: (fromIndex, toIndex) =>
        set((state) => {
          const items = [...state.reportItems]
          const [reorderedItem] = items.splice(fromIndex, 1)
          items.splice(toIndex, 0, reorderedItem)
          return { reportItems: items }
        }),
      clearReport: () => set({ reportItems: [] }),
      updateReportItemData: (id, data) =>
        set((state) => ({
          reportItems: state.reportItems.map((item) => (item.id === id ? { ...item, data } : item)),
        })),
    }),
    {
      name: "report-storage",
    },
  ),
)
