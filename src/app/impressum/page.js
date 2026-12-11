import Link from "next/link";

export const metadata = {
  title: "Impressum | Gutschify",
  description: "Impressum und Kontaktangaben von Gutschify.",
};

export default function ImpressumPage() {
  return (
    <div className="bg-[#f4f6f9] text-[#0b1f38] pb-16">
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#102b4d] to-[#0b1f38] text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-[#ff6b00] text-white px-3 py-1 rounded-full mb-3">
            Rechtliches
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">Impressum</h1>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed">
          <h2 className="text-xl font-black text-[#0b1f38]">Angaben gemäß § 5 DDG</h2>
          <p>
            <strong className="text-[#0b1f38]">Gutschify</strong>
            <br />
            E-Mail:{" "}
            <a href="mailto:hellogutschify@gmail.com" className="text-[#ff6b00] font-bold hover:underline">
              hellogutschify@gmail.com
            </a>
          </p>

          <h2 className="text-xl font-black text-[#0b1f38]">Haftung für Inhalte</h2>
          <p>
            Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
          </p>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-bold">
            <Link href="/about" className="text-[#ff6b00] hover:underline">
              Über uns →
            </Link>
            <Link href="/contact" className="text-[#0b1f38] hover:text-[#ff6b00]">
              Kontakt →
            </Link>
            <Link href="/datenschutz" className="text-[#0b1f38] hover:text-[#ff6b00]">
              Datenschutz →
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}