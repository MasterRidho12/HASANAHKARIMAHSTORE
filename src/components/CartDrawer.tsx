"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { STORE_INFO, formatRupiah } from "@/data/store";
import { ShopeeIcon, WhatsAppIcon } from "./Icons";

type DeliveryMethod = "COD / Ojol Depok" | "Ambil di Toko" | "Kirim Ekspedisi";
type AdminChoice = "admin1" | "admin2";

export function CartDrawer() {
  const {
    items,
    isOpen,
    toastText,
    totalItems,
    totalPrice,
    totalSavings,
    openCart,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    dismissToast,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerArea, setCustomerArea] = useState("");
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("COD / Ojol Depok");
  const [adminChoice, setAdminChoice] = useState<AdminChoice>("admin1");

  const buildCheckoutUrl = () => {
    const adminBase =
      adminChoice === "admin1"
        ? STORE_INFO.whatsappPrimaryUrl
        : STORE_INFO.whatsappSecondaryUrl;

    const lines: string[] = [
      "Halo *Hasanah Karimah Store*, saya mau pesan produk berikut:",
      "",
    ];

    items.forEach((item, index) => {
      const variantPart = item.variant ? ` (${item.variant})` : "";
      lines.push(
        `${index + 1}. *${item.name}*${variantPart}\n   Paket: ${item.tierLabel} × ${item.quantity} = ${formatRupiah(item.unitPrice * item.quantity)}`
      );
    });

    lines.push("");
    lines.push(`*Total Estimasi:* ${formatRupiah(totalPrice)}`);
    if (totalSavings > 0) {
      lines.push(`*Total Hemat:* ${formatRupiah(totalSavings)}`);
    }
    lines.push(`*Metode:* ${deliveryMethod}`);
    if (customerName.trim()) {
      lines.push(`*Nama:* ${customerName.trim()}`);
    }
    if (customerArea.trim()) {
      lines.push(`*Alamat/Area:* ${customerArea.trim()}`);
    }
    lines.push("");
    lines.push("Mohon info ketersediaan stok & total akhirnya ya kak. Terima kasih!");

    return `${adminBase}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <>
      {/* Subtle Toast when item added */}
      {toastText && !isOpen && (
        <div className="fixed bottom-22 md:bottom-6 left-4 right-4 md:left-auto md:right-24 z-50 flex items-center justify-between gap-3 rounded-2xl border border-[#25A75B]/30 bg-[#163A5F] px-4 py-3 text-white shadow-xl animate-fade-up max-w-md md:ml-auto">
          <div className="flex items-center gap-2.5 min-w-0">
            <CheckCircle2 className="h-5 w-5 text-[#4ADE80] shrink-0" />
            <p className="text-xs sm:text-sm font-semibold truncate">
              {toastText}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                dismissToast();
                openCart();
              }}
              className="rounded-lg bg-[#25A75B] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1E8E4C] transition-colors cursor-pointer"
            >
              Lihat
            </button>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Tutup notifikasi"
              className="text-blue-200 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Checkout Bar when cart has items */}
      {totalItems > 0 && !isOpen && (
        <div className="fixed bottom-4 left-4 right-20 z-40 md:hidden animate-fade-up">
          <button
            type="button"
            onClick={openCart}
            className="flex w-full items-center justify-between gap-3 rounded-2xl bg-[#163A5F] px-4 py-3 text-white shadow-xl ring-2 ring-white/80 cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15 text-xs font-extrabold">
                {totalItems}
              </span>
              <div className="text-left min-w-0">
                <p className="text-[11px] font-medium text-blue-100 leading-none">
                  Keranjang Belanja
                </p>
                <p className="mt-0.5 text-sm font-extrabold tabular-nums">
                  {formatRupiah(totalPrice)}
                </p>
              </div>
            </div>
            <span className="rounded-xl bg-[#25A75B] px-3 py-1.5 text-xs font-extrabold text-white shrink-0">
              Checkout →
            </span>
          </button>
        </div>
      )}

      {/* Drawer Backdrop & Panel */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang Belanja Hasanah Karimah Store"
        >
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
            onClick={closeCart}
          />

          {/* Slide-over Panel */}
          <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 bg-[#F8FAFC]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#163A5F] text-white">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-base font-extrabold text-[#163A5F]">
                    Keranjang Pesanan
                  </h2>
                  <p className="text-xs text-slate-500">
                    {totalItems > 0
                      ? `${totalItems} item siap dikirim ke WhatsApp`
                      : "Belum ada produk dipilih"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Tutup keranjang"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-[#163A5F] hover:border-slate-300 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EEF5FC] text-[#1E4E8C]">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-[#163A5F]">
                    Keranjang Masih Kosong
                  </h3>
                  <p className="mt-1.5 max-w-xs text-xs sm:text-sm text-slate-500 leading-relaxed">
                    Pilih produk Cimory atau Kanzler favorit Anda di katalog, lalu
                    klik <strong>+ Keranjang</strong> untuk belanja beberapa item
                    sekaligus.
                  </p>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-5 rounded-xl bg-[#163A5F] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1E4E8C] transition-colors cursor-pointer"
                  >
                    Lihat Katalog Produk
                  </button>
                </div>
              ) : (
                <>
                  {/* Savings banner */}
                  {totalSavings > 0 && (
                    <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-[#FDF3E3] px-3.5 py-2.5 text-xs font-bold text-[#8A4B08]">
                      <Sparkles className="h-4 w-4 shrink-0 text-amber-600" />
                      <span>
                        Selamat! Anda hemat{" "}
                        <span className="underline">
                          {formatRupiah(totalSavings)}
                        </span>{" "}
                        dengan harga grosir/paket.
                      </span>
                    </div>
                  )}

                  {/* Cart Items */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.key}
                        className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xs"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs sm:text-sm font-extrabold text-[#163A5F] leading-snug line-clamp-2">
                              {item.name}
                            </p>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Hapus ${item.name}`}
                              className="text-slate-400 hover:text-rose-500 transition-colors cursor-pointer shrink-0"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                            {item.tierLabel}
                            {item.variant ? ` • ${item.variant}` : ""}
                          </p>

                          <div className="mt-2 flex items-center justify-between gap-2">
                            <span className="text-xs sm:text-sm font-extrabold tabular-nums text-[#163A5F]">
                              {formatRupiah(item.unitPrice * item.quantity)}
                            </span>

                            <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, -1)}
                                aria-label="Kurangi jumlah"
                                className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-slate-600 shadow-2xs hover:text-[#163A5F] cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-extrabold tabular-nums text-[#163A5F]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, 1)}
                                aria-label="Tambah jumlah"
                                className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-slate-600 shadow-2xs hover:text-[#163A5F] cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Order Details (Optional) */}
                  <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-extrabold uppercase tracking-wide text-[#163A5F]">
                        Detail Pengiriman (Opsional)
                      </p>
                      <button
                        type="button"
                        onClick={clearCart}
                        className="text-[11px] font-semibold text-rose-600 hover:underline cursor-pointer"
                      >
                        Kosongkan
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Nama Anda"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#163A5F] placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={customerArea}
                        onChange={(e) => setCustomerArea(e.target.value)}
                        placeholder="Kecamatan / Alamat Depok"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#163A5F] placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <p className="mb-1.5 text-[11px] font-bold text-slate-600">
                        Metode Pengiriman:
                      </p>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(
                          [
                            "COD / Ojol Depok",
                            "Ambil di Toko",
                            "Kirim Ekspedisi",
                          ] as DeliveryMethod[]
                        ).map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setDeliveryMethod(method)}
                            className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                              deliveryMethod === method
                                ? "border-[#1E4E8C] bg-[#1E4E8C] text-white"
                                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="mb-1.5 text-[11px] font-bold text-slate-600">
                        Kirim Pesanan ke:
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setAdminChoice("admin1")}
                          className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                            adminChoice === "admin1"
                              ? "border-[#25A75B] bg-[#ECFDF3] text-[#163A5F]"
                              : "border-slate-200 bg-white text-slate-600"
                          }`}
                        >
                          Admin 1 ({STORE_INFO.whatsappPrimaryDisplay})
                        </button>
                        <button
                          type="button"
                          onClick={() => setAdminChoice("admin2")}
                          className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                            adminChoice === "admin2"
                              ? "border-[#25A75B] bg-[#ECFDF3] text-[#163A5F]"
                              : "border-slate-200 bg-white text-slate-600"
                          }`}
                        >
                          Admin 2 ({STORE_INFO.whatsappSecondaryDisplay})
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Checkout CTA */}
            {items.length > 0 && (
              <div className="border-t border-slate-200 bg-white p-5 space-y-3 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.12)]">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-semibold text-slate-500">
                    Total Estimasi ({totalItems} item)
                  </span>
                  <span className="text-lg sm:text-xl font-extrabold tabular-nums text-[#163A5F]">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>

                <a
                  href={buildCheckoutUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25A75B] px-5 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#1E8E4C]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Checkout via WhatsApp Sekarang</span>
                </a>

                <a
                  href={STORE_INFO.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#EE4D2D]/30 bg-[#FFF5F2] px-4 py-2.5 text-xs font-bold text-[#EE4D2D] transition-colors hover:bg-[#EE4D2D] hover:text-white"
                >
                  <ShopeeIcon className="h-4 w-4 shrink-0" />
                  <span>Atau Belanja via Shopee Official</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
