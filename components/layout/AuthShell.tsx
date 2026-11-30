import Image from "next/image";

interface AuthShellProps {
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}

// Shared frame for login/register: soft gold glow behind the logo, elevated form card
export const AuthShell = ({ subtitle, children, footer }: AuthShellProps) => (
  <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[var(--color-background)] px-4 py-10">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-[18%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[var(--color-primary)] opacity-[0.10] blur-[110px]"
    />
    <div className="relative w-full max-w-sm animate-rise-in">
      <div className="mb-8 flex flex-col items-center gap-3">
        <Image src="/logo.png" alt="Aurum" width={64} height={64} priority className="animate-pop" />
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--color-foreground)]">Aurum</h1>
          <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">{subtitle}</p>
        </div>
      </div>
      <div className="rounded-[var(--radius-sheet)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-e2">
        {children}
      </div>
      <div className="mt-6 text-center text-sm text-[var(--color-muted-foreground)] [&_a]:text-[var(--color-primary-text)]">
        {footer}
      </div>
    </div>
  </div>
);
