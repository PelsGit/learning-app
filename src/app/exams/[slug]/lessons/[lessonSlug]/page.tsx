import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { completeLesson } from "@/lib/actions";
import { Button, LinkButton } from "@/components/Button";
import { MOCK_USER_ID } from "@/lib/mockUser";

export const dynamic = "force-dynamic";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lessonSlug: string }>;
}) {
  const { slug, lessonSlug } = await params;

  const exam = await prisma.exam.findUnique({
    where: { slug },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: { lessons: { orderBy: { order: "asc" } } },
      },
    },
  });
  if (!exam) notFound();

  // Flat ordered list of lessons across modules.
  const flat = exam.modules.flatMap((m) =>
    m.lessons.map((l) => ({ module: m, lesson: l })),
  );
  const idx = flat.findIndex((x) => x.lesson.slug === lessonSlug);
  if (idx === -1) notFound();

  const current = flat[idx];
  const next = flat[idx + 1] ?? null;

  const progress = await prisma.userProgress.findUnique({
    where: {
      userId_lessonId: {
        userId: MOCK_USER_ID,
        lessonId: current.lesson.id,
      },
    },
  });
  const isCompleted = Boolean(progress);

  const nextHref = next
    ? `/exams/${exam.slug}/lessons/${next.lesson.slug}`
    : `/exams/${exam.slug}/quiz?module=${current.module.id}`;

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-6">
      <nav className="flex items-center gap-2 text-sm text-[color:var(--color-muted)]">
        <Link href={`/exams/${exam.slug}`} className="hover:text-[color:var(--color-text)]">
          {exam.code}
        </Link>
        <span>/</span>
        <span>{current.module.title}</span>
      </nav>

      <header>
        <h1 className="text-3xl font-bold tracking-tight">
          {current.lesson.title}
        </h1>
        <p className="mt-1 text-sm text-[color:var(--color-muted-2)]">
          Lesson {idx + 1} of {flat.length}
        </p>
      </header>

      {/*
        Body HTML is sourced exclusively from trusted seed content in prisma/seed.ts.
        No user-generated HTML is rendered here. When lesson authoring moves to
        untrusted sources, sanitize before rendering (e.g. DOMPurify on a prose Markdown pipeline).
      */}
      <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: current.lesson.bodyHtml }}
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[color:var(--color-border)] pt-6">
        <LinkButton href={`/exams/${exam.slug}`} variant="ghost">
          ← Back to exam
        </LinkButton>

        <div className="flex items-center gap-3">
          {isCompleted ? (
            <>
              <span className="text-xs text-[color:var(--color-muted)]">
                ✓ Completed
              </span>
              <LinkButton href={nextHref}>
                {next ? "Next lesson" : "Take quiz"}
              </LinkButton>
            </>
          ) : (
            <form action={completeLesson} className="flex items-center gap-3">
              <input type="hidden" name="lessonId" value={current.lesson.id} />
              <input type="hidden" name="examSlug" value={exam.slug} />
              <input type="hidden" name="nextHref" value={nextHref} />
              <Button type="submit">
                {next ? "Mark complete & continue" : "Mark complete & take quiz"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </article>
  );
}
