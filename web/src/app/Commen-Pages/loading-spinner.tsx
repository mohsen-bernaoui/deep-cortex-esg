import { Loader } from "lucide-react";
import { motion } from "framer-motion";

interface LoadingSpinnerProps {
  readonly size?: number;
  readonly color?: string;
  readonly strokeWidth?: number;
}

export default function LoadingSpinner({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
}: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen ">
      <div className="flex items-center space-x-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          <Loader size={size} color={color} strokeWidth={strokeWidth} />
        </motion.div>
      </div>
    </div>
  );
}
