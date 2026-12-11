import Link from "next/link";

export const metadata = {
  title: "Über uns | Gutschify – Clever sparen beginnt mit Vertrauen",
  description:
    "Online-Shopping sollte einfach, sicher und preiswert sein. Erfahren Sie mehr über Gutschify, unsere Mission, unseren Prüfprozess und unsere Vision.",
};

export default function AboutPage() {
  const werWirSindItems = [
    "Qualität statt Quantität",
    "Transparenz statt leere Versprechen",
    "Aktuelle Informationen statt veralteter Angebote",
  ];

  const warumGutschifyItems = [
    "Zeit sparen",
    "Geld sparen",
    "Aktuelle Angebote schneller finden",
    "Verschiedene Shops an einem Ort vergleichen",
    "Bequemer online einkaufen",
  ];

  const prozessSchritte = [
    {
      step: "1. Recherche",
      text: "Wir beobachten zahlreiche Online-Shops und Rabattaktionen.",
    },
    {
      step: "2. Prüfung",
      text: "Jede Aktion wird vor der Veröffentlichung sorgfältig kontrolliert.",
    },
    {
      step: "3. Veröffentlichung",
      text: "Nur relevante Gutscheine und attraktive Angebote werden aufgenommen.",
    },
    {
      step: "4. Aktualisierung",
      text: "Unser Team überprüft Inhalte regelmäßig und entfernt abgelaufene Aktionen.",
    },
  ];

  const wasSieFindenItems = [
    "Gutscheincodes",
    "Rabattaktionen",
    "Saisonale Sales",
    "Exklusive Angebote",
    "Beliebte Online-Shops",
    "Neue Sparmöglichkeiten",
  ];

  const qualitaetsStandardsItems = [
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

  return (
    <div className="bg-[#f4f6f9] text-[#0b1f38] pb-16">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#102b4d] to-[#0b1f38] text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-[#ff6b00] text-white px-3 py-1 rounded-full mb-4">
            Über Gutschify
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Clever sparen beginnt mit Vertrauen.
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed max-w-3xl">
            Online-Shopping sollte einfach, sicher und preiswert sein. Genau
            deshalb gibt es Gutschify. Wir helfen Ihnen dabei, aktuelle
            Gutscheincodes, attraktive Rabattaktionen und lohnende Angebote
            schnell an einem Ort zu finden, damit Sie weniger Zeit mit der Suche
            verbringen und mehr Geld sparen können.
          </p>
        </div>
      </section>

      {/* Main Content Sections */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 space-y-6">
        {/* Wer wir sind */}
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0b1f38]">
            Wer wir sind
          </h2>
          <p className="text-slate-700 font-semibold">
            Gutschify ist mehr als nur eine Gutscheinplattform.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Wir möchten Menschen dabei unterstützen, informierte Kaufentscheidungen
            zu treffen und beim Online-Shopping echte Sparmöglichkeiten zu
            entdecken. Unser Team recherchiert regelmäßig neue Angebote,
            überprüft verfügbare Gutscheincodes und hält unsere Inhalte so
            aktuell wie möglich.
          </p>
          <p className="font-bold text-[#0b1f38] pt-1">
            Unser Anspruch ist einfach:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700">
            {werWirSindItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        {/* Warum Gutschify? */}
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0b1f38]">
            Warum Gutschify?
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Jeden Tag erscheinen tausende Rabattaktionen im Internet.Doch nicht
            jeder Gutschein funktioniert und nicht jedes Angebot hält, was es
            verspricht.
          </p>
          <h3 className="text-lg font-extrabold text-[#0b1f38] pt-1">
            Genau hier setzt Gutschify an.
          </h3>
          <p className="text-slate-600 leading-relaxed">
            Wir möchten Ihnen die Suche erleichtern, indem wir relevante Angebote
            übersichtlich zusammenstellen und regelmäßig pflegen.
          </p>
          <p className="font-bold text-[#0b1f38] pt-1">So können Sie:</p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700">
            {warumGutschifyItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        {/* So funktioniert Gutschify */}
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0b1f38]">
            So funktioniert Gutschify
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Unser Prozess ist einfach und transparent.
          </p>
          <div className="space-y-4">
            {prozessSchritte.map((item) => (
              <div
                key={item.step}
                className="border-l-4 border-[#ff6b00] pl-4 py-0.5"
              >
                <h3 className="text-base sm:text-lg font-extrabold text-[#0b1f38]">
                  {item.step}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base mt-0.5">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </article>

        {/* Unsere Mission */}
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0b1f38]">
            Unsere Mission
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Unsere Mission besteht darin, Online-Shopping für alle einfacher und
            günstiger zu machen. Wir möchten Besuchern eine Plattform bieten, auf
            der sie schnell vertrauenswürdige Gutscheine und attraktive
            Angebote finden können, ohne lange suchen zu müssen. Dabei stehen
            Qualität, Benutzerfreundlichkeit und Transparenz immer im
            Mittelpunkt.
          </p>
        </article>

        {/* Was Sie auf Gutschify finden */}
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0b1f38]">
            Was Sie auf Gutschify finden
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Bei uns entdecken Sie unter anderem:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700">
            {wasSieFindenItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        {/* Unsere Qualitätsstandards */}
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0b1f38]">
            Unsere Qualitätsstandards
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Jedes veröffentlichte Angebot durchläuft unseren internen Prüfprozess.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Dabei achten wir unter anderem auf:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700">
            {qualitaetsStandardsItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-slate-600 leading-relaxed pt-1">
            Da Händler ihre Aktionen jederzeit ändern können, empfehlen wir
            zusätzlich, die Angebotsbedingungen im jeweiligen Shop zu beachten.
          </p>
        </article>

        {/* Warum Sie uns vertrauen können */}
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0b1f38]">
            Warum Sie uns vertrauen können
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Vertrauen entsteht durch Offenheit.
          </p>
          <p className="font-bold text-[#0b1f38]">
            Deshalb legen wir großen Wert auf:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700">
            {vertrauenItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-slate-600 leading-relaxed pt-1">
            Unser Ziel ist es, Ihnen eine Plattform zu bieten, auf die Sie sich
            bei der Suche nach Gutscheinen verlassen können.
          </p>
        </article>

        {/* Unsere Vision */}
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0b1f38]">
            Unsere Vision
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Wir möchten Gutschify zu einer der vertrauenswürdigsten Gutschein-
            und Deal-Plattformen im deutschsprachigen Raum entwickeln.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Unser langfristiges Ziel ist es, Millionen von Online-Shoppern dabei
            zu unterstützen, bessere Kaufentscheidungen zu treffen und bei jedem
            Einkauf clever zu sparen.
          </p>

          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              href="/gutscheine"
              className="bg-[#ff6b00] hover:bg-[#e66000] text-white font-bold text-sm px-5 py-3 rounded-xl transition"
            >
              Aktuelle Gutscheine entdecken
            </Link>
            <Link
              href="/gutscheine/geschaeft"
              className="bg-[#0b1f38] hover:bg-slate-800 text-white font-bold text-sm px-5 py-3 rounded-xl transition"
            >
              Alle Shops ansehen
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}