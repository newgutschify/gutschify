export const metadata = {
  title: "Impressum | Gutschify",
  description: "Impressum gemäß § 5 DDG und § 18 MStV.",
};

export default function ImpressumPage() {
  const socialLinks = [
    {
      label: "Pinterest",
      href: "https://www.pinterest.com/Gutschify/",
    },
    {
      label: "Medium",
      href: "https://gutschify.medium.com/",
    },
    {
      label: "Quora",
      href: "https://www.quora.com/profile/Gutschify",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/gutschify/",
    },
  ];

  return (
    <div className="bg-[#f4f6f9] text-[#0b1f38] pb-16">
      <section className="bg-gradient-to-br from-[#0b1f38] via-[#102b4d] to-[#0b1f38] text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-[#ff6b00] text-white px-3 py-1 rounded-full mb-4">
            Impressum
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Impressum
          </h1>
          <p className="mt-4 text-slate-200 text-base sm:text-lg leading-relaxed max-w-3xl">
            Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz) und § 18 MStV
          </p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 space-y-6">
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
          <div>
            <h2 className="text-lg font-extrabold text-[#0b1f38]">Anbieter:</h2>
            <p className="text-slate-700 mt-1">Shahzaib Hassan</p>
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-[#0b1f38]">
              Vertreten durch:
            </h2>
            <p className="text-slate-700 mt-1">Shahzaib</p>
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-[#0b1f38]">Anschrift:</h2>
            <p className="text-slate-700 mt-1 leading-relaxed">
              House 20, Abdullah Town
              <br />
              Kahna Nau, Lahore
              <br />
              Punjab 54000
              <br />
              Pakistan
            </p>
          </div>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Kontakt
          </h2>
          <p className="text-slate-700">
            <span className="font-semibold">E-Mail:</span>{" "}
            <a
              href="mailto:hellogutschify0@gmail.com"
              className="text-[#ff6b00] font-semibold hover:underline break-all"
            >
              hellogutschify0@gmail.com
            </a>
          </p>
          <p className="text-slate-700">
            <span className="font-semibold">Telefon:</span> +92 310 4827770
          </p>
          <p className="text-slate-700">
            <span className="font-semibold">Kontaktformular:</span>{" "}
            <a
              href="https://gutschify.de/kontakt/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ff6b00] font-semibold hover:underline break-all"
            >
              https://gutschify.de/kontakt/
            </a>
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-2">
          <h2 className="text-lg sm:text-xl font-black text-[#0b1f38]">
            Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Shahzaib
            <br />
            House 20, Abdullah Town
            <br />
            Kahna Nau, Lahore
            <br />
            Punjab 54000
            <br />
            Pakistan
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Über Gutschify
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Gutschify ist eine digitale Plattform für Gutscheine, Rabattcodes
            und aktuelle Angebote. Wir helfen Nutzern dabei, interessante
            Sparmöglichkeiten verschiedener Online-Shops einfacher zu entdecken
            und passende Angebote zu finden.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Unsere Inhalte werden sorgfältig erstellt und regelmäßig überprüft.
            Dennoch können sich Gutscheinbedingungen, Verfügbarkeiten oder
            Gültigkeitszeiträume jederzeit ändern. Für die endgültige Einlösung
            eines Gutscheins oder die Durchführung eines Kaufs ist ausschließlich
            der jeweilige Partner-Shop verantwortlich.
          </p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Affiliate-Hinweis
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Gutschify verwendet teilweise Affiliate-Links. Wenn Sie über einen
            solchen Link einen Einkauf bei einem Partner-Shop tätigen, können
            wir unter Umständen eine Provision erhalten.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Für Sie entstehen dadurch keine zusätzlichen Kosten. Die Nutzung von
            Affiliate-Links unterstützt den Betrieb unserer Website und ermöglicht
            es uns, weiterhin kostenlose Gutschein- und Angebotsinformationen
            bereitzustellen.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Unsere Empfehlungen und Inhalte werden unabhängig voneinander
            erstellt. Eine Vergütung hat keinen Einfluss auf unsere Bewertung
            oder Darstellung von Angeboten.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Dieser Rechtshinweis gilt auch für die
          </p>
          <p className="text-slate-700 font-semibold">
            Sie finden Gutschify auch auf folgenden Plattformen:
          </p>
          <ul className="space-y-2 pt-1">
            {socialLinks.map((item) => (
              <li key={item.href} className="text-slate-700">
                <span className="font-semibold">{item.label}:</span>{" "}
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ff6b00] hover:underline break-all"
                >
                  {item.href}
                </a>
              </li>
            ))}
          </ul>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#0b1f38]">
            Hinweis zur Aktualität von Angeboten
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Wir bemühen uns, alle Gutscheine und Angebote auf Gutschify aktuell
            zu halten. Trotzdem können Änderungen durch Partnerunternehmen
            auftreten, auf die wir keinen direkten Einfluss haben.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Bitte überprüfen Sie daher vor einer Bestellung die jeweiligen
            Bedingungen des Online-Shops.
          </p>
        </article>
      </main>
    </div>
  );
}