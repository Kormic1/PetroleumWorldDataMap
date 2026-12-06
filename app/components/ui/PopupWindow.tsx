import { Button } from "./Button";

interface PopupWindowProps {
  isVisible: boolean;
  onVisibilityChange: (isVisible: boolean) => void;
  children?: React.ReactNode;
}

export function PopupWindow({
  isVisible,
  onVisibilityChange,
  children
} : PopupWindowProps) {
  return (
    <div 
      onClick={() => onVisibilityChange(false)}
      className={`absolute flex inset-0 z-10 items-center justify-center bg-black/40
      transition-all duration-300 ease-out
      ${isVisible ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-5 invisible"}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col w-1/3 max-h-7/12 rounded-xl border border-white/10 bg-[#151515]/90 text-white p-4"
      >
        <div className="flex w-full h-1/10 shrink-0 justify-end">
          <Button
            className="max-w-1/8 p-2"
            onClick={() => onVisibilityChange(false)}
          >
            <img src="icons/close-x.svg" className="invert"/>
          </Button>
        </div>
        <div className="flex-1 min-h-0 flex flex-col p-4 pt-0">
          {children}
        </div>
      </div>
    </div>
  )
}