import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { submitQuiz } from "@/lib/actions";
import { Button, LinkButton } from "@/components/Button";

export const dynamic = "force-dynamic";

type SearchParams = {
  module?: string;
  score?: string;
  total?: string;
};

export default async function QuizPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { slug } = await params;
  const sp = await searchParams;

  const exam = await prisma.exam.findUnique({
    where: { slug },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: { _count: { select: { questions: true } } },
      },
    },
  });
  if (!exam) notFound();

  // Result screen
  if (sp.score !== undefined && sp.total !== undefined && sp.module) {
    const score = Number(sp.score);
    const total = Number(sp.total);
    const mod = exam.modules.find((m) => m.id === sp.module);
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const passed = pct >= 70;

    return (
      <section className="mx-auto flex max-w-2xl flex-col gap-6">
        <nav className="text-sm text-[color:var(--color-muted)]">
          <Link href={`/exams/${exam.slug}`} className="hover:text-[color:var(--color-text)]">
            ← {exam.code}
          </Link>
        </nav>
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Quiz results</h1>
          <p className="mt-1 text-[color:var(--color-muted)]">
            {mod?.title ?? "Module quiz"}
          </p>
        </header>
        <div className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-8">
          <div className="flex items-baseline gap-3">
            <span
              className={`text-5xl font-bold ${
                passed
                  ? "text-[color:var(--color-success)]"
                  : "text-[color:var(--color-accent)]"
              }`}
            >
              {pct}%
            </span>
            <span className="text-[color:var(--color-muted)]">
              {score} / {total} correct
            </span>
          </div>
          <p className="mt-4 text-[color:var(--color-muted)]">
            {passed
              ? "Nicely done — you've got a solid grasp of this module."
              : "Not quite there yet. Revisit the lessons and try again."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href={`/exams/${exam.slug}/quiz?module=${sp.module}`}>
              Retake quiz
            </LinkButton>
            <LinkButton href={`/exams/${exam.slug}`} variant="secondary">
              Back to exam
            </LinkButton>
          </div>
        </div>
      </section>
    );
  }

  // Module picker
  if (!sp.module) {
    const withQuestions = exam.modules.filter(
      (m) => m._count.questions > 0,
    );
    return (
      <section className="flex max-w-3xl flex-col gap-6">
        <nav className="text-sm text-[color:var(--color-muted)]">
          <Link href={`/exams/${exam.slug}`} className="hover:text-[color:var(--color-text)]">
            ← {exam.code}
          </Link>
        </nav>
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Pick a quiz</h1>
          <p className="mt-1 text-[color:var(--color-muted)]">
            Each quiz tests a single module. Stage 1 uses multiple-choice
            questions only; case-study and drag-drop formats arrive in later
            stages.
          </p>
        </header>
        <ul className="flex flex-col gap-3">
          {withQuestions.map((m) => (
            <li key={m.id}>
              <Link
                href={`/exams/${exam.slug}/quiz?module=${m.id}`}
                className="flex items-center justify-between rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-5 transition-colors hover:border-[color:var(--color-accent)]/60"
              >
                <div>
                  <h2 className="font-semibold">{m.title}</h2>
                  <p className="mt-1 text-sm text-[color:var(--color-muted)]">
                    {m._count.questions} questions
                  </p>
                </div>
                <span className="text-[color:var(--color-muted)]">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  // Quiz form
  const mod = await prisma.module.findFirst({
    where: { id: sp.module, examId: exam.id },
    include: {
      questions: {
        orderBy: { order: "asc" },
        include: { choices: { orderBy: { order: "asc" } } },
      },
    },
  });
  if (!mod) notFound();

  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6">
      <nav className="text-sm text-[color:var(--color-muted)]">
        <Link href={`/exams/${exam.slug}`} className="hover:text-[color:var(--color-text)]">
          ← {exam.code}
        </Link>
      </nav>
      <header>
        <h1 className="text-3xl font-bold tracking-tight">{mod.title}</h1>
        <p className="mt-1 text-[color:var(--color-muted)]">
          {mod.questions.length} questions · no time limit in practice mode
        </p>
      </header>

      <form action={submitQuiz} className="flex flex-col gap-6">
        <input type="hidden" name="examSlug" value={exam.slug} />
        <input type="hidden" name="moduleId" value={mod.id} />

        {mod.questions.map((q, qi) => (
          <fieldset
            key={q.id}
            className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6"
          >
            <legend className="text-xs font-semibold uppercase tracking-wider text-[color:var(--color-muted-2)]">
              Question {qi + 1}
            </legend>
            <p className="mt-2 text-base font-medium">{q.prompt}</p>
            <ul className="mt-4 flex flex-col gap-2">
              {q.choices.map((c) => (
                <li key={c.id}>
                  <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-bg)] p-3 transition-colors hover:border-[color:var(--color-accent)]/60">
                    <input
                      type="radio"
                      name={`q-${q.id}`}
                      value={c.id}
                      required
                      className="mt-1 accent-[color:var(--color-accent)]"
                    />
                    <span className="text-sm">{c.label}</span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        ))}

        <div className="flex items-center justify-between">
          <LinkButton href={`/exams/${exam.slug}`} variant="ghost">
            Cancel
          </LinkButton>
          <Button type="submit">Submit quiz</Button>
        </div>
      </form>
    </section>
  );
}
