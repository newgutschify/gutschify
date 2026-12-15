import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Gutschify | Günstige Angebote entdecken',
  description: 'Gutscheine & Deals für Deutschland',
  icons: {
    icon: '/favicon.jpeg',
    shortcut: '/favicon.jpeg',
    apple: '/favicon.jpeg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body
        className="bg-gray-50 flex flex-col min-h-screen antialiased"
        suppressHydrationWarning
      >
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