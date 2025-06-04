import type React from "react";
import { Loader2 } from "lucide-react";

interface LoadingStateProps {
  color?: "green" | "blue" | "purple";
}

const LoadingState: React.FC<LoadingStateProps> = ({ color = "green" }) => {
  const colorClass = {
    green: "text-green-600",
    blue: "text-blue-600",
    purple: "text-purple-600",
  }[color];

  return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className={`w-8 h-8 animate-spin ${colorClass}`} />
    </div>
  );
};

export default LoadingState;
