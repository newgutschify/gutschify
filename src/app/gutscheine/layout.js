import VoucherHeader from "@/components/VoucherHeader";

export const metadata = {
  title: "Gutschify Gutscheine | Aktuelle Rabattcodes & Sonderangebote",
  description:
    "Entdecke täglich geprüfte Gutscheine, exklusive Rabattcodes und Sonderangebote für deine Lieblingsshops.",
};

export default function GutscheineLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f6f9]">
      <VoucherHeader />
      <div className="flex-1">{children}</div>
    </div>
  );
}
