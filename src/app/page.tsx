import { LinkButton } from "@/components/Button";

export default function LandingPage() {
  return (
    <section className="flex flex-col items-start gap-10 pt-12">
      <div className="max-w-3xl">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-3 py-1 text-xs text-[color:var(--color-muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)]" />
          Preparing you for Microsoft certifications
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Learn. Practice.{" "}
          <span className="text-[color:var(--color-accent)]">Certify.</span>
        </h1>
        <p className="mt-5 text-lg text-[color:var(--color-muted)]">
          CognoPrep is an interactive, agent-guided platform that walks you
          through every Microsoft certification the way boot.dev teaches code —
          short lessons, hands-on labs, and exam-style quizzes with a learning
          agent at your side.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/dashboard">Browse exams</LinkButton>
          <LinkButton href="/exams/az-900" variant="secondary">
            Start AZ-900
          </LinkButton>
        </div>
      </div>

      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            title: "Guided theory",
            body: "Short modules sourced from official Microsoft Learn study guides — nothing from braindumps.",
          },
          {
            title: "Hands-on labs",
            body: "Real Azure labs (coming soon) provisioned with Bicep and cleaned up automatically.",
          },
          {
            title: "Agent-coached quizzes",
            body: "Interactive end-of-topic quizzes with a learning agent that hints — disabled in the final exam simulation.",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-5"
          >
            <div className="mb-3 h-1 w-8 rounded bg-[color:var(--color-accent)]" />
            <h3 className="text-base font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-[color:var(--color-muted)]">
              {f.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
