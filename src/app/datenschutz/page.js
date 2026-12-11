import Link from "next/link";

export const metadata = {
  title: "Cookie-Richtlinie | Gutschify.de",
  description:
    "Erfahren Sie, welche Cookies auf gutschify.de verwendet werden und wie Sie Ihre Cookie-Einstellungen verwalten können.",
};

const cookieCategories = [
  {
    title: "Notwendige Cookies",
    badge: "Immer aktiv",
    description:
      "Diese Cookies sind für den technischen Betrieb von gutschify.de erforderlich. Ohne sie können wesentliche Funktionen der Website nicht bereitgestellt werden. Eine Zustimmung ist für diese Cookies gesetzlich nicht erforderlich.",
  },
  {
    title: "Präferenz-Cookies",
    badge: "Optional",
    description:
      "Präferenz-Cookies speichern Ihre persönlichen Einstellungen, beispielsweise die von Ihnen gewählte Sprache oder andere Anzeigeoptionen. Dadurch wird Ihr nächster Besuch komfortabler gestaltet.",
  },
  {
    title: "Statistik-Cookies",
    badge: "Mit Einwilligung",
    description:
      "Statistik-Cookies helfen uns zu verstehen, wie Besucher unsere Website nutzen. Die gewonnenen Informationen werden ausschließlich zur Verbesserung unserer Inhalte und der technischen Leistung verwendet. Diese Cookies werden nur mit Ihrer vorherigen Einwilligung aktiviert.",
  },
  {
    title: "Marketing- und Affiliate-Cookies",
    badge: "Mit Einwilligung",
    description:
      "Als Gutschein- und Angebotsplattform arbeitet gutschify.de mit ausgewählten Partnerunternehmen und Affiliate-Netzwerken zusammen. Wenn Sie auf einen Gutschein oder ein Angebot klicken und zur Website eines Partners weitergeleitet werden, kann dieser Partner ein Cookie setzen, um die erfolgreiche Vermittlung technisch zuzuordnen. Diese Cookies dienen ausschließlich der Zuordnung einer Empfehlung und haben keinen Einfluss auf den Preis, den Sie beim jeweiligen Händler bezahlen. Affiliate-Cookies werden nur verwendet, wenn Sie der entsprechenden Kategorie zugestimmt haben.",
  },
];

export default function CookieRichtliniePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <section className="bg-[#0F1E36] text-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
          <span className="inline-block rounded-full bg-[#F97316]/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F97316]">
            Cookies & Datenschutz
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Cookie-Richtlinie
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Willkommen bei gutschify.de. Diese Cookie-Richtlinie informiert Sie
            darüber, welche Cookies und vergleichbaren Technologien auf unserer
            Website verwendet werden, warum sie eingesetzt werden und wie Sie
            Ihre Cookie-Einstellungen verwalten können.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">Was sind Cookies?</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Cookies sind kleine Textdateien, die beim Besuch einer Website auf
              Ihrem Gerät gespeichert werden. Sie ermöglichen grundlegende
              Funktionen, verbessern die Benutzerfreundlichkeit und helfen
              dabei, technische Abläufe zuverlässig bereitzustellen. Einige
              Cookies werden nach dem Schließen Ihres Browsers automatisch
              gelöscht, während andere für einen bestimmten Zeitraum gespeichert
              bleiben.
            </p>
          </div>

          <hr className="border-slate-100" />

          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">Warum verwenden wir Cookies?</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Wir verwenden Cookies ausschließlich für legitime Zwecke, darunter:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 sm:text-base">
              <li>die sichere und fehlerfreie Bereitstellung unserer Website,</li>
              <li>die Speicherung Ihrer Cookie-Einstellungen,</li>
              <li>die Verbesserung der Leistung und Benutzerfreundlichkeit,</li>
              <li>die Analyse der Nutzung unserer Website,</li>
              <li>
                die technische Nachverfolgung von Affiliate-Weiterleitungen,
                sofern Sie Ihre Einwilligung erteilt haben.
              </li>
            </ul>
          </div>

          <hr className="border-slate-100" />

          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">Kategorien von Cookies</h2>
            <div className="mt-4 grid grid-cols-1 gap-4">
              {cookieCategories.map((cat) => (
                <div
                  key={cat.title}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0F1E36] sm:text-lg">
                      {cat.title}
                    </h3>
                    <span className="rounded-full bg-[#F97316]/15 px-3 py-0.5 text-xs font-semibold text-[#F97316]">
                      {cat.badge}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <hr className="border-slate-100" />

          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">Drittanbieter</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Je nach den von Ihnen gewählten Cookie-Einstellungen können auf
              unserer Website Dienste externer Anbieter eingesetzt werden.
              Hierzu können unter anderem Analyseplattformen, Werbedienstleister
              oder Affiliate-Netzwerke gehören. Für die Datenverarbeitung durch
              diese Drittanbieter gelten deren jeweilige Datenschutzbestimmungen.
            </p>
          </div>

          <hr className="border-slate-100" />

          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">
              Verwaltung Ihrer Cookie-Einstellungen
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Sie können Ihre Einwilligung jederzeit ändern oder widerrufen.
              Darüber hinaus können Sie Cookies jederzeit über die Einstellungen
              Ihres Browsers löschen oder blockieren. Bitte beachten Sie, dass
              dadurch einzelne Funktionen unserer Website möglicherweise nicht
              mehr vollständig verfügbar sind.
            </p>
          </div>

          <hr className="border-slate-100" />

          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">Speicherdauer</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Die Speicherdauer von Cookies richtet sich nach ihrem jeweiligen
              Zweck. Session-Cookies werden nach dem Schließen des Browsers
              gelöscht. Persistente Cookies verbleiben für einen festgelegten
              Zeitraum auf Ihrem Endgerät oder bis Sie diese selbst entfernen.
            </p>
          </div>

          <hr className="border-slate-100" />

          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">
              Änderungen dieser Cookie-Richtlinie
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Wir können diese Cookie-Richtlinie aktualisieren, wenn sich
              gesetzliche Anforderungen, technische Prozesse oder die
              Funktionsweise unserer Website ändern. Die jeweils aktuelle
              Version wird auf dieser Seite veröffentlicht.
            </p>
          </div>

          <hr className="border-slate-100" />

          <div className="rounded-xl bg-slate-50 p-5">
            <h2 className="text-xl font-bold text-[#0F1E36]">Kontakt</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Bei Fragen zur Verwendung von Cookies oder zu dieser
              Cookie-Richtlinie können Sie uns jederzeit über die im{" "}
              <Link href="/impressum" className="font-semibold text-[#F97316] underline">
                Impressum
              </Link>{" "}
              oder auf unserer Kontaktseite angegebenen Kontaktdaten erreichen.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}