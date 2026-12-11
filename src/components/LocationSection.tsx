import { Clock, ExternalLink, MapPin } from "lucide-react";
import { STORE_INFO } from "@/data/store";
import { ShopeeIcon, WhatsAppIcon } from "./Icons";

export function LocationSection() {
  return (
    <section id="lokasi" className="scroll-mt-20 pt-6 pb-12 sm:pt-8 sm:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#163A5F]">
            Lokasi &amp; Kontak Kami
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Kunjungi langsung lokasi kami di Cilangkap, Tapos, Depok atau hubungi
            admin untuk pemesanan cepat.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-6 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Left: Responsive Google Maps Embed */}
            <div className="flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-slate-100">
              <iframe
                title="Peta Lokasi Hasanah Karimah Store Cilangkap Tapos Depok"
                src={STORE_INFO.mapsEmbedUrl}
                className="h-64 sm:h-72 md:h-full min-h-[290px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {/* Right: Address + Hours + Service Areas + Contact Cards */}
            <div className="flex flex-col justify-between gap-4 text-slate-700">
              <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F0FA] text-[#1E4E8C]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#163A5F]">
                      Alamat Toko:
                    </h3>
                    <p className="mt-1 text-sm sm:text-[15px] font-semibold leading-relaxed text-slate-700">
                      {STORE_INFO.addressFull}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <Clock className="h-4 w-4 text-[#1E4E8C] shrink-0" />
                  <span>Buka: {STORE_INFO.hours}</span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-500 mr-1">
                    Area COD / Ojol:
                  </span>
                  {STORE_INFO.serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-[#163A5F]"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <a
                  href={STORE_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#1E4E8C] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#163A5F]"
                >
                  <MapPin className="h-4 w-4 text-rose-300 shrink-0" />
                  <span>Buka Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#163A5F] mb-2.5">
                  Kontak Pemesanan Resmi:
                </h3>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={STORE_INFO.whatsappPrimaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 transition-all hover:border-[#25A75B] hover:bg-[#F0FDF4]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#25A75B] text-white">
                        <WhatsAppIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-500">
                          WhatsApp Admin 1
                        </p>
                        <p className="text-sm font-extrabold text-[#163A5F] tabular-nums">
                          {STORE_INFO.whatsappPrimaryDisplay}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#1E8E4C] group-hover:underline shrink-0">
                      Chat WA →
                    </span>
                  </a>

                  <a
                    href={STORE_INFO.whatsappSecondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 transition-all hover:border-[#25A75B] hover:bg-[#F0FDF4]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#25A75B] text-white">
                        <WhatsAppIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-500">
                          WhatsApp Admin 2
                        </p>
                        <p className="text-sm font-extrabold text-[#163A5F] tabular-nums">
                          {STORE_INFO.whatsappSecondaryDisplay}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#1E8E4C] group-hover:underline shrink-0">
                      Chat WA →
                    </span>
                  </a>

                  <a
                    href={STORE_INFO.shopeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 transition-all hover:border-[#EE4D2D] hover:bg-[#FFF5F2]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EE4D2D] text-white">
                        <ShopeeIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-500">
                          Shopee Official
                        </p>
                        <p className="text-sm font-extrabold text-[#163A5F] truncate">
                          {STORE_INFO.shopeeDisplay}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#EE4D2D] group-hover:underline shrink-0">
                      Buka Toko →
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
