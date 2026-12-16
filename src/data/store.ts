export type ProductCategory = "cimory" | "kanzler";

export interface PriceTier {
  id: string;
  label: string;
  price: number;
  priceText: string;
  savings?: number;
  note?: string;
  noteTone?: "savings" | "wholesale";
}

export interface ProductItem {
  id: string;
  category: ProductCategory;
  name: string;
  subtitle: string;
  badge: string;
  badgeTone: "hot" | "fresh" | "best";
  variants: string[];
  image: string;
  imageAlt: string;
  imageBgClass: string;
  tiers: PriceTier[];
  priceInquiryNote?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  area: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STORE_INFO = {
  name: "Hasanah Karimah Store",
  tagline: "Agen Resmi Cimory Yogurt & Kanzler Sosis - Depok",
  addressShort: "Kp. Nyencle, Cilangkap, Tapos, Depok",
  addressFull:
    "Kp Nyencle RT 05 RW 01 Blok C No. 85, Cilangkap, Tapos, Depok",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Kp+Nyencle+RT+05+RW+01+Blok+C+No.+85,+Cilangkap,+Tapos,+Depok",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Kp%20Nyencle%20RT%2005%20RW%2001%20Blok%20C%20No.%2085%2C%20Cilangkap%2C%20Tapos%2C%20Depok&t=&z=15&ie=UTF8&iwloc=&output=embed",
  whatsappPrimaryUrl: "https://wa.me/6282246106625",
  whatsappPrimaryDisplay: "0822-4610-6625",
  whatsappSecondaryUrl: "https://wa.me/6285158322126",
  whatsappSecondaryDisplay: "0851-5832-2126",
  shopeeUrl: "https://id.shp.ee/Txf8nVys",
  shopeeDisplay: "id.shp.ee/Txf8nVys",
  hours: "Setiap Hari, 07.00 – 21.00 WIB",
  serviceAreas: [
    "Cilangkap",
    "Tapos",
    "Jatijajar",
    "Cimanggis",
    "Sukmajaya",
    "Cibinong",
  ],
};

export const NAV_LINKS = [
  { id: "beranda", label: "Beranda", href: "#beranda" },
  { id: "katalog", label: "Katalog", href: "#katalog" },
  { id: "keunggulan", label: "Keunggulan", href: "#keunggulan" },
  { id: "cara-order", label: "Cara Order", href: "#cara-order" },
  { id: "testimoni", label: "Testimoni", href: "#testimoni" },
  { id: "lokasi", label: "Lokasi", href: "#lokasi" },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "yogurt-stick",
    category: "cimory",
    name: "Cimory Yogurt Stick",
    subtitle: "Tersedia 7 pilihan varian rasa segar — beli 1 pack, 2 pack hemat Rp 10.000, atau 1 dus.",
    badge: "Ecer & Dus",
    badgeTone: "hot",
    variants: [
      "Brownsugar",
      "Strawberry",
      "Blueberry",
      "Mangga",
      "Peach",
      "Original",
      "Orange",
    ],
    image: "/images/client-yogurt-stick.jpg",
    imageAlt: "Cimory Yogurt Stick Hasanah Karimah Store semua varian",
    imageBgClass: "bg-[#D9EEFA]",
    tiers: [
      {
        id: "stick-pack",
        label: "1 Pack",
        price: 55000,
        priceText: "Rp 55.000",
      },
      {
        id: "stick-2-pack",
        label: "2 Pack",
        price: 100000,
        priceText: "Rp 100.000",
        savings: 10000,
        note: "Hemat Rp 10.000",
        noteTone: "savings",
      },
      {
        id: "stick-dus",
        label: "1 Dus",
        price: 200000,
        priceText: "Rp 200.000",
        note: "Harga Dus",
        noteTone: "wholesale",
      },
    ],
  },
  {
    id: "uht-milk-250ml",
    category: "cimory",
    name: "UHT Milk 250ml",
    subtitle: "Susu UHT Cimory 250ml kemasan dus isi 24 pcs dengan 12 pilihan rasa lengkap.",
    badge: "Dus 24 Pcs",
    badgeTone: "fresh",
    variants: [
      "Chocolate",
      "Matcha",
      "Cashew",
      "Bebas Laktosa",
      "Marie regal",
      "Choco malt",
      "Strawberry",
      "Hazelnut",
      "Chocolate tiramisu",
      "Blueberry",
      "Almond",
      "Salted Caramel",
    ],
    image: "/images/client-uht-milk.jpg",
    imageAlt: "Cimory UHT Milk 250ml",
    imageBgClass: "bg-[#EDF6FD]",
    tiers: [
      {
        id: "uht-dus-24",
        label: "1 Dus (24 pcs)",
        price: 135000,
        priceText: "Rp 135.000",
        note: "Harga Dus",
        noteTone: "wholesale",
      },
    ],
  },
  {
    id: "yogurt-squeeze-120gr",
    category: "cimory",
    name: "Yogurt Squeeze 120gr",
    subtitle: "Kemasan pouch praktis 120gr dalam 1 dus isi 24 pcs — pilihan rasa terlengkap.",
    badge: "Dus 24 Pcs",
    badgeTone: "fresh",
    variants: [
      "Original",
      "Honey",
      "Brown Sugar",
      "Strawberry",
      "Aloe Vera",
      "Taro",
      "Blueberry",
      "Black Sticky Rice",
      "Thai Tea",
      "Peach",
      "Mango Sticky Rice",
    ],
    image: "/images/client-yogurt-squeeze.jpg",
    imageAlt: "Cimory Yogurt Squeeze 120gr",
    imageBgClass: "bg-[#EDF6FD]",
    tiers: [
      {
        id: "squeeze-dus-24",
        label: "1 Dus (24 pcs)",
        price: 195000,
        priceText: "Rp 195.000",
        note: "Harga Dus",
        noteTone: "wholesale",
      },
    ],
  },
  {
    id: "mini-yogurt-65ml",
    category: "cimory",
    name: "Mini Yogurt 65ml",
    subtitle: "Botol mini 65ml yang praktis untuk anak-anak — tersedia varian Strawberry & Blueberry.",
    badge: "Tanya Harga",
    badgeTone: "fresh",
    variants: ["Strawberry", "Blueberry"],
    image: "/images/client-mini-yogurt.jpg",
    imageAlt: "Cimory Mini Yogurt 65ml",
    imageBgClass: "bg-[#EDF6FD]",
    tiers: [],
    priceInquiryNote:
      "Cek harga & ketersediaan stok terbaru langsung dengan Admin via WhatsApp.",
  },
  {
    id: "yogurt-drink-240ml",
    category: "cimory",
    name: "Yogurt Drink 240ml",
    subtitle: "Minuman yogurt botol 240ml kemasan dus isi 24 pcs dengan 11 pilihan rasa buah segar.",
    badge: "Dus 24 Pcs",
    badgeTone: "fresh",
    variants: [
      "Original",
      "Mango",
      "Tropical Fruit",
      "Strawberry",
      "Lychee",
      "Banana",
      "Blueberry",
      "Mixfruit",
      "Aloe Vera",
      "Grape",
      "Mixed berry",
    ],
    image: "/images/client-yogurt-drink.jpg",
    imageAlt: "Cimory Yogurt Drink 240ml",
    imageBgClass: "bg-[#EDF6FD]",
    tiers: [
      {
        id: "drink-dus-24",
        label: "1 Dus (24 pcs)",
        price: 160000,
        priceText: "Rp 160.000",
        note: "Harga Dus",
        noteTone: "wholesale",
      },
    ],
  },
  {
    id: "sosis-kanzler-singles",
    category: "kanzler",
    name: "Sosis Kanzler Singles",
    subtitle: "Sosis Kanzler siap santap — tersedia paket ecer per pack, 5 pack, hingga harga 1 dus.",
    badge: "Best Seller",
    badgeTone: "best",
    variants: ["Original", "Hot", "Gochujang", "Keju", "Mini"],
    image: "/images/client-sosis-kanzler.jpg",
    imageAlt: "Sosis Kanzler Singles berbagai varian",
    imageBgClass: "bg-[#F6F1EA]",
    tiers: [
      {
        id: "sosis-pack",
        label: "1 Pack",
        price: 84000,
        priceText: "Rp 84.000",
      },
      {
        id: "sosis-5-pack",
        label: "5 Pack",
        price: 415000,
        priceText: "Rp 415.000",
        savings: 5000,
        note: "Hemat Rp 5.000",
        noteTone: "savings",
      },
      {
        id: "sosis-dus",
        label: "1 Dus",
        price: 820000,
        priceText: "Rp 820.000",
        note: "Harga Dus",
        noteTone: "wholesale",
      },
    ],
  },
  {
    id: "bakso-kanzler-singles",
    category: "kanzler",
    name: "Bakso Kanzler Singles",
    subtitle: "Bakso Kanzler siap santap — tersedia varian Original, Keju, dan Hot.",
    badge: "Tanya Harga",
    badgeTone: "best",
    variants: ["Original", "Keju", "Hot"],
    image: "/images/client-bakso-kanzler.jpg",
    imageAlt: "Bakso Kanzler Singles Original, Keju, dan Hot",
    imageBgClass: "bg-[#F6F1EA]",
    tiers: [],
    priceInquiryNote:
      "Cek harga & ketersediaan stok terbaru langsung dengan Admin via WhatsApp.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Ibu Ratna Sari",
    initials: "RS",
    role: "Ibu Rumah Tangga",
    area: "Cilangkap, Depok",
    quote:
      "Langganan ambil Yogurt Stick & UHT Milk 250ml di sini. Expired selalu panjang, dikirim pakai ojol masih dingin segar, harganya ramah banget di kantong.",
  },
  {
    id: "t2",
    name: "Mas Hendra Wijaya",
    initials: "HW",
    role: "Pemilik Warung & Frozen",
    area: "Tapos, Depok",
    quote:
      "Ambil dus-dusan Yogurt Drink 240ml dan Sosis Kanzler Singles setiap minggu. Adminnya fast respon di WA dan bisa langsung ambil di tempat atau COD.",
  },
  {
    id: "t3",
    name: "Mba Dinda Amelia",
    initials: "DA",
    role: "Reseller Rumahan",
    area: "Jatijajar, Depok",
    quote:
      "Enaknya belanja di Hasanah Karimah Store pilihan varian Cimory dan Kanzler Singles lengkap. Pengemasan rapi dan pengiriman cepat area Depok.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Apakah stok varian rasa selalu lengkap sesuai daftar katalog?",
    answer:
      "Stok kami di-update setiap hari. Anda bisa pilih varian yang diinginkan di katalog lalu klik Pesan via WA atau Keranjang untuk konfirmasi ketersediaan varian hari ini dengan admin.",
  },
  {
    id: "faq-2",
    question: "Apakah produk dijamin original dan aman dikirim dalam kondisi dingin?",
    answer:
      "100% produk original langsung dari distributor resmi Cimory & Kanzler dengan masa kedaluwarsa panjang. Pengiriman area Depok menggunakan Ojol Instan/Sameday atau kurir COD kami sehingga produk tetap segar.",
  },
  {
    id: "faq-3",
    question: "Area mana saja yang bisa COD atau kirim cepat via Ojol?",
    answer:
      "Kami melayani COD & kirim cepat area Cilangkap, Tapos, Jatijajar, Cimanggis, Sukmajaya, hingga Cibinong dan seluruh wilayah Kota Depok. Anda juga bisa datang langsung ke toko di Kp. Nyencle.",
  },
  {
    id: "faq-4",
    question: "Bagaimana cara cek harga untuk produk yang bertanda Tanya Harga?",
    answer:
      "Untuk Mini Yogurt 65ml dan Bakso Kanzler Singles, cukup pilih varian yang Anda mau lalu klik tombol Tanya Harga via WhatsApp. Pesan akan terisi otomatis dan admin langsung membalas info harga & stok terbarunya.",
  },
  {
    id: "faq-5",
    question: "Metode pembayaran apa saja yang tersedia?",
    answer:
      "Anda bisa bayar via Transfer Bank, QRIS / E-Wallet, COD (bayar di tempat untuk area Depok tertentu), atau checkout aman melalui toko resmi Shopee kami.",
  },
];

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function buildWhatsappOrderUrl(
  productName: string,
  tier?: PriceTier,
  variant?: string,
  adminUrl: string = STORE_INFO.whatsappPrimaryUrl
): string {
  const variantText = variant ? ` [Varian: ${variant}]` : "";
  const message = tier
    ? `Halo Hasanah Karimah Store, saya mau pesan ${productName}${variantText} - ${tier.label} (${tier.priceText}). Apakah stok ready?`
    : `Halo Hasanah Karimah Store, saya mau tanya harga dan ketersediaan stok ${productName}${variantText}.`;
  return `${adminUrl}?text=${encodeURIComponent(message)}`;
}
