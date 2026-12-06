interface DropdownMenuProps {
  value: string;
  onChange: (newValue: string) => void;
  children: React.ReactNode;
}

export function DropdownMenu({
  value,
  onChange,
  children
} : DropdownMenuProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${value === "" && "text-gray-400"} bg-[#252525] rounded-md border-2 border-gray-800/20 py-2 px-2`}
    >
      {children}
    </select>
  )
}