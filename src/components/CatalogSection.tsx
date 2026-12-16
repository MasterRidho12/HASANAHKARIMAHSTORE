"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen, Check, Info, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  PRODUCTS,
  STORE_INFO,
  buildWhatsappOrderUrl,
  type ProductCategory,
  type ProductItem,
} from "@/data/store";
import { ShopeeIcon, WhatsAppIcon } from "./Icons";

type FilterTab = "all" | ProductCategory;

const FILTER_TABS: { id: FilterTab; label: string; count: number }[] = [
  { id: "all", label: "Semua Produk", count: PRODUCTS.length },
  {
    id: "cimory",
    label: "Cimory Dairy",
    count: PRODUCTS.filter((p) => p.category === "cimory").length,
  },
  {
    id: "kanzler",
    label: "Kanzler Singles",
    count: PRODUCTS.filter((p) => p.category === "kanzler").length,
  },
];

function ProductCard({ product }: { product: ProductItem }) {
  const hasTiers = product.tiers.length > 0;
  const [selectedTierId, setSelectedTierId] = useState<string>(
    hasTiers ? product.tiers[0].id : ""
  );
  const [selectedVariant, setSelectedVariant] = useState<string>(
    product.variants[0]
  );
  const { addItem } = useCart();

  const activeTier = hasTiers
    ? product.tiers.find((t) => t.id === selectedTierId) ?? product.tiers[0]
    : undefined;

  const waOrderUrl = buildWhatsappOrderUrl(
    product.name,
    activeTier,
    selectedVariant
  );

  const badgeStyles =
    product.badgeTone === "hot"
      ? "bg-[#EE4D2D] text-white"
      : product.badgeTone === "best"
      ? "bg-[#163A5F] text-white"
      : "bg-[#25A75B] text-white";

  const handleAddToCart = () => {
    if (!activeTier) return;
    addItem({
      key: `${product.id}::${activeTier.id}::${selectedVariant}`,
      productId: product.id,
      name: product.name,
      tierLabel: activeTier.label,
      variant: selectedVariant,
      unitPrice: activeTier.price,
      unitSavings: activeTier.savings ?? 0,
      image: product.image,
    });
  };

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-[#C5D8EB]">
      {/* Real Client Product Image */}
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-100 ${product.imageBgClass}`}
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span
          className={`absolute top-3 left-3 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-extrabold shadow-sm ${badgeStyles}`}
        >
          {product.badge}
        </span>
      </div>

      {/* Product Title & Copy */}
      <div className="mt-4">
        <h3 className="text-base sm:text-lg font-extrabold text-[#163A5F] leading-snug">
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-slate-500 leading-relaxed">
          {product.subtitle}
        </p>
      </div>

      {/* Interactive Flavor / Variant Pills */}
      <div className="mt-3">
        <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
          Pilih Varian ({product.variants.length}):
        </p>
        <div className="flex flex-wrap gap-1.5">
          {product.variants.map((variant) => {
            const active = variant === selectedVariant;
            return (
              <button
                key={variant}
                type="button"
                onClick={() => setSelectedVariant(variant)}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                  active
                    ? "border-[#1E4E8C] bg-[#1E4E8C] text-white shadow-2xs"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                {variant}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Price Tiers OR Inquiry Box */}
      {hasTiers && activeTier ? (
        <div
          role="radiogroup"
          aria-label={`Pilih paket harga ${product.name}`}
          className="mt-3.5 flex flex-col gap-1.5"
        >
          {product.tiers.map((tier) => {
            const isSelected = tier.id === activeTier.id;
            return (
              <button
                key={tier.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedTierId(tier.id)}
                className={`flex w-full items-center justify-between gap-2.5 rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#25A75B] bg-[#F0FDF4] ring-1 ring-[#25A75B]/25 shadow-2xs"
                    : "border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-slate-100/75"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? "border-[#25A75B] bg-[#25A75B] text-white"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                  </span>
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                    <span
                      className={`text-xs font-semibold ${
                        isSelected ? "text-[#163A5F]" : "text-slate-700"
                      }`}
                    >
                      {tier.label}
                    </span>
                    {tier.note && (
                      <span
                        className={`inline-block rounded-md px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                          tier.noteTone === "wholesale"
                            ? "bg-[#E6F0FA] text-[#1E4E8C]"
                            : "bg-amber-100 text-[#8A4B08]"
                        }`}
                      >
                        {tier.note}
                      </span>
                    )}
                  </div>
                </div>

                <span className="shrink-0 text-xs sm:text-sm font-extrabold tabular-nums text-[#163A5F]">
                  {tier.priceText}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mt-3.5 rounded-xl border border-amber-200 bg-[#FDF3E3] px-3.5 py-2.5 text-xs text-[#8A4B08] flex items-start gap-2">
          <Info className="h-4 w-4 shrink-0 mt-0.5" />
          <span className="font-semibold leading-relaxed">
            {product.priceInquiryNote}
          </span>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-auto pt-4 space-y-2">
        {hasTiers ? (
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1E4E8C] bg-[#EEF5FC] px-3 py-2.5 text-xs font-extrabold text-[#163A5F] transition-all hover:bg-[#1E4E8C] hover:text-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5 shrink-0" />
              <span>Keranjang</span>
            </button>

            <a
              href={waOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25A75B] px-3 py-2.5 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-[#1E8E4C]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
              <span>Pesan Cepat WA</span>
            </a>
          </div>
        ) : (
          <a
            href={waOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25A75B] px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-[#1E8E4C]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Tanya Harga &amp; Pesan via WA</span>
          </a>
        )}

        <a
          href={STORE_INFO.shopeeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#EE4D2D] px-4 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#D73D1E]"
        >
          <ShopeeIcon className="h-3.5 w-3.5 shrink-0" />
          <span>Beli via Shopee Official</span>
        </a>
      </div>
    </article>
  );
}

export function CatalogSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const filteredProducts =
    activeTab === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section id="katalog" className="scroll-mt-20 pt-10 pb-8 sm:pt-12 sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Category Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#163A5F] text-white shadow-xs shrink-0">
              <BookOpen className="h-5 w-5" />
            </span>
            <div className="max-w-lg">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#163A5F]">
                Katalog Produk &amp; Daftar Harga
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
                Pilih varian rasa dan jumlah kemasan, lalu klik Keranjang atau
                langsung pesan via WhatsApp &amp; Shopee.
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori produk"
            className="inline-flex flex-wrap sm:flex-nowrap shrink-0 items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#163A5F] text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-100 hover:text-[#163A5F]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
