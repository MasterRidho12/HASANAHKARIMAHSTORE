import Image from "next/image";
import { CheckCircle2, MapPin, ShoppingBag, Star, Truck } from "lucide-react";
import { STORE_INFO } from "@/data/store";
import { ShopeeIcon } from "./Icons";

export function HeroSection() {
  return (
    <section id="beranda" className="w-full">
      {/* Main Blue Gradient Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#163F76] via-[#235FA8] to-[#3B88CA]">
        {/* Atmospheric studio highlights & subtle mesh */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,255,255,0.22),transparent_62%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-sky-300/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-950/25 blur-3xl"
        />

        {/* Desktop Left Product Visual (Milk pour & Yogurt cup flush from top edge) */}
        <div className="pointer-events-none hidden md:block absolute inset-y-0 left-0 z-0 select-none">
          <Image
            src="/images/hero-left-dairy.png"
            alt="Susu segar dan Cimory Yogurt"
            width={703}
            height={864}
            priority
            className="h-full w-auto object-contain object-left drop-shadow-2xl animate-float-slow"
          />
        </div>

        {/* Desktop Right Product Visual (Kanzler Sosis on wooden board) */}
        <div className="pointer-events-none hidden md:block absolute bottom-4 right-0 lg:right-3 z-0 w-72 lg:w-[345px] xl:w-[385px] select-none">
          <Image
            src="/images/hero-right-sausage.png"
            alt="Kanzler Sosis Singles dan Cocktail di talenan kayu"
            width={595}
            height={523}
            priority
            className="h-auto w-full object-contain object-bottom drop-shadow-2xl animate-float-gentle"
          />
        </div>

        {/* Center Hero Content */}
        <div className="relative z-10 mx-auto max-w-3xl px-4 pt-8 pb-5 sm:px-6 md:py-16 lg:py-20 text-center text-white">
          {/* Eyebrow Social Proof Pill */}
          <div className="mb-3.5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-[11px] sm:text-xs font-bold tracking-wide text-blue-50 backdrop-blur-xs">
              <span className="inline-flex items-center gap-0.5 text-amber-300">
                <Star className="h-3.5 w-3.5 fill-amber-300" />
                <span>4.9</span>
              </span>
              <span className="h-3 w-px bg-white/30" />
              <span>Agen Resmi Depok • 3.000+ Paket Terjual</span>
            </span>
          </div>

          <h1 className="mx-auto max-w-2xl text-[26px] font-extrabold tracking-tight leading-[1.16] sm:text-4xl lg:text-[44px] lg:leading-[1.13] drop-shadow-xs">
            {STORE_INFO.tagline}
          </h1>

          <p className="mx-auto mt-3.5 max-w-xl text-xs sm:text-base font-medium text-blue-50/95 leading-relaxed">
            Stok Fresh Setiap Hari • Ecer &amp; Grosir Hemat • Bisa Mix Varian &amp;
            Kirim Instan via WhatsApp &amp; Shopee
          </p>

          {/* Location Pill Badge */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-[#163A5F] shadow-md">
              <MapPin className="h-3.5 w-3.5 text-[#EE4D2D] shrink-0" />
              <span>{STORE_INFO.addressShort}</span>
            </span>
          </div>

          {/* Dual CTA Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-xs sm:max-w-none mx-auto">
            <a
              href="#katalog"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25A75B] px-6 py-3.5 text-sm sm:text-[15px] font-extrabold text-white shadow-lg shadow-slate-900/20 ring-1 ring-white/20 transition-all hover:bg-[#1E8E4C] hover:-translate-y-0.5"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" />
              <span>Belanja &amp; Pilih Paket</span>
            </a>
            <a
              href={STORE_INFO.shopeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#EE4D2D] px-6 py-3.5 text-sm sm:text-[15px] font-extrabold text-white shadow-lg shadow-slate-900/20 ring-1 ring-white/20 transition-all hover:bg-[#D73D1E] hover:-translate-y-0.5"
            >
              <ShopeeIcon className="h-4 w-4 shrink-0" />
              <span>Beli di Shopee</span>
            </a>
          </div>

          {/* Micro Trust Highlights */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[11px] sm:text-xs font-semibold text-blue-100/90">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#4ADE80]" />
              100% Produk Original
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-amber-300" />
              COD / Ojol Area Depok
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#4ADE80]" />
              Expired Panjang &amp; Dingin
            </span>
          </div>
        </div>

        {/* Mobile Bottom Visual Strip */}
        <div className="relative z-10 flex md:hidden items-end justify-between px-2 pt-1 pb-4">
          <div className="w-[42%] max-w-[165px] -mb-2 [mask-image:linear-gradient(to_bottom,transparent_0%,black_32%)]">
            <Image
              src="/images/hero-left-dairy.png"
              alt="Susu segar dan Cimory Yogurt"
              width={703}
              height={864}
              priority
              className="h-auto w-full object-contain drop-shadow-md"
            />
          </div>
          <div className="w-[48%] max-w-[195px] -mb-1">
            <Image
              src="/images/hero-right-sausage.png"
              alt="Kanzler Sosis Singles dan Cocktail"
              width={595}
              height={523}
              priority
              className="h-auto w-full object-contain drop-shadow-md"
            />
          </div>
        </div>

        {/* Organic Milky White -> Cream Bottom Wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 52"
          preserveAspectRatio="none"
          className="pointer-events-none relative z-10 -mt-3 sm:-mt-5 block h-5 sm:h-8 w-full"
        >
          <path
            d="M0,22 C280,50 560,6 840,26 C1080,44 1280,14 1440,26 L1440,52 L0,52 Z"
            fill="#FFFFFF"
            fillOpacity="0.45"
          />
          <path
            d="M0,32 C320,54 580,16 880,34 C1120,48 1300,22 1440,34 L1440,52 L0,52 Z"
            fill="#FDF3E3"
          />
        </svg>
      </div>

      {/* Promo Banner Strip */}
      <div className="w-full bg-[#FDF3E3] border-b border-[#F3DEC0] px-3 sm:px-4 py-3 text-center">
        <p className="text-[11px] sm:text-sm md:text-[15px] font-extrabold tracking-wide text-[#8A4B08]">
          🔥 PROMO GROSIR - MAKIN BANYAK MAKIN HEMAT! • BISA CAMPUR VARIAN &amp;
          CHECKOUT GABUNGAN 🔥
        </p>
      </div>
    </section>
  );
}
