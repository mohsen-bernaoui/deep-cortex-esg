interface ESGBadgeProps {
  type: "E" | "S" | "G";
  label: string;
}

export function ESGBadge({ type, label }: ESGBadgeProps) {
  const colors = {
    E: "bg-green-500 text-white",
    S: "bg-blue-500 text-white",
    G: "bg-red-500 text-white",
  };

  return (
    <span
      className={`${colors[type]} px-3 py-1 rounded-full text-xs font-semibold shadow-sm`}
    >
      {label}
    </span>
  );
}
