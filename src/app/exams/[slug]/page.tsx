import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProgressPath } from "@/components/ProgressPath";
import { LinkButton } from "@/components/Button";
import { MOCK_USER_ID } from "@/lib/mockUser";

export const dynamic = "force-dynamic";

export default async function ExamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = await prisma.exam.findUnique({
    where: { slug },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: {
          lessons: { orderBy: { order: "asc" } },
          _count: { select: { questions: true } },
        },
      },
    },
  });
  if (!exam) notFound();

  const allLessonIds = exam.modules.flatMap((m) => m.lessons.map((l) => l.id));
  const completed = allLessonIds.length
    ? await prisma.userProgress.findMany({
        where: { userId: MOCK_USER_ID, lessonId: { in: allLessonIds } },
        select: { lessonId: true },
      })
    : [];
  const completedSet = new Set(completed.map((c) => c.lessonId));

  const progressNodes = exam.modules.map((m) => {
    const total = m.lessons.length;
    const done = m.lessons.filter((l) => completedSet.has(l.id)).length;
    return {
      label: m.title,
      state:
        total > 0 && done === total
          ? ("done" as const)
          : done > 0
            ? ("current" as const)
            : ("locked" as const),
    };
  });

  const firstIncompleteLesson =
    exam.modules
      .flatMap((m) =>
        m.lessons.map((l) => ({ moduleSlug: m.slug, lesson: l })),
      )
      .find((x) => !completedSet.has(x.lesson.id)) ?? null;

  const totalLessons = allLessonIds.length;
  const doneLessons = completedSet.size;

  return (
    <section className="flex flex-col gap-8">
      <header>
        <Link
          href="/dashboard"
          className="text-sm text-[color:var(--color-muted)] hover:text-[color:var(--color-text)]"
        >
          ← All exams
        </Link>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="rounded-full bg-[color:var(--color-surface-2)] px-2.5 py-0.5 text-xs font-medium text-[color:var(--color-accent)]">
              {exam.code}
            </span>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              {exam.title}
            </h1>
            <p className="mt-2 max-w-2xl text-[color:var(--color-muted)]">
              {exam.summary}
            </p>
            {exam.studyGuideUrl && (
              <a
                className="mt-2 inline-block text-xs text-[color:var(--color-muted)] underline underline-offset-2 hover:text-[color:var(--color-accent)]"
                href={exam.studyGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official study guide ↗
              </a>
            )}
          </div>
          <div className="flex items-center gap-3">
            {firstIncompleteLesson ? (
              <LinkButton
                href={`/exams/${exam.slug}/lessons/${firstIncompleteLesson.lesson.slug}`}
              >
                {doneLessons === 0 ? "Start learning" : "Continue"}
              </LinkButton>
            ) : (
              <LinkButton href={`/exams/${exam.slug}/quiz`}>
                Take exam-style quiz
              </LinkButton>
            )}
          </div>
        </div>
      </header>

      <div className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-[color:var(--color-muted)]">
              Your path
            </h2>
            <p className="mt-1 text-xs text-[color:var(--color-muted-2)]">
              {doneLessons} of {totalLessons} lessons complete
            </p>
          </div>
          {progressNodes.length > 0 && <ProgressPath nodes={progressNodes} />}
        </div>
      </div>

      <ol className="flex flex-col gap-4">
        {exam.modules.map((m, i) => {
          const total = m.lessons.length;
          const done = m.lessons.filter((l) => completedSet.has(l.id)).length;
          return (
            <li
              key={m.id}
              className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--color-surface-2)] text-xs text-[color:var(--color-muted)]">
                      {i + 1}
                    </span>
                    <h3 className="text-lg font-semibold">{m.title}</h3>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm text-[color:var(--color-muted)]">
                    {m.summary}
                  </p>
                </div>
                <div className="text-xs text-[color:var(--color-muted)]">
                  {done}/{total} lessons · {m._count.questions} quiz questions
                </div>
              </div>
              <ul className="mt-4 flex flex-col divide-y divide-[color:var(--color-border)]">
                {m.lessons.map((l) => {
                  const isDone = completedSet.has(l.id);
                  return (
                    <li key={l.id}>
                      <Link
                        href={`/exams/${exam.slug}/lessons/${l.slug}`}
                        className="flex items-center justify-between py-3 text-sm transition-colors hover:text-[color:var(--color-accent)]"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            aria-hidden
                            className={`inline-block h-2.5 w-2.5 rounded-full ${
                              isDone
                                ? "bg-[color:var(--color-accent)]"
                                : "bg-[color:var(--color-surface-2)]"
                            }`}
                          />
                          {l.title}
                        </span>
                        <span className="text-xs text-[color:var(--color-muted-2)]">
                          {isDone ? "Completed" : "Open →"}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
