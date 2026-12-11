export const metadata = {
  title: "Cookie-Richtlinie | gutschify.de",
  description: "Cookie-Richtlinie von gutschify.de.",
};

export default function CookieRichtliniePage() {
  const cookieZweckeItems = [
    "die sichere und fehlerfreie Bereitstellung unserer Website,",
    "die Speicherung Ihrer Cookie-Einstellungen,",
    "die Verbesserung der Leistung und Benutzerfreundlichkeit,",
    "die Analyse der Nutzung unserer Website,",
    "die technische Nachverfolgung von Affiliate-Weiterleitungen, sofern Sie Ihre Einwilligung erteilt haben.",
  ];

  return (
    <div className="bg-[#f4f6f9] text-[#0b1f38] pb-16">
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#102b4d] to-[#0b1f38] text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-[#ff6b00] text-white px-3 py-1 rounded-full mb-4">
            Cookie-Richtlinie
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Datenschutzerklärung
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed max-w-3xl">
            Willkommen bei gutschify.de.
          </p>
          <p className="mt-3 text-slate-200 text-sm sm:text-base leading-relaxed max-w-3xl">
            Diese Cookie-Richtlinie informiert Sie darüber, welche Cookies und
            vergleichbaren Technologien auf unserer Website verwendet werden,
            warum sie eingesetzt werden und wie Sie Ihre Cookie-Einstellungen
            verwalten können.
          </p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 space-y-6">
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Was sind Cookies?
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Cookies sind kleine Textdateien, die beim Besuch einer Website auf
            Ihrem Gerät gespeichert werden. Sie ermöglichen grundlegende
            Funktionen, verbessern die Benutzerfreundlichkeit und helfen dabei,
            technische Abläufe zuverlässig bereitzustellen.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Einige Cookies werden nach dem Schließen Ihres Browsers automatisch
            gelöscht, während andere für einen bestimmten Zeitraum gespeichert
            bleiben.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Warum verwenden wir Cookies?
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Wir verwenden Cookies ausschließlich für legitime Zwecke, darunter:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
            {cookieZweckeItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Kategorien von Cookies
          </h2>

          <div className="space-y-2">
            <h3 className="text-base sm:text-lg font-extrabold text-[#0b1f38]">
              Notwendige Cookies
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Diese Cookies sind für den technischen Betrieb von gutschify.de
              erforderlich. Ohne sie können wesentliche Funktionen der Website
              nicht bereitgestellt werden. Eine Zustimmung ist für diese Cookies
              gesetzlich nicht erforderlich.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base sm:text-lg font-extrabold text-[#0b1f38]">
              Präferenz-Cookies
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Präferenz-Cookies speichern Ihre persönlichen Einstellungen,
              beispielsweise die von Ihnen gewählte Sprache oder andere
              Anzeigeoptionen. Dadurch wird Ihr nächster Besuch komfortabler
              gestaltet.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base sm:text-lg font-extrabold text-[#0b1f38]">
              Statistik-Cookies
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Statistik-Cookies helfen uns zu verstehen, wie Besucher unsere
              Website nutzen. Die gewonnenen Informationen werden ausschließlich
              zur Verbesserung unserer Inhalte und der technischen Leistung
              verwendet.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Diese Cookies werden nur mit Ihrer vorherigen Einwilligung
              aktiviert.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base sm:text-lg font-extrabold text-[#0b1f38]">
              Marketing- und Affiliate-Cookies
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Als Gutschein- und Angebotsplattform arbeitet gutschify.de mit
              ausgewählten Partnerunternehmen und Affiliate-Netzwerken zusammen.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Wenn Sie auf einen Gutschein oder ein Angebot klicken und zur
              Website eines Partners weitergeleitet werden, kann dieser Partner
              ein Cookie setzen, um die erfolgreiche Vermittlung technisch
              zuzuordnen.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Diese Cookies dienen ausschließlich der Zuordnung einer Empfehlung
              und haben keinen Einfluss auf den Preis, den Sie beim jeweiligen
              Händler bezahlen.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Affiliate-Cookies werden nur verwendet, wenn Sie der
              entsprechenden Kategorie zugestimmt haben.
            </p>
          </div>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Drittanbieter
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Je nach den von Ihnen gewählten Cookie-Einstellungen können auf
            unserer Website Dienste externer Anbieter eingesetzt werden.
            Hierzu können unter anderem Analyseplattformen, Werbedienstleister
            oder Affiliate-Netzwerke gehören.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Für die Datenverarbeitung durch diese Drittanbieter gelten deren
            jeweilige Datenschutzbestimmungen.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Verwaltung Ihrer Cookie-Einstellungen
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Sie können jederzeit Ihre Einwilligung jederzeit ändern oder
            widerrufen.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Darüber hinaus können Sie Cookies jederzeit über die Einstellungen
            Ihres Browsers löschen oder blockieren. Bitte beachten Sie, dass
            dadurch einzelne Funktionen unserer Website möglicherweise nicht mehr
            vollständig verfügbar sind.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Speicherdauer
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Die Speicherdauer von Cookies richtet sich nach ihrem jeweiligen
            Zweck. Session-Cookies werden nach dem Schließen des Browsers
            gelöscht. Persistente Cookies verbleiben für einen festgelegten
            Zeitraum auf Ihrem Endgerät oder bis Sie diese selbst entfernen.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Änderungen dieser Cookie-Richtlinie
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Wir können diese Cookie-Richtlinie aktualisieren, wenn sich
            gesetzliche Anforderungen, technische Prozesse oder die Funktionsweise
            unserer Website ändern. Die jeweils aktuelle Version wird auf dieser
            Seite veröffentlicht.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Kontakt
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Bei Fragen zur Verwendung von Cookies oder zu dieser
            Cookie-Richtlinie können Sie uns jederzeit über die im Impressum
            oder auf unserer Kontaktseite angegebenen Kontaktdaten erreichen.
          </p>
        </article>
      </main>
    </div>
  );
}