import Link from "next/link";

export function TopNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-[color:var(--color-border)] bg-[color:var(--color-surface)]/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span
            aria-hidden
            className="inline-block h-4 w-4 rounded-sm bg-[color:var(--color-accent)]"
          />
          <span className="font-semibold tracking-tight text-[color:var(--color-text)]">
            CognoPrep
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link
            href="/dashboard"
            className="text-[color:var(--color-muted)] transition-colors hover:text-[color:var(--color-text)]"
          >
            Dashboard
          </Link>
          <Link
            href="/dashboard"
            className="text-[color:var(--color-muted)] transition-colors hover:text-[color:var(--color-text)]"
          >
            Exams
          </Link>
          <span className="text-[color:var(--color-muted-2)]">·</span>
          <span className="text-[color:var(--color-muted)]">Guest</span>
        </nav>
      </div>
    </header>
  );
}
