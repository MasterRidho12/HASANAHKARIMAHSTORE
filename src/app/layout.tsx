import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Hasanah Karimah Store - Agen Resmi Cimory Yogurt & Kanzler Sosis Depok",
  description:
    "Agen dan reseller resmi Cimory Yogurt Stick & Kanzler Sosis di Cilangkap, Tapos, Depok. Stok fresh setiap hari, tersedia ecer dan harga grosir hemat. Pesan cepat via WhatsApp atau Shopee, bisa COD & Ojol Depok.",
  keywords: [
    "Hasanah Karimah Store",
    "Cimory Yogurt Stick Depok",
    "Grosir Cimory Depok",
    "Kanzler Sosis Depok",
    "Agen Cimory Tapos",
    "Grosir Kanzler Sosis Cilangkap",
  ],
  openGraph: {
    title:
      "Hasanah Karimah Store - Agen Resmi Cimory Yogurt & Kanzler Sosis Depok",
    description:
      "Stok Fresh Setiap Hari • Ecer & Grosir Hemat • Pesan Langsung via WhatsApp & Shopee di Cilangkap, Tapos, Depok.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#163A5F] font-sans">
        {children}
      </body>
    </html>
  );
}
