import { X } from 'lucide-react';

export default function Sidebar({ isOpenDesktop, isOpenMobile, onCloseMobile, children }) {
  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      {isOpenDesktop && (
        <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#f3f3f3] dark:bg-[#252526] overflow-y-auto">
          {children}
        </aside>
      )}

      {/* Mobile Slide-Over Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={onCloseMobile}
          />
          <aside className="fixed inset-y-0 left-0 w-64 max-w-[85vw] bg-[#f3f3f3] dark:bg-[#252526] border-r border-[#e0e0e0] dark:border-[#2b2b2b] flex flex-col overflow-y-auto shadow-2xl">
            <div className="h-9 px-3 border-b border-[#e0e0e0] dark:border-[#2b2b2b] flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#555555] dark:text-[#bbbbbb]">
                Sidebar
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close sidebar"
                className="p-1 rounded-sm text-[#666666] dark:text-[#999999] hover:text-[#1e1e1e] dark:hover:text-white hover:bg-[#e0e0e0] dark:hover:bg-[#37373d]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{children}</div>
          </aside>
        </div>
      )}
    </>
  );
}
