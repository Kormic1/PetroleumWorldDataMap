export default function SidePanel() {
  return (
    <nav className="
    absolute
    top-4
    left-4
    bottom-4
    w-72
    z-10
    rounded-xl
    border border-white/10
    bg-[#151515]/90
    text-white
    p-4
  ">
    <h2 className="text-lg font-semibold">
      Map Settings
    </h2>

    <div className="mt-3">
      <label className="block text-sm mb-2">
        Zoom <span className="font-extrabold text-amber-200">(WIP)</span>
      </label>
      <input type="range" className="w-full" />
    </div>
  </nav>
  )
}