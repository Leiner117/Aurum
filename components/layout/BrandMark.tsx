import Image from "next/image";

export const BrandMark = () => (
  <div className="flex items-center gap-2.5">
    <Image src="/logo.png" alt="Aurum" width={28} height={28} priority className="shrink-0" />
    <span className="font-semibold tracking-wide text-[var(--color-foreground)]">Aurum</span>
  </div>
);
