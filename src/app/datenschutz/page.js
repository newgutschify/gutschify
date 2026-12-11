import Link from "next/link";

export const metadata = {
  title: "Datenschutz | Gutschify",
  description: "Datenschutzerklärung von Gutschify.",
};

export default function DatenschutzPage() {
  return (
    <div className="bg-[#f4f6f9] text-[#0b1f38] pb-16">
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#102b4d] to-[#0b1f38] text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-[#ff6b00] text-white px-3 py-1 rounded-full mb-3">
            Rechtliches
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">
            Datenschutzerklärung
          </h1>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed">
          <h2 className="text-xl font-black text-[#0b1f38]">1. Datenschutz auf einen Blick</h2>
          <p>
            Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Personenbezogene Daten werden vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften behandelt.
          </p>

          <h2 className="text-xl font-black text-[#0b1f38]">2. Kontakt &amp; Newsletter</h2>
          <p>
            Wenn Sie uns per Kontaktformular / WhatsApp oder E-Mail an{" "}
            <a href="mailto:hellogutschify@gmail.com" className="text-[#ff6b00] font-bold hover:underline">
              hellogutschify@gmail.com
            </a>{" "}
            kontaktieren oder sich für den Deal-Alarm anmelden, werden Ihre Angaben ausschließlich zur Bearbeitung Ihrer Anfrage bzw. Information genutzt.
          </p>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-bold">
            <Link href="/impressum" className="text-[#ff6b00] hover:underline">
              Impressum →
            </Link>
            <Link href="/agb" className="text-[#0b1f38] hover:text-[#ff6b00]">
              AGB →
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