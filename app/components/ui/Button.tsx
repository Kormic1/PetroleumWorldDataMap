interface ButtonProps {
  isActive?: boolean;
  onClick: () => void;
  disabledTooltip?: string;
  className? : string;
  children: React.ReactNode;
}

export function Button({
  isActive = true,
  onClick,
  disabledTooltip,
  className,
  children
} : ButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onClick()}
      title={!isActive ? disabledTooltip : undefined}
      className={`text-xs font-semibold border-2 rounded border-[#835d17]
          ${isActive ? "bg-[#353535] hover:bg-[#454545]" : "bg-[#252525] text-gray-400"} ${className}`}
      disabled={!isActive}
    >
      {children}
    </button>
  )
}