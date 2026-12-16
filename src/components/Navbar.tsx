"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { NAV_LINKS, STORE_INFO } from "@/data/store";
import { ShopeeIcon, WhatsAppIcon } from "./Icons";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("beranda");
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);

    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Official Store Logo + Store Name */}
        <a
          href="#beranda"
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
        >
          <Image
            src="/images/logo-miss-cimory.png"
            alt="Logo Resmi Hasanah Karimah Store"
            width={240}
            height={207}
            priority
            className="h-10 w-auto sm:h-11 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span className="flex flex-col leading-[1.12] font-extrabold tracking-tight text-[#163A5F] text-[11px] sm:text-[13px]">
            <span>HASANAH</span>
            <span>KARIMAH STORE</span>
          </span>
        </a>

        {/* Center: Desktop Nav Links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1.5 transition-colors hover:text-[#163A5F] ${
                  isActive
                    ? "text-[#163A5F] font-bold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#1E4E8C]"
                    : ""
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Desktop Buttons + Cart */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openCart}
            aria-label="Buka keranjang belanja"
            className="relative inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-[#163A5F] transition-all hover:border-[#1E4E8C]/40 hover:bg-[#EEF5FC] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#1E4E8C]" />
            <span>Keranjang</span>
            {totalItems > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#EE4D2D] px-1.5 text-[10px] font-extrabold text-white">
                {totalItems}
              </span>
            )}
          </button>

          <a
            href={STORE_INFO.shopeeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#EE4D2D] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#D73D1E] hover:-translate-y-px"
          >
            <ShopeeIcon className="h-4 w-4" />
            <span>Shopee</span>
          </a>

          <a
            href={STORE_INFO.whatsappPrimaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#25A75B] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#1E8E4C] hover:-translate-y-px"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Hubungi Kami</span>
          </a>
        </div>

        {/* Right: Mobile Compact Icon Buttons + Cart */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={openCart}
            aria-label="Buka keranjang belanja"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#163A5F] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#EE4D2D] px-1 text-[10px] font-extrabold text-white ring-2 ring-white">
                {totalItems}
              </span>
            )}
          </button>
          <a
            href={STORE_INFO.whatsappPrimaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi kami via WhatsApp"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#25A75B] text-white shadow-xs transition-colors hover:bg-[#1E8E4C]"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <a
            href={STORE_INFO.shopeeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Beli di Shopee"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EE4D2D] text-white shadow-xs transition-colors hover:bg-[#D73D1E]"
          >
            <ShopeeIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </header>
  );
}
