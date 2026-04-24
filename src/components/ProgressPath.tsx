type Node = { label: string; state: "done" | "current" | "locked" };

export function ProgressPath({ nodes }: { nodes: Node[] }) {
  return (
    <ol className="flex items-center gap-2" aria-label="Progress path">
      {nodes.map((n, i) => {
        const isLast = i === nodes.length - 1;
        const dot =
          n.state === "done"
            ? "bg-[color:var(--color-accent)]"
            : n.state === "current"
              ? "bg-[color:var(--color-accent)]/60 ring-2 ring-[color:var(--color-accent)]"
              : "bg-[color:var(--color-surface-2)]";
        const line =
          n.state === "done"
            ? "bg-[color:var(--color-accent)]/60"
            : "bg-[color:var(--color-surface-2)]";
        return (
          <li key={n.label} className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <span
                aria-label={`${n.label} (${n.state})`}
                className={`block h-3.5 w-3.5 rounded-full ${dot}`}
              />
              <span className="mt-1 max-w-[8rem] truncate text-[11px] text-[color:var(--color-muted)]">
                {n.label}
              </span>
            </div>
            {!isLast && <span className={`h-0.5 w-10 ${line}`} aria-hidden />}
          </li>
        );
      })}
    </ol>
  );
}
