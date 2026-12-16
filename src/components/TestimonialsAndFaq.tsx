"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, Quote, Star } from "lucide-react";
import { FAQ_ITEMS, TESTIMONIALS } from "@/data/store";

export function TestimonialsAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <>
      {/* Testimoni Pelanggan Depok */}
      <section id="testimoni" className="scroll-mt-20 py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#163A5F]">
                Dipercaya Pelanggan &amp; Reseller Depok
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Ulasan asli pembeli rumahan, warung, dan reseller langganan
                Hasanah Karimah Store.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-[#163A5F] shadow-2xs self-start sm:self-auto">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>Pelanggan &amp; Reseller Depok</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-slate-200" />
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#163A5F] text-xs font-extrabold text-white">
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-extrabold text-[#163A5F] truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {item.role} • {item.area}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Interaktif */}
      <section id="faq" className="scroll-mt-20 py-6 sm:py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF5FC] px-3 py-1 text-[11px] font-extrabold text-[#1E4E8C]">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>PERTANYAAN UMUM (FAQ)</span>
            </span>
            <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-[#163A5F]">
              Sering Ditanyakan Pembeli
            </h2>
          </div>

          <div className="space-y-2.5">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-extrabold text-[#163A5F]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#1E4E8C] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
