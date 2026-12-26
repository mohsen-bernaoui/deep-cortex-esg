import type React from "react"
import { Loader2 } from "lucide-react"

const LoadingState: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className="w-8 h-8 animate-spin text-green-600" />
    </div>
  )
}

export default LoadingState
