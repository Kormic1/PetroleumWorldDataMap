import { Button } from "./Button";

interface PopupWindowProps {
  isVisible: boolean;
  onVisibilityChange: (isVisible: boolean) => void;
  size?: "compact" | "plot";
  children: React.ReactNode;
}

export function PopupWindow({
  isVisible,
  onVisibilityChange,
  size = "compact",
  children,
}: PopupWindowProps) {
  const panelClasses =
    size === "plot"
      ? "w-[78vw] max-w-6xl h-[80vh] max-h-[820px]"
      : "w-1/3 max-h-7/12";

  return (
    <div
      onClick={() => onVisibilityChange(false)}
      className={`fixed inset-0 z-20 flex items-center justify-center bg-black/40
      transition-all duration-300 ease-out
      ${isVisible ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-5 invisible"}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`flex flex-col rounded-xl border border-white/10 bg-[#151515]/95 text-white p-4 ${panelClasses}`}
      >
        <div className="flex w-full shrink-0 justify-end mb-2">
          <Button
            className="p-2"
            onClick={() => onVisibilityChange(false)}
          >
            <img src="/icons/close-x.svg" alt="Close" className="invert h-4 w-4" />
          </Button>
        </div>
        <div className="flex-1 min-h-0 flex flex-col items-stretch justify-center p-4 pt-0">
          {children}
        </div>
      </div>
    </div>
  );
}