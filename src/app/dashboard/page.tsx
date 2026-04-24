import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const exams = await prisma.exam.findMany({
    orderBy: { code: "asc" },
    include: { _count: { select: { modules: true } } },
  });

  return (
    <section className="flex flex-col gap-8">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your exams</h1>
          <p className="mt-1 text-[color:var(--color-muted)]">
            Pick a Microsoft certification to start preparing.
          </p>
        </div>
      </header>

      {exams.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-10 text-center text-[color:var(--color-muted)]">
          <p>
            No exams are seeded yet. Run{" "}
            <code className="text-[color:var(--color-accent)]">
              npm run db:migrate && npm run db:seed
            </code>
            .
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {exams.map((e) => (
            <li key={e.id}>
              <Link
                href={`/exams/${e.slug}`}
                className="group block rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 transition-colors hover:border-[color:var(--color-accent)]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[color:var(--color-surface-2)] px-2.5 py-0.5 text-xs font-medium text-[color:var(--color-accent)]">
                    {e.code}
                  </span>
                  <span className="text-xs text-[color:var(--color-muted)]">
                    {e._count.modules} modules
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-semibold group-hover:text-[color:var(--color-accent)]">
                  {e.title}
                </h2>
                <p className="mt-2 text-sm text-[color:var(--color-muted)]">
                  {e.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
