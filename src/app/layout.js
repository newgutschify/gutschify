import './globals.css';
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const GTM_ID = 'GTM-MJG6N9LM';

export const metadata = {
  title: 'Gutschify | Günstige Angebote entdecken',
  description: 'Gutscheine & Deals für Deutschland',
  icons: {
    icon: '/icon.jpeg',
    shortcut: '/icon.jpeg',
    apple: '/icon.jpeg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body
        className="bg-gray-50 flex flex-col min-h-screen antialiased"
        suppressHydrationWarning
      >
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>

        <Script
          id="gtm-script"
          async
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="afterInteractive"
        />

        <Header />

        {/* Main Content Area */}
        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}