/**
 * Pictures of Wizlet's two home-screen widgets, drawn in HTML so they stay
 * sharp, load instantly and need no screenshots. They mirror the Android
 * widgets (vocabulary_widget.xml, facts_widget.xml) and the app's words.
 */

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-1.5 w-full rounded-full bg-ink">
      <div className="h-full rounded-full bg-marker" style={{ width: `${value}%` }} />
    </div>
  );
}

/** The words widget: today's card with "See again" / "Got it". */
export function WordsWidget({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-[28px] bg-white p-4 shadow-lg ring-2 ring-line ${className}`}>
      <div className="flex items-center justify-between text-sm">
        <span className="font-bold">Korean words</span>
        <span className="text-pencil">3 of 10 learned</span>
      </div>
      <div className="mt-2">
        <ProgressBar value={30} />
      </div>
      <div className="mt-3 rounded-2xl border-2 border-ink bg-white p-4 shadow-sticker-sm">
        <span className="inline-block rounded-lg border-2 border-ink px-2 text-xs font-medium">
          noun
        </span>
        <p className="mt-3">
          <span className="rounded-md bg-marker px-1.5 text-4xl font-black" lang="ko">
            학교
          </span>
        </p>
        <p className="mt-1 text-sm text-pencil">hakgyo</p>
        <p className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-pencil">
          Meaning
        </p>
        <p className="font-bold">school</p>
        <div className="mt-3 rounded-xl bg-card px-3 py-2 text-sm">
          <span lang="ko">학생들이 학교에 갑니다.</span>
          <span className="block text-pencil">The students are going to school.</span>
        </div>
      </div>
      <div className="mt-3 flex gap-2 text-sm font-semibold">
        <span className="flex-1 rounded-full border-2 border-ink py-2 text-center">See again</span>
        <span className="flex-1 rounded-full bg-ink py-2 text-center text-white">Got it</span>
      </div>
    </div>
  );
}

/** The facts widget: today's fact with its topic tag and a photo. */
export function FactsWidget({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-[28px] bg-white p-4 shadow-lg ring-2 ring-line ${className}`}>
      <div className="flex items-center justify-between text-sm">
        <span className="font-bold">Daily facts</span>
        <span className="text-pencil">2 of 10 read</span>
      </div>
      <div className="mt-2">
        <ProgressBar value={20} />
      </div>
      <div className="mt-3 overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-sticker-sm">
        {/* A drawn "photo" of Saturn, so no image needs loading. */}
        <div className="relative flex h-24 items-center justify-center bg-night">
          <span className="absolute left-2 top-2 rounded-full bg-marker px-2 font-mono text-[10px] font-bold tracking-[0.08em]">
            SPACE
          </span>
          <svg width="120" height="60" viewBox="0 0 120 60" aria-hidden="true">
            <ellipse cx="60" cy="30" rx="54" ry="12" fill="none" stroke="#e8e2d0" strokeWidth="5" />
            <circle cx="60" cy="30" r="20" fill="#d9b77e" />
            <path d="M42 24h36M41 32h38" stroke="#b8925a" strokeWidth="3" />
            <path d="M8 30a54 12 0 0 0 104 0" fill="none" stroke="#f1ecdf" strokeWidth="5" />
          </svg>
        </div>
        <div className="p-3">
          <p className="font-bold leading-snug">Saturn would float in a giant bathtub</p>
          <p className="mt-1 text-sm leading-snug text-pencil">
            It&apos;s the only planet less dense than water.
          </p>
        </div>
      </div>
      <div className="mt-3 flex gap-2 text-sm font-semibold">
        <span className="rounded-full border-2 border-ink px-4 py-2" aria-hidden="true">
          ‹
        </span>
        <span className="flex-1 rounded-full bg-ink py-2 text-center text-white">Next fact</span>
      </div>
    </div>
  );
}

/** A phone home screen with both widgets: the hero picture. */
export function PhoneWithWidgets() {
  return (
    <figure className="relative mx-auto w-full max-w-[22rem]">
      <div
        className="rounded-[3rem] border-[10px] border-ink bg-[linear-gradient(160deg,#dcebff,#fff4b8)] p-4 pb-8 shadow-sticker"
        role="img"
        aria-label="A phone home screen showing the Wizlet words widget with the Korean word 학교 (school), and the daily facts widget with a fact about Saturn."
      >
        <div aria-hidden="true">
          <div className="mx-auto mb-4 h-5 w-24 rounded-full bg-ink" />
          <WordsWidget />
          <div className="mt-4 grid grid-cols-4 gap-3 px-2">
            {["#123a6b", "#1e7a46", "#c62b2b", "#161616"].map((color) => (
              <span key={color} className="aspect-square rounded-2xl" style={{ background: color, opacity: 0.85 }} />
            ))}
          </div>
        </div>
      </div>
      <div aria-hidden="true">
        <FactsWidget className="absolute -bottom-10 -right-6 hidden w-64 rotate-3 sm:block" />
      </div>
    </figure>
  );
}
