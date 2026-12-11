export const metadata = {
  title: "Affiliate-Hinweis | gutschify.de",
  description: "Transparenzhinweis zu Affiliate-Links auf gutschify.de.",
};

export default function AffiliateHinweisPage() {
  const einnahmenZweckeItems = [
    "unsere Inhalte aktuell zu halten,",
    "neue Gutscheine und Angebote zu recherchieren,",
    "die technische Infrastruktur der Website zu betreiben,",
    "die Benutzerfreundlichkeit kontinuierlich zu verbessern,",
    "den kostenlosen Zugang zu allen Inhalten sicherzustellen.",
  ];

  const versprechenItems = [
    "transparente Kennzeichnung unserer Arbeitsweise,",
    "ehrliche und nachvollziehbare Informationen,",
    "keine zusätzlichen Kosten für unsere Besucher,",
    "sorgfältige Auswahl veröffentlichter Angebote,",
    "regelmäßige Aktualisierung unserer Inhalte.",
  ];

  return (
    <div className="bg-[#f4f6f9] text-[#0b1f38] pb-16">
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#102b4d] to-[#0b1f38] text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-[#ff6b00] text-white px-3 py-1 rounded-full mb-4">
            Affiliate-Hinweis
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Affiliate-Hinweis
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed max-w-3xl">
            Bei gutschify.de legen wir großen Wert auf Transparenz. Deshalb
            möchten wir offen erklären, wie unsere Website finanziert wird und
            welche Rolle Affiliate-Links dabei spielen.
          </p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 space-y-6">
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Wie funktioniert gutschify.de?
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Unser Ziel ist es, Ihnen aktuelle Gutscheine, Rabattaktionen und
            attraktive Angebote verschiedener Online-Shops übersichtlich an
            einem Ort bereitzustellen. Wir recherchieren Angebote, prüfen deren
            Verfügbarkeit und aktualisieren unsere Inhalte regelmäßig.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Die Nutzung unserer Webseite ist für Sie jederzeit kostenlos.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Was sind Affiliate-Links?
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Ein Teil der auf gutschify.de veröffentlichten Links sind sogenannte
            Affiliate-Links.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Wenn Sie auf einen solchen Link klicken und anschließend bei einem
            teilnehmenden Händler einen Einkauf tätigen, erhalten wir
            möglicherweise eine Provision vom jeweiligen Partnerprogramm.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Für Sie entstehen dadurch keine zusätzlichen Kosten. Der Preis des
            Produkts oder der angebotenen Dienstleistung bleibt unverändert.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Warum verwenden wir Affiliate-Partnerschaften?
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Affiliate-Partnerschaften ermöglichen es uns, den Betrieb von
            gutschify.de langfristig aufrechtzuerhalten.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Die dadurch erzielten Einnahmen helfen unter anderem dabei,
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
            {einnahmenZweckeItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Unsere redaktionelle Unabhängigkeit
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Provisionen haben keinen Einfluss auf unsere redaktionellen
            Entscheidungen.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Ob ein Gutschein, eine Rabattaktion oder ein Angebot auf
            gutschify.de veröffentlicht wird, entscheidet unser Team nach
            eigenen Qualitätskriterien. Affiliate-Partnerschaften führen nicht
            automatisch dazu, dass ein Angebot bevorzugt dargestellt oder
            empfohlen wird.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Unser Ziel ist es, Informationen bereitzustellen, die für unsere
            Besucher relevant, hilfreich und möglichst aktuell sind.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Zusammenarbeit mit Partnern
          </h2>
          <p className="text-slate-600 leading-relaxed">
            gutschify.de arbeitet mit verschiedenen Affiliate-Netzwerken sowie
            direkt mit ausgewählten Online-Händlern zusammen.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Beim Klick auf bestimmte Angebote können Sie auf die Website des
            jeweiligen Anbieters weitergeleitet werden. Der anschließende
            Kaufvertrag kommt ausschließlich zwischen Ihnen und dem jeweiligen
            Händler zustande.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Für Preise, Produktbeschreibungen, Lieferzeiten, Verfügbarkeit oder
            Serviceleistungen des Händlers ist ausschließlich der jeweilige
            Anbieter verantwortlich.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Gutscheine und Angebote
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Wir bemühen uns, ausschließlich gültige und aktuelle Gutscheine zu
            veröffentlichen.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Trotz regelmäßiger Überprüfung können Angebote zeitlich begrenzt
            sein, vorzeitig enden oder von Händlern geändert werden. Deshalb
            können wir keine Garantie dafür übernehmen, dass jeder Gutschein
            jederzeit verfügbar oder erfolgreich einlösbar ist.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Sollten Sie einen abgelaufenen oder fehlerhaften Gutschein
            entdecken, freuen wir uns über Ihren Hinweis.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Unser Versprechen
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Vertrauen ist die Grundlage unserer Arbeit.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Deshalb verpflichten wir uns zu folgenden Grundsätzen:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
            {versprechenItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-slate-600 leading-relaxed pt-1">
            Unser Ziel ist es, Ihnen dabei zu helfen, beim Online-Einkauf Zeit
            und Geld zu sparen – unabhängig davon, ob für einen Einkauf eine
            Affiliate-Provision anfällt oder nicht.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Vielen Dank für Ihr Vertrauen in gutschify.de.
          </p>
        </article>
      </main>
    </div>
  );
}