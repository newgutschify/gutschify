export const metadata = {
  title: "AGB | Gutschify.de",
  description: "Allgemeine Geschäftsbedingungen von Gutschify.de.",
};

export default function AgbPage() {
  const gutscheinGarantieItems = [
    "jeder Gutscheincode funktioniert,",
    "jedes Angebot jederzeit verfügbar ist,",
    "Preisangaben dauerhaft gültig bleiben,",
    "Aktionen nicht vorzeitig beendet werden.",
  ];

  const haftungItems = [
    "die Vollständigkeit der Informationen,",
    "die Richtigkeit der Inhalte,",
    "die Aktualität der Angebote,",
    "die Verfügbarkeit einzelner Gutscheine,",
    "Preisänderungen oder Produktinformationen der Händler.",
  ];

  const verboteneNutzungItems = [
    "automatisierte Systeme zur Datensammlung einzusetzen,",
    "Inhalte ohne Erlaubnis zu kopieren,",
    "Sicherheitsmaßnahmen zu umgehen,",
    "die Website oder ihre Funktionen zu beeinträchtigen.",
  ];

  return (
    <div className="bg-[#f4f6f9] text-[#0b1f38] pb-16">
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#102b4d] to-[#0b1f38] text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-[#ff6b00] text-white px-3 py-1 rounded-full mb-4">
            AGB
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Allgemeine Geschäftsbedingungen
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed max-w-3xl">
            Willkommen bei Gutschify.de. Mit der Nutzung unserer Website erklären
            Sie sich mit den folgenden Allgemeinen Geschäftsbedingungen
            einverstanden. Bitte lesen Sie diese sorgfältig durch.
          </p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 space-y-6">
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            1. Geltungsbereich
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Diese Allgemeinen Geschäftsbedingungen gelten für die Nutzung der
            Website Gutschify.de sowie aller darauf veröffentlichten Inhalte,
            Gutscheine, Rabattcodes, Angebote und Informationen.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Mit dem Besuch oder der Nutzung unserer Website akzeptieren Sie diese
            Bedingungen.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            2. Über Gutschify.de
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Gutschify.de ist eine unabhängige Plattform für Gutscheine,
            Rabattcodes und Angebote aus Deutschland.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Wir verkaufen keine Produkte oder Dienstleistungen und sind kein
            Online-Shop. Unsere Website dient ausschließlich der Bereitstellung
            von Informationen über aktuelle Angebote verschiedener Händler.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Alle Käufe, Bestellungen und Vertragsabschlüsse erfolgen
            ausschließlich zwischen dem Nutzer und dem jeweiligen Händler.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            3. Gutscheine und Angebote
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Unser Ziel ist es, möglichst aktuelle und funktionierende Gutscheine
            bereitzustellen.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Trotz regelmäßiger Aktualisierung können wir jedoch nicht
            garantieren, dass:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
            {gutscheinGarantieItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-slate-600 leading-relaxed pt-1">
            Die endgültigen Bedingungen werden ausschließlich vom jeweiligen
            Händler festgelegt.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Affiliate-Partnerschaften
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Ein Teil unserer Links sind sogenannte Affiliate-Links.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Wenn Sie über einen solchen Link einen Shop besuchen oder einen
            Einkauf tätigen, können wir eine Provision vom jeweiligen Partner
            erhalten.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Für Sie entstehen dadurch keine zusätzlichen Kosten.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Unsere redaktionellen Entscheidungen werden nicht durch
            Affiliate-Partnerschaften beeinflusst. Wir bemühen uns, ausschließlich
            relevante und vertrauenswürdige Angebote zu veröffentlichen.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Externe Websites
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Unsere Website enthält Links zu externen Online-Shops und anderen
            Websites.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Für deren Inhalte, Produkte, Dienstleistungen, Datenschutz oder
            Geschäftsbedingungen übernehmen wir keine Verantwortung.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Es gelten ausschließlich die Bedingungen des jeweiligen Anbieters.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Haftung
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Wir erstellen unsere Inhalte mit größtmöglicher Sorgfalt.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Dennoch übernehmen wir keine Gewähr für:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
            {haftungItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-slate-600 leading-relaxed pt-1">
            Die Nutzung unserer Website erfolgt auf eigenes Risiko.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Geistiges Eigentum
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Alle auf Gutschify.de veröffentlichten Inhalte, einschließlich Texte,
            Logos, Grafiken und des Website-Designs, sind urheberrechtlich
            geschützt, sofern nicht anders angegeben.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Eine Vervielfältigung, Veröffentlichung oder kommerzielle Nutzung
            ohne vorherige schriftliche Genehmigung ist nicht gestattet.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Markennamen, Logos und Warenzeichen der jeweiligen Unternehmen
            bleiben Eigentum ihrer jeweiligen Inhaber und dienen ausschließlich
            der Identifikation der angebotenen Gutscheine und Aktionen.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Zulässige Nutzung
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Sie verpflichten sich, unsere Website nicht für rechtswidrige oder
            missbräuchliche Zwecke zu nutzen.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Insbesondere ist es untersagt,
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
            {verboteneNutzungItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Datenschutz
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Die Verarbeitung personenbezogener Daten erfolgt gemäß unserer
            Datenschutzerklärung.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Mit der Nutzung unserer Website erkennen Sie die dort beschriebenen
            Datenschutzbestimmungen an.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Änderungen dieser AGB
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Wir behalten uns das Recht vor, diese Allgemeinen
            Geschäftsbedingungen jederzeit zu aktualisieren oder anzupassen.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Die jeweils aktuelle Version wird auf dieser Seite veröffentlicht.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Salvatorische Klausel
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Sollte eine Bestimmung dieser Allgemeinen Geschäftsbedingungen ganz
            oder teilweise unwirksam sein oder werden, bleibt die Wirksamkeit
            der übrigen Bestimmungen unberührt.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Anwendbares Recht
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Soweit gesetzlich zulässig, unterliegt die Nutzung dieser Website dem
            anwendbaren Recht.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Zwingende gesetzliche Verbraucherschutzvorschriften bleiben hiervon
            unberührt.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Kontakt
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Bei Fragen zu diesen Allgemeinen Geschäftsbedingungen erreichen Sie
            uns jederzeit unter:
          </p>
          <p className="text-slate-700 font-semibold">
            E-Mail: hellogutschify@gmail.com
          </p>
          <p className="text-slate-600 leading-relaxed pt-1">
            Vielen Dank, dass Sie Gutschify.de nutzen.
          </p>
        </article>
      </main>
    </div>
  );
}