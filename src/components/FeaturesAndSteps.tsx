import {
  BadgeCheck,
  Bike,
  ChevronRight,
  CreditCard,
  MessageCircle,
  ShoppingCart,
  Tag,
  Truck,
} from "lucide-react";

const ADVANTAGES = [
  {
    icon: BadgeCheck,
    title: "100% Produk Original",
    description: "Segel pabrik resmi, higienis, dan tanggal kedaluwarsa panjang.",
  },
  {
    icon: Tag,
    title: "Harga Grosir Hemat",
    description: "Beli paket atau dus jauh lebih hemat untuk keluarga & reseller.",
  },
  {
    icon: MessageCircle,
    title: "Pesan Cepat via WA",
    description: "Admin responsif siap bantu cek varian rasa & total pesanan.",
  },
  {
    icon: Bike,
    title: "Bisa COD / Ojol (Depok)",
    description: "Pengiriman instan area Cilangkap, Tapos, dan sekitar Depok.",
  },
];

const ORDER_STEPS = [
  {
    step: "01",
    icon: ShoppingCart,
    title: "1. Pilih Produk & Paket",
    description: "Tentukan produk Cimory atau Kanzler beserta paket ecer/grosir.",
  },
  {
    step: "02",
    icon: MessageCircle,
    title: "2. Klik Pesan via WA / Shopee",
    description: "Format pesanan otomatis terisi ke WhatsApp atau checkout Shopee.",
  },
  {
    step: "03",
    icon: CreditCard,
    title: "3. Konfirmasi Pesanan & Bayar",
    description: "Admin mengonfirmasi stok & total harga, lalu proses pembayaran.",
  },
  {
    step: "04",
    icon: Truck,
    title: "4. Barang Dikirim / COD",
    description: "Pesanan segera dikirim via Ojol, kurir toko, atau ambil di tempat.",
  },
];

export function FeaturesAndSteps() {
  return (
    <>
      {/* Kenapa Belanja di Kami? */}
      <section id="keunggulan" className="scroll-mt-20 py-6 sm:py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#163A5F]">
              Kenapa Belanja di Kami?
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Pelayanan aman, stok segar setiap hari, dan harga bersahabat langsung
              dari agen Depok.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
            {ADVANTAGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#BFD6EE]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#DCEAF8] bg-gradient-to-br from-[#F2F7FD] to-[#E2EEF9] text-[#163A5F]">
                    <Icon className="h-6 w-6 stroke-[2.1]" />
                  </div>
                  <h3 className="mt-3 text-sm sm:text-[15px] font-extrabold text-[#163A5F] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cara Pemesanan Mudah */}
      <section id="cara-order" className="scroll-mt-20 py-6 sm:py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#163A5F]">
              Cara Pemesanan Mudah
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Cukup 4 langkah praktis, pesanan langsung diproses di hari yang sama.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
            {ORDER_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="relative flex flex-col items-center rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#BFD6EE]"
                >
                  {/* Step indicator pill */}
                  <span className="mb-2.5 inline-flex items-center rounded-full bg-[#163A5F] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-white">
                    LANGKAH {step.step}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF4FB] text-[#163A5F]">
                    <Icon className="h-5 w-5 stroke-[2.2]" />
                  </div>

                  <h3 className="mt-3 text-sm sm:text-[15px] font-extrabold text-[#163A5F] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Connector arrow on desktop between steps */}
                  {index < ORDER_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#1E4E8C] shadow-xs"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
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
