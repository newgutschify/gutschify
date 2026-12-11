export const metadata = {
  title: "Datenschutzerklärung | Gutschify.de",
  description: "Datenschutzerklärung von Gutschify.de gemäß DSGVO.",
};

export default function DatenschutzPage() {
  const erfassteDatenItems = [
    "IP-Adresse",
    "Browsertyp und Browserversion",
    "Betriebssystem",
    "Datum und Uhrzeit des Zugriffs",
    "Besuchte Seiten",
    "Referrer-URL",
    "Geräteinformationen",
    "Technische Protokolldaten",
  ];

  const cookieZweckeItems = [
    "die Funktionalität der Website sicherzustellen,",
    "Inhalte benutzerfreundlich bereitzustellen,",
    "die Leistung der Website zu analysieren,",
    "die Nutzererfahrung zu verbessern.",
  ];

  const analyticsZweckeItems = [
    "welche Seiten besucht werden,",
    "wie Besucher unsere Website nutzen,",
    "welche Inhalte verbessert werden können.",
  ];

  const dsgvoRechteItems = [
    "Auskunft über Ihre gespeicherten Daten zu erhalten,",
    "unrichtige Daten berichtigen zu lassen,",
    "die Löschung Ihrer Daten zu verlangen,",
    "die Verarbeitung einzuschränken,",
    "der Verarbeitung zu widersprechen,",
    "Ihre Daten in einem übertragbaren Format zu erhalten,",
    "eine erteilte Einwilligung jederzeit mit Wirkung für die Zukunft zu widerrufen.",
  ];

  return (
    <div className="bg-[#f4f6f9] text-[#0b1f38] pb-16">
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#102b4d] to-[#0b1f38] text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-[#ff6b00] text-white px-3 py-1 rounded-full mb-4">
            Datenschutzerklärung
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Datenschutzerklärung
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed max-w-3xl">
            Willkommen bei Gutschify.de. Der Schutz Ihrer personenbezogenen Daten
            ist uns wichtig. In dieser Datenschutzerklärung informieren wir Sie
            darüber, welche Daten wir erfassen, wie wir diese verwenden und
            welche Rechte Sie gemäß der Datenschutz-Grundverordnung (DSGVO)
            haben.
          </p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 space-y-6">
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            1. Verantwortliche Stelle
          </h2>
          <p className="text-slate-600 leading-relaxed">Website: Gutschify.de</p>
          <p className="text-slate-600 leading-relaxed">
            Betreiber: Privatperson
          </p>
          <p className="text-slate-600 leading-relaxed">
            E-Mail: hellogutschify@gmail.com
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            2. Allgemeine Informationen
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Gutschify.de ist eine unabhängige Gutschein- und Angebotsplattform
            für Deutschland. Unser Ziel ist es, aktuelle Gutscheincodes,
            Rabatte und Sonderangebote verschiedener Händler bereitzustellen. Wir
            verkaufen selbst keine Produkte oder Dienstleistungen und wickeln
            keine Bestellungen oder Zahlungen ab.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Beim Besuch unserer Website können bestimmte technische und
            personenbezogene Daten verarbeitet werden. Diese Verarbeitung erfolgt
            ausschließlich im Rahmen der geltenden Datenschutzgesetze.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            3. Welche Daten wir erfassen
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Je nach Nutzung unserer Website können folgende Daten verarbeitet
            werden:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
            {erfassteDatenItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-slate-600 leading-relaxed pt-1">
            Diese Informationen dienen der Sicherheit, Stabilität und Verbesserung
            unserer Website.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            4. Kontaktaufnahme
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Wenn Sie uns per E-Mail kontaktieren, speichern wir die von Ihnen
            freiwillig übermittelten Informationen (z. B. Ihren Namen, Ihre
            E-Mail-Adresse und Ihre Nachricht), um Ihre Anfrage zu bearbeiten.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Die Daten werden nicht an Dritte weitergegeben, sofern keine
            gesetzliche Verpflichtung besteht.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            5. Cookies
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Unsere Website verwendet Cookies und vergleichbare Technologien.
          </p>
          <p className="text-slate-600 leading-relaxed">Cookies helfen dabei,</p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
            {cookieZweckeItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-slate-600 leading-relaxed pt-1">
            Sie können Cookies jederzeit über die Einstellungen Ihres Browsers
            löschen oder deaktivieren. Bitte beachten Sie, dass dadurch einzelne
            Funktionen der Website eingeschränkt sein können.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            6. Webanalyse
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Zur Analyse der Nutzung unserer Website verwenden wir Google Analytics
            4 (GA4).
          </p>
          <p className="text-slate-600 leading-relaxed">
            Google Analytics hilft uns zu verstehen,
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
            {analyticsZweckeItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-slate-600 leading-relaxed pt-1">
            Die Verarbeitung erfolgt ausschließlich im Einklang mit den
            geltenden Datenschutzbestimmungen und – sofern erforderlich – auf
            Grundlage Ihrer Einwilligung.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Weitere Informationen finden Sie in den Datenschutzbestimmungen von
            Google.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            7. Affiliate-Links
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Einige Links auf Gutschify.de sind Affiliate-Links.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Wenn Sie über einen solchen Link einen Shop besuchen oder einen
            Einkauf tätigen, können wir eine Provision vom jeweiligen Partner
            erhalten. Für Sie entstehen dadurch keine zusätzlichen Kosten.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Affiliate-Partnerschaften haben keinen Einfluss auf unsere
            redaktionelle Unabhängigkeit. Unser Ziel ist es, ausschließlich
            relevante, vertrauenswürdige und möglichst aktuelle Gutscheine sowie
            Angebote bereitzustellen.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            8. Gutscheine und Angebote
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Wir bemühen uns, alle Gutscheine, Rabattcodes und Angebote sorgfältig
            zu prüfen und regelmäßig zu aktualisieren.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Da Aktionen von den jeweiligen Händlern jederzeit geändert oder
            beendet werden können, können wir jedoch keine Garantie für die
            Verfügbarkeit, Gültigkeit oder Fehlerfreiheit einzelner Angebote
            übernehmen.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Maßgeblich sind stets die Bedingungen des jeweiligen Händlers.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            9. Datensicherheit
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Wir treffen angemessene technische und organisatorische Maßnahmen, um
            Ihre Daten vor Verlust, Missbrauch, unbefugtem Zugriff oder
            unrechtmäßiger Verarbeitung zu schützen.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Obwohl wir moderne Sicherheitsmaßnahmen einsetzen, kann keine
            Datenübertragung im Internet eine vollständige Sicherheit garantieren.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            10. Ihre Rechte nach der DSGVO
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Sie haben das Recht,
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
            {dsgvoRechteItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-slate-600 leading-relaxed pt-1">
            Zur Ausübung Ihrer Rechte kontaktieren Sie uns bitte unter:
          </p>
          <p className="text-slate-700 font-semibold">
            E-Mail: hellogutschify@gmail.com
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            11. Externe Websites
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Unsere Website enthält Links zu externen Online-Shops und anderen
            Websites.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Für deren Inhalte, Datenschutzpraktiken oder Sicherheitsmaßnahmen
            übernehmen wir keine Verantwortung. Bitte informieren Sie sich auf den
            jeweiligen Websites über deren Datenschutzbestimmungen.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            12. Änderungen dieser Datenschutzerklärung
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Wir behalten uns vor, diese Datenschutzerklärung anzupassen, wenn
            gesetzliche Anforderungen geändert werden oder sich unsere Website
            weiterentwickelt.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Die jeweils aktuelle Version ist jederzeit auf dieser Seite
            verfügbar.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            13. Kontakt
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Bei Fragen zum Datenschutz oder zur Verarbeitung personenbezogener
            Daten können Sie uns jederzeit kontaktieren.
          </p>
          <p className="text-slate-700 font-semibold">
            E-Mail: hellogutschify@gmail.com
          </p>
          <p className="text-slate-600 leading-relaxed pt-1">
            Vielen Dank für Ihr Vertrauen in Gutschify.de.
          </p>
        </article>
      </main>
    </div>
  );
}