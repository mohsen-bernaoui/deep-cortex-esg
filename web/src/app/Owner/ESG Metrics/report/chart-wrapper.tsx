import type React from "react";
import { useEffect, useRef } from "react";

interface ChartWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export const ChartWrapper: React.FC<ChartWrapperProps> = ({
  children,
  className = "",
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Force re-render of charts when component mounts
    const timer = setTimeout(() => {
      if (wrapperRef.current) {
        const event = new Event("resize");
        window.dispatchEvent(event);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={wrapperRef} className={`chart-wrapper ${className}`}>
      {children}
    </div>
  );
};
