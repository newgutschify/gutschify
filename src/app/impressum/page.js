import Link from "next/link";

export const metadata = {
  title: "Über uns | Gutschify – Clever sparen beginnt mit Vertrauen",
  description:
    "Online-Shopping sollte einfach, sicher und preiswert sein. Erfahren Sie mehr über Gutschify, unsere Mission und Qualitätsstandards.",
};

const anspruchItems = [
  "Qualität statt Quantität",
  "Transparenz statt leere Versprechen",
  "Aktuelle Informationen statt veralteter Angebote",
];

const vorteileItems = [
  "Zeit sparen",
  "Geld sparen",
  "Aktuelle Angebote schneller finden",
  "Verschiedene Shops an einem Ort vergleichen",
  "Bequemer online einkaufen",
];

const prozessSteps = [
  {
    step: "01",
    title: "Recherche",
    description: "Wir beobachten zahlreiche Online-Shops und Rabattaktionen.",
  },
  {
    step: "02",
    title: "Prüfung",
    description: "Jede Aktion wird vor der Veröffentlichung sorgfältig kontrolliert.",
  },
  {
    step: "03",
    title: "Veröffentlichung",
    description: "Nur relevante Gutscheine und attraktive Angebote werden aufgenommen.",
  },
  {
    step: "04",
    title: "Aktualisierung",
    description: "Unser Team überprüft Inhalte regelmäßig und entfernt abgelaufene Aktionen.",
  },
];

const angeboteItems = [
  "Gutscheincodes",
  "Rabattaktionen",
  "Saisonale Sales",
  "Exklusive Angebote",
  "Beliebte Online-Shops",
  "Neue Sparmöglichkeiten",
];

const qualitaetItems = [
  "Aktualität",
  "Verständliche Informationen",
  "Klare Bedingungen",
  "Relevanz für unsere Besucher",
  "Übersichtliche Darstellung",
];

const vertrauenItems = [
  "Transparente Informationen",
  "Regelmäßige Aktualisierung",
  "Benutzerfreundlichkeit",
  "Sorgfältige Recherche",
  "Klare Kommunikation",
];

function CheckIcon() {
  return (
    <svg
      className="mt-0.5 h-5 w-5 shrink-0 text-[#F97316]"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero */}
      <section className="bg-[#0F1E36] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-18 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#F97316]/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F97316]">
              Über Gutschify
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Clever sparen beginnt mit Vertrauen.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Online-Shopping sollte einfach, sicher und preiswert sein. Genau
              deshalb gibt es Gutschify. Wir helfen Ihnen dabei, aktuelle
              Gutscheincodes, attraktive Rabattaktionen und lohnende Angebote
              schnell an einem Ort zu finden, damit Sie weniger Zeit mit der
              Suche verbringen und mehr Geld sparen können.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/vouchers"
                className="rounded-lg bg-[#F97316] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
              >
                Gutscheine entdecken
              </Link>
              <Link
                href="/shops"
                className="rounded-lg border border-slate-600 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Alle Shops ansehen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Wer wir sind & Warum Gutschify */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-[#0F1E36]">Wer wir sind</h2>
            <p className="mt-2 font-semibold text-[#F97316]">
              Gutschify ist mehr als nur eine Gutscheinplattform.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Wir möchten Menschen dabei unterstützen, informierte
              Kaufentscheidungen zu treffen und beim Online-Shopping echte
              Sparmöglichkeiten zu entdecken. Unser Team recherchiert regelmäßig
              neue Angebote, überprüft verfügbare Gutscheincodes und hält unsere
              Inhalte so aktuell wie möglich.
            </p>
            <div className="mt-6 rounded-xl bg-slate-50 p-5">
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#0F1E36]">
                Unser Anspruch ist einfach:
              </h3>
              <ul className="mt-3 space-y-2.5">
                {anspruchItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-slate-700 sm:text-base">
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-[#0F1E36]">Warum Gutschify?</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Jeden Tag erscheinen tausende Rabattaktionen im Internet. Doch nicht
              jeder Gutschein funktioniert und nicht jedes Angebot hält, was es
              verspricht.
            </p>
            <p className="mt-3 text-sm font-semibold text-[#0F1E36] sm:text-base">
              Genau hier setzt Gutschify an.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Wir möchten Ihnen die Suche erleichtern, indem wir relevante
              Angebote übersichtlich zusammenstellen und regelmäßig pflegen.
            </p>
            <div className="mt-6 rounded-xl bg-orange-50/70 p-5">
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#0F1E36]">
                So können Sie:
              </h3>
              <ul className="mt-3 space-y-2.5">
                {vorteileItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-slate-700 sm:text-base">
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* So funktioniert Gutschify */}
      <section className="border-y border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-[#0F1E36] sm:text-3xl">
              So funktioniert Gutschify
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Unser Prozess ist einfach und transparent.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {prozessSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F97316] text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#0F1E36]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Was Sie finden */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="rounded-2xl bg-[#0F1E36] p-6 text-white shadow-sm sm:p-8 lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
              Unser Antrieb
            </span>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Unsere Mission</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Unsere Mission besteht darin, Online-Shopping für alle einfacher
              und günstiger zu machen. Wir möchten Besuchern eine Plattform
              bieten, auf der sie schnell vertrauenswürdige Gutscheine und
              attraktive Angebote finden können, ohne lange suchen zu müssen.
              Dabei stehen Qualität, Benutzerfreundlichkeit und Transparenz
              immer im Mittelpunkt.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <h2 className="text-2xl font-bold text-[#0F1E36]">
              Was Sie auf Gutschify finden
            </h2>
            <p className="mt-2 text-sm text-slate-600">Bei uns entdecken Sie unter anderem:</p>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {angeboteItems.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-700"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Qualitätsstandards & Vertrauen */}
      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div>
              <h2 className="text-2xl font-bold text-[#0F1E36]">
                Unsere Qualitätsstandards
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Jedes veröffentlichte Angebot durchläuft unseren internen
                Prüfprozess. Dabei achten wir unter anderem auf:
              </p>
              <ul className="mt-4 space-y-2.5">
                {qualitaetItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-slate-700 sm:text-base">
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 sm:text-sm">
              <strong>Hinweis:</strong> Da Händler ihre Aktionen jederzeit
              ändern können, empfehlen wir zusätzlich, die Angebotsbedingungen
              im jeweiligen Shop zu beachten.
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div>
              <h2 className="text-2xl font-bold text-[#0F1E36]">
                Warum Sie uns vertrauen können
              </h2>
              <p className="mt-2 font-semibold text-[#F97316]">
                Vertrauen entsteht durch Offenheit.
              </p>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Deshalb legen wir großen Wert auf:
              </p>
              <ul className="mt-4 space-y-2.5">
                {vertrauenItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-slate-700 sm:text-base">
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Unser Ziel ist es, Ihnen eine Plattform zu bieten, auf die Sie
              sich bei der Suche nach Gutscheinen verlassen können.
            </p>
          </div>
        </div>
      </section>

      {/* Unsere Vision */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#0F1E36] to-[#1B3358] px-6 py-10 text-center text-white shadow-lg sm:px-12 sm:py-14">
          <span className="inline-block rounded-full bg-[#F97316]/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#F97316]">
            Unsere Vision
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-2xl font-bold leading-snug sm:text-3xl">
            Wir möchten Gutschify zu einer der vertrauenswürdigsten Gutschein-
            und Deal-Plattformen im deutschsprachigen Raum entwickeln.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Unser langfristiges Ziel ist es, Millionen von Online-Shoppern dabei
            zu unterstützen, bessere Kaufentscheidungen zu treffen und bei jedem
            Einkauf clever zu sparen.
          </p>
        </div>
      </section>
    </main>
  );
}