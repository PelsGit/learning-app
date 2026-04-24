"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { MOCK_USER_ID } from "@/lib/mockUser";

export async function completeLesson(formData: FormData) {
  const lessonId = String(formData.get("lessonId") ?? "");
  const examSlug = String(formData.get("examSlug") ?? "");
  const nextHref = String(formData.get("nextHref") ?? "");
  if (!lessonId || !examSlug) throw new Error("Invalid form submission");

  // Only allow marking lessons that actually exist (guards against forged IDs).
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    select: { id: true },
  });
  if (!lesson) throw new Error("Lesson not found");

  await prisma.userProgress.upsert({
    where: {
      userId_lessonId: { userId: MOCK_USER_ID, lessonId: lesson.id },
    },
    update: {},
    create: { userId: MOCK_USER_ID, lessonId: lesson.id },
  });

  revalidatePath(`/exams/${examSlug}`);
  redirect(nextHref || `/exams/${examSlug}`);
}

type SubmittedAnswers = Record<string, string>;

export async function submitQuiz(formData: FormData) {
  const examSlug = String(formData.get("examSlug") ?? "");
  const moduleId = String(formData.get("moduleId") ?? "");
  if (!examSlug || !moduleId) throw new Error("Invalid form submission");

  const questions = await prisma.question.findMany({
    where: { moduleId },
    include: { choices: true },
  });
  if (questions.length === 0) {
    redirect(`/exams/${examSlug}`);
  }

  const answers: SubmittedAnswers = {};
  for (const q of questions) {
    const v = formData.get(`q-${q.id}`);
    if (typeof v === "string") answers[q.id] = v;
  }

  let score = 0;
  for (const q of questions) {
    const picked = answers[q.id];
    const correct = q.choices.find((c) => c.isCorrect);
    if (correct && picked === correct.id) score += 1;
  }

  await prisma.quizAttempt.create({
    data: {
      userId: MOCK_USER_ID,
      moduleId,
      score,
      total: questions.length,
    },
  });

  const params = new URLSearchParams({
    module: moduleId,
    score: String(score),
    total: String(questions.length),
  });
  redirect(`/exams/${examSlug}/quiz?${params.toString()}`);
}
