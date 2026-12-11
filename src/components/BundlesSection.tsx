"use client";

import { Check, Flame, Plus, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  BUNDLES,
  buildBundleWhatsappUrl,
  formatRupiah,
} from "@/data/store";
import { WhatsAppIcon } from "./Icons";

export function BundlesSection() {
  const { addItem } = useCart();

  return (
    <section
      id="paket-hemat"
      className="scroll-mt-20 py-8 sm:py-10 bg-gradient-to-b from-transparent via-[#EAF2FA]/60 to-transparent"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF3E3] border border-amber-200 px-3 py-1 text-[11px] font-extrabold text-[#8A4B08]">
              <Flame className="h-3.5 w-3.5 text-[#EE4D2D]" />
              <span>PAKET BUNDLING &amp; RESELLER</span>
            </span>
            <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-[#163A5F]">
              Paket Hemat Keluarga &amp; Modal Usaha
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Lebih murah dibanding beli satuan — praktis langsung kirim dalam
              satu paket rapi.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BUNDLES.map((bundle) => (
            <article
              key={bundle.id}
              className={`relative flex flex-col rounded-2xl p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                bundle.highlight
                  ? "border-2 border-[#25A75B] bg-white shadow-md"
                  : "border border-[#E2E8F0] bg-white shadow-sm hover:shadow-md"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold ${
                    bundle.highlight
                      ? "bg-[#25A75B] text-white"
                      : "bg-[#EEF5FC] text-[#1E4E8C]"
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  <span>{bundle.tag}</span>
                </span>
                <span className="rounded-lg bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold text-[#8A4B08]">
                  Hemat {formatRupiah(bundle.savings)}
                </span>
              </div>

              <h3 className="mt-3.5 text-lg font-extrabold text-[#163A5F]">
                {bundle.name}
              </h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                {bundle.description}
              </p>

              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 text-xs text-slate-700">
                {bundle.contents.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#ECFDF3] text-[#25A75B]">
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                    <span className="font-medium leading-snug">{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-5">
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-xl font-extrabold tabular-nums text-[#163A5F]">
                    {formatRupiah(bundle.price)}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 line-through tabular-nums">
                    {formatRupiah(bundle.originalPrice)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        key: `bundle::${bundle.id}`,
                        productId: bundle.id,
                        name: bundle.name,
                        tierLabel: "Paket Bundling",
                        unitPrice: bundle.price,
                        unitSavings: bundle.savings,
                        image: "/images/product-cimory-sticks.jpg",
                      })
                    }
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#1E4E8C] bg-[#EEF5FC] px-3 py-2.5 text-xs font-extrabold text-[#163A5F] transition-colors hover:bg-[#1E4E8C] hover:text-white cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Keranjang</span>
                  </button>

                  <a
                    href={buildBundleWhatsappUrl(bundle)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25A75B] px-3 py-2.5 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-[#1E8E4C]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>Pesan WA</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
