import { BrandMark } from "./BrandMark";
import { NavLinks } from "./NavLinks";

export const Sidebar = () => {
  return (
    <aside className="hidden w-56 shrink-0 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)] lg:flex">
      <div className="flex h-14 items-center px-4">
        <BrandMark />
      </div>
      <div className="scroll-area flex-1 overflow-y-auto px-3 py-3">
        <NavLinks />
      </div>
    </aside>
  );
};
