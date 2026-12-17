import { JsonLd } from "@/components/json-ld";
import { PlayButton } from "@/components/play-button";
import { FactsWidget, PhoneWithWidgets, WordsWidget } from "@/components/widget-mockups";
import { faq } from "@/lib/faq";
import { factTopics, languages, playStoreUrl, site } from "@/lib/site";

const steps = [
  {
    title: "Pick a language and your level",
    text: "Eight languages, three levels. Not sure where you stand? Take the one-minute level check.",
  },
  {
    title: "Add the widget to your home screen",
    text: "Today's words sit right where you look dozens of times a day. No app to open.",
  },
  {
    title: "Learn a little, every unlock",
    text: "Tap “Got it” when a word sticks. Wizlet brings it back for review just before you'd forget it.",
  },
];

const features = [
  {
    title: "Spaced repetition that works",
    text: "Learned words come back after 1, 3, 7, 14 and 30 days. Get one wrong and it returns tomorrow.",
  },
  {
    title: "Hear every word",
    text: "Tap the speaker to hear a word or example sentence in a native voice. Works offline.",
  },
  {
    title: "Quick daily quiz",
    text: "Once today's words are done, a short quiz checks what stuck, with one more try for each slip.",
  },
  {
    title: "You level up automatically",
    text: "When you've mastered enough of your level, Wizlet moves you up. A progress bar shows how close you are.",
  },
  {
    title: "Real examples",
    text: "Every word comes with a sentence, its translation, how to say it and a memory tip.",
  },
  {
    title: "At your time of day",
    text: "Choose when your new words and facts arrive, and get one gentle heads-up when they're ready.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  id: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-pencil">
        {eyebrow}
      </p>
      <h2 id={id} className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg text-pencil">{intro}</p>}
    </div>
  );
}

export default function Home() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: site.name,
    description: site.description,
    operatingSystem: "Android",
    applicationCategory: "EducationalApplication",
    url: site.url,
    downloadUrl: playStoreUrl,
    installUrl: playStoreUrl,
    image: `${site.url}/icon-192.png`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    inLanguage: "en",
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd} />

      {/* Hero */}
      <section aria-labelledby="hero-title" className="overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-14 md:grid-cols-[1.1fr_1fr] md:pt-20">
          <div>
            <p className="inline-block rounded-full border-2 border-ink bg-white px-4 py-1 text-sm font-semibold">
              Vocabulary + daily facts, on your home screen
            </p>
            <h1
              id="hero-title"
              className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl"
            >
              Learn a language{" "}
              <span className="relative whitespace-nowrap">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-[-0.15em] bottom-[0.08em] top-[0.45em] -rotate-1 rounded-md bg-marker"
                />
                <span className="relative">every time</span>
              </span>{" "}
              you unlock your phone.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-pencil sm:text-xl">
              Wizlet puts a few new words a day on your home screen, brings them back
              just before you forget, and adds a daily dose of fascinating facts.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PlayButton />
              <a href="#how-it-works" className="font-semibold underline decoration-2 underline-offset-4">
                See how it works
              </a>
            </div>
            <p className="mt-6 text-sm text-pencil">
              Free to start · No account needed · Works offline
            </p>
          </div>
          <PhoneWithWidgets />
        </div>
      </section>

      {/* Widgets */}
      <section aria-labelledby="widgets-title" id="widgets" className="border-y-2 border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            id="widgets-title"
            eyebrow="Two home-screen widgets"
            title="Your phone, quietly teaching you"
            intro="Most apps wait for you to open them. Wizlet comes to you: the moment you pick up your phone, today's word or fact is already there."
          />
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <article className="rounded-3xl bg-card p-6 sm:p-8">
              <h3 className="text-2xl font-extrabold tracking-tight">Words widget</h3>
              <p className="mt-2 text-pencil">
                Today&apos;s word with its meaning, reading and an example. “Got it” marks it learned,
                right from your home screen.
              </p>
              <div className="mt-6" aria-hidden="true">
                <WordsWidget className="mx-auto max-w-sm" />
              </div>
            </article>
            <article className="rounded-3xl bg-card p-6 sm:p-8">
              <h3 className="text-2xl font-extrabold tracking-tight">Daily facts widget</h3>
              <p className="mt-2 text-pencil">
                A new set of facts every day on the topics you love, each with a photo. Tap one to read
                more in the app.
              </p>
              <div className="mt-6" aria-hidden="true">
                <FactsWidget className="mx-auto max-w-sm" />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-title" id="how-it-works">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading id="how-title" eyebrow="How it works" title="Three steps. Then just live your day." />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-3xl border-2 border-ink bg-white p-6 shadow-sticker">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-marker text-lg font-extrabold">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-extrabold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-pencil">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features-title" id="features" className="border-y-2 border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            id="features-title"
            eyebrow="Built for remembering"
            title="Small daily steps that actually stick"
          />
          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <li key={f.title}>
                <h3 className="text-lg font-bold">
                  <span className="mr-2 inline-block h-3 w-3 rounded-full bg-marker ring-2 ring-ink" aria-hidden="true" />
                  {f.title}
                </h3>
                <p className="mt-2 text-pencil">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Languages and topics */}
      <section aria-labelledby="languages-title" id="languages">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 lg:grid-cols-2">
          <div>
            <SectionHeading
              id="languages-title"
              eyebrow="Languages"
              title="Eight languages, three levels"
              intro="Beginner, intermediate or advanced, with real words picked for your level."
            />
            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {languages.map((l) => (
                <li key={l.code} className="rounded-2xl border-2 border-ink bg-white px-3 py-3 text-center">
                  <span className="block text-xl font-extrabold" lang={l.code}>
                    {l.native}
                  </span>
                  <span className="text-sm text-pencil">{l.name}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading
              id="topics-title"
              eyebrow="Daily facts"
              title="Facts on what you love"
              intro="Choose up to five topics and get 10 to 20 new facts every day."
            />
            <ul className="mt-8 flex flex-wrap gap-2" aria-labelledby="topics-title">
              {factTopics.map((t) => (
                <li key={t} className="rounded-full border-2 border-line bg-white px-4 py-1.5 font-medium">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" id="faq" className="border-y-2 border-line bg-white">
        <div className="mx-auto max-w-3xl px-5 py-20">
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions, answered" />
          <div className="mt-10 divide-y-2 divide-line border-y-2 border-line">
            {faq.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold">
                  <h3>{item.q}</h3>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink text-xl transition-transform group-open:rotate-45 group-open:bg-marker"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-pencil">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <section aria-labelledby="cta-title">
        <div className="mx-auto max-w-6xl px-5 py-24 text-center">
          <h2 id="cta-title" className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Start with today&apos;s words.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-pencil">
            Pick a language, add the widget, and let your home screen do the rest.
          </p>
          <div className="mt-8 flex justify-center">
            <PlayButton />
          </div>
        </div>
      </section>
    </>
  );
}
