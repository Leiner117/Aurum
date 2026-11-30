import Image from "next/image";

// Branded first paint shown while persisted state rehydrates (matches the native splash)
export const AppSplash = () => (
  <div className="flex h-dvh flex-col items-center justify-center gap-4 bg-[var(--color-background)]">
    <Image
      src="/icon-192.png"
      alt="Aurum"
      width={64}
      height={64}
      priority
      className="animate-pop rounded-2xl shadow-e2"
    />
    <div className="h-1 w-16 overflow-hidden rounded-full shimmer" aria-hidden="true" />
    <span className="sr-only">Loading Aurum</span>
  </div>
);
