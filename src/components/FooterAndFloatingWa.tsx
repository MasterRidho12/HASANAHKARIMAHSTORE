import Image from "next/image";
import { NAV_LINKS, STORE_INFO } from "@/data/store";
import { ShopeeIcon, WhatsAppIcon } from "./Icons";

export function FooterAndFloatingWa() {
  return (
    <>
      <footer className="mt-auto bg-[#163A5F] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/15">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="rounded-xl bg-white px-2 py-1 shadow-xs">
                  <Image
                    src="/images/logo-miss-cimory.png"
                    alt="Logo Hasanah Karimah Store"
                    width={240}
                    height={207}
                    className="h-8 w-auto object-contain"
                  />
                </div>
                <span className="font-extrabold tracking-tight text-sm leading-tight">
                  HASANAH KARIMAH STORE
                </span>
              </div>
              <p className="text-xs text-blue-100/85 leading-relaxed max-w-xs">
                Agen &amp; reseller resmi produk Cimory dan Kanzler di Cilangkap,
                Tapos, Depok. Stok fresh setiap hari untuk kebutuhan rumah
                tangga maupun usaha warung.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-200 mb-3">
                Navigasi Cepat
              </h3>
              <ul className="grid grid-cols-2 gap-2 text-xs font-medium text-blue-100/90">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="hover:text-white hover:underline transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#faq"
                    className="hover:text-white hover:underline transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Direct Channels */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-200 mb-3">
                Pesan Langsung
              </h3>
              <div className="flex flex-wrap gap-2">
                <a
                  href={STORE_INFO.whatsappPrimaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#25A75B] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1E8E4C]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WA Admin 1</span>
                </a>
                <a
                  href={STORE_INFO.whatsappSecondaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/20 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WA Admin 2</span>
                </a>
                <a
                  href={STORE_INFO.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#EE4D2D] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#D73D1E]"
                >
                  <ShopeeIcon className="h-4 w-4" />
                  <span>Shopee</span>
                </a>
              </div>
              <p className="mt-3 text-[11px] text-blue-100/75">
                {STORE_INFO.addressFull}
              </p>
            </div>
          </div>

          <p className="pt-6 text-center text-xs sm:text-sm font-medium text-blue-100/95">
            © 2026 Hasanah Karimah Store • Reseller Resmi Cimory &amp; Kanzler.
            Semua Hak Cipta Dilindungi.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={STORE_INFO.whatsappPrimaryUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp Hasanah Karimah Store"
        className="group fixed bottom-4 right-4 md:bottom-5 md:right-5 z-50 flex h-13 w-13 md:h-14 md:w-14 items-center justify-center rounded-full bg-[#25A75B] text-white shadow-lg ring-4 ring-white/85 transition-all duration-200 hover:scale-105 hover:bg-[#1E8E4C]"
      >
        <WhatsAppIcon className="h-6 w-6 md:h-7 md:w-7" />
      </a>
    </>
  );
}
