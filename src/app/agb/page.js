import Link from "next/link";

export const metadata = {
  title: "AGB | Gutschify",
  description: "Allgemeine Geschäftsbedingungen und Nutzungsbedingungen von Gutschify.",
};

export default function AgbPage() {
  return (
    <div className="bg-[#f4f6f9] text-[#0b1f38] pb-16">
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#102b4d] to-[#0b1f38] text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-[#ff6b00] text-white px-3 py-1 rounded-full mb-3">
            Rechtliches
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">
            Allgemeine Geschäftsbedingungen (AGB)
          </h1>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed">
          <h2 className="text-xl font-black text-[#0b1f38]">1. Geltungsbereich</h2>
          <p>
            Diese Nutzungsbedingungen gelten für die Nutzung der Website Gutschify und der darauf bereitgestellten Informationen, Gutscheincodes und Angebote.
          </p>

          <h2 className="text-xl font-black text-[#0b1f38]">2. Verfügbarkeit &amp; Gültigkeit von Angeboten</h2>
          <p>
            Gutscheine, Rabattcodes und Aktionen werden sorgfältig geprüft, können jedoch von den jeweiligen Shops jederzeit geändert, eingeschränkt oder beendet werden. Es besteht kein Anspruch auf dauerhafte Verfügbarkeit bestimmter Angebote.
          </p>

          <h2 className="text-xl font-black text-[#0b1f38]">3. Externe Shops &amp; Partnerlinks</h2>
          <p>
            Beim Klick auf Angebote oder Shops werden Nutzer zu externen Anbietern weitergeleitet. Für den Kaufabschluss sowie die Bedingungen des jeweiligen Shops ist ausschließlich der jeweilige Händler verantwortlich.
          </p>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-bold">
            <Link href="/datenschutz" className="text-[#ff6b00] hover:underline">
              Datenschutz →
            </Link>
            <Link href="/impressum" className="text-[#0b1f38] hover:text-[#ff6b00]">
              Impressum →
            </Link>
            <Link href="/contact" className="text-[#0b1f38] hover:text-[#ff6b00]">
              Kontakt →
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}