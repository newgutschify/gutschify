export const metadata = {
  title: "Affiliate-Hinweis & Transparenz | Gutschify.de",
  description:
    "Transparenz bei Gutschify.de: Wie unsere Website finanziert wird und welche Rolle Affiliate-Links dabei spielen.",
};

const einnahmenGruende = [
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

export default function AffiliateHinweisPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <section className="bg-[#0F1E36] text-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
          <span className="inline-block rounded-full bg-[#F97316]/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F97316]">
            Transparenz
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Affiliate-Hinweis
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Bei gutschify.de legen wir großen Wert auf Transparenz. Deshalb
            möchten wir offen erklären, wie unsere Website finanziert wird und
            welche Rolle Affiliate-Links dabei spielen.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">
              Wie funktioniert gutschify.de?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Unser Ziel ist es, Ihnen aktuelle Gutscheine, Rabattaktionen und
              attraktive Angebote verschiedener Online-Shops übersichtlich an
              einem Ort bereitzustellen. Wir recherchieren Angebote, prüfen
              deren Verfügbarkeit und aktualisieren unsere Inhalte regelmäßig.
              Die Nutzung unserer Webseite ist für Sie jederzeit kostenlos.
            </p>
          </div>

          <hr className="border-slate-100" />

          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">
              Was sind Affiliate-Links?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Ein Teil der auf gutschify.de veröffentlichten Links sind
              sogenannte Affiliate-Links. Wenn Sie auf einen solchen Link
              klicken und anschließend bei einem teilnehmenden Händler einen
              Einkauf tätigen, erhalten wir möglicherweise eine Provision vom
              jeweiligen Partnerprogramm.
            </p>
            <div className="mt-4 rounded-xl border border-orange-200 bg-orange-50/70 p-4 text-sm font-medium text-[#0F1E36]">
              Für Sie entstehen dadurch keine zusätzlichen Kosten. Der Preis des
              Produkts oder der angebotenen Dienstleistung bleibt unverändert.
            </div>
          </div>

          <hr className="border-slate-100" />

          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">
              Warum verwenden wir Affiliate-Partnerschaften?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Affiliate-Partnerschaften ermöglichen es uns, den Betrieb von
              gutschify.de langfristig aufrechtzuerhalten. Die dadurch erzielten
              Einnahmen helfen unter anderem dabei,
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 sm:text-base">
              {einnahmenGruende.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <hr className="border-slate-100" />

          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">
              Unsere redaktionelle Unabhängigkeit
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Provisionen haben keinen Einfluss auf unsere redaktionellen
              Entscheidungen. Ob ein Gutschein, eine Rabattaktion oder ein
              Angebot auf gutschify.de veröffentlicht wird, entscheidet unser
              Team nach eigenen Qualitätskriterien. Affiliate-Partnerschaften
              führen nicht automatisch dazu, dass ein Angebot bevorzugt
              dargestellt oder empfohlen wird. Unser Ziel ist es, Informationen
              bereitzustellen, die für unsere Besucher relevant, hilfreich und
              möglichst aktuell sind.
            </p>
          </div>

          <hr className="border-slate-100" />

          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">
              Zusammenarbeit mit Partnern
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              gutschify.de arbeitet mit verschiedenen Affiliate-Netzwerken sowie
              direkt mit ausgewählten Online-Händlern zusammen. Beim Klick auf
              bestimmte Angebote können Sie auf die Website des jeweiligen
              Anbieters weitergeleitet werden. Der anschließende Kaufvertrag
              kommt ausschließlich zwischen Ihnen und dem jeweiligen Händler
              zustande. Für Preise, Produktbeschreibungen, Lieferzeiten,
              Verfügbarkeit oder Serviceleistungen des Händlers ist
              ausschließlich der jeweilige Anbieter verantwortlich.
            </p>
          </div>

          <hr className="border-slate-100" />

          <div>
            <h2 className="text-xl font-bold text-[#0F1E36]">
              Gutscheine und Angebote
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Wir bemühen uns, ausschließlich gültige und aktuelle Gutscheine zu
              veröffentlichen. Trotz regelmäßiger Überprüfung können Angebote
              zeitlich begrenzt sein, vorzeitig enden oder von Händlern geändert
              werden. Deshalb können wir keine Garantie dafür übernehmen, dass
              jeder Gutschein jederzeit verfügbar oder erfolgreich einlösbar
              ist. Sollten Sie einen abgelaufenen oder fehlerhaften Gutschein
              entdecken, freuen wir uns über Ihren Hinweis.
            </p>
          </div>

          <hr className="border-slate-100" />

          <div className="rounded-xl bg-slate-50 p-6">
            <h2 className="text-xl font-bold text-[#0F1E36]">Unser Versprechen</h2>
            <p className="mt-2 text-sm font-semibold text-[#F97316]">
              Vertrauen ist die Grundlage unserer Arbeit.
            </p>
            <p className="mt-1 text-sm text-slate-600 sm:text-base">
              Deshalb verpflichten wir uns zu folgenden Grundsätzen:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700 sm:text-base">
              {versprechenItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Unser Ziel ist es, Ihnen dabei zu helfen, beim Online-Einkauf Zeit
              und Geld zu sparen – unabhängig davon, ob für einen Einkauf eine
              Affiliate-Provision anfällt oder nicht.
            </p>
            <p className="mt-3 text-sm font-semibold text-[#0F1E36]">
              Vielen Dank für Ihr Vertrauen in gutschify.de.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}