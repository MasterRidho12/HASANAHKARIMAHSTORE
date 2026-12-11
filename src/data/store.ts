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
  rating: string;
  soldText: string;
  variants: string[];
  image: string;
  imageAlt: string;
  imageBgClass: string;
  tiers: PriceTier[];
}

export interface BundleItem {
  id: string;
  name: string;
  tag: string;
  description: string;
  contents: string[];
  originalPrice: number;
  price: number;
  savings: number;
  highlight?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  area: string;
  quote: string;
  ordered: string;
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
  { id: "paket-hemat", label: "Paket Hemat", href: "#paket-hemat" },
  { id: "keunggulan", label: "Keunggulan", href: "#keunggulan" },
  { id: "testimoni", label: "Testimoni", href: "#testimoni" },
  { id: "lokasi", label: "Lokasi", href: "#lokasi" },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "cimory-yogurt-stick",
    category: "cimory",
    name: "Cimory Yogurt Stick (All Varian)",
    subtitle:
      "Yogurt stik dingin favorit anak & keluarga, tekstur creamy segar — bisa pilih atau mix semua rasa.",
    badge: "Terlaris #1",
    badgeTone: "hot",
    rating: "4.9",
    soldText: "1.400+ pack terjual",
    variants: [
      "Mix All Varian",
      "Strawberry",
      "Blueberry",
      "Mango",
      "Peach & Original",
    ],
    image: "/images/product-cimory-sticks.jpg",
    imageAlt:
      "Cimory Yogurt Stick semua varian rasa dengan percikan susu segar",
    imageBgClass: "bg-[#E9F4FC]",
    tiers: [
      {
        id: "cimory-1-pack",
        label: "1 Pack (25 pcs)",
        price: 55000,
        priceText: "Rp 55.000",
      },
      {
        id: "cimory-2-pack",
        label: "2 Pack",
        price: 105000,
        priceText: "Rp 105.000",
        savings: 5000,
        note: "Hemat Rp 5.000",
        noteTone: "savings",
      },
      {
        id: "cimory-1-dus",
        label: "1 Dus (4 Pack)",
        price: 205000,
        priceText: "Rp 205.000",
        savings: 15000,
        note: "Harga Grosir",
        noteTone: "wholesale",
      },
    ],
  },
  {
    id: "kanzler-sosis",
    category: "kanzler",
    name: "Kanzler Sosis (Singles / Pack)",
    subtitle:
      "Sosis premium daging padat juicy siap santap atau panggang — praktis untuk bekal, camilan, dan jualan.",
    badge: "Best Seller",
    badgeTone: "best",
    rating: "4.9",
    soldText: "1.100+ pack terjual",
    variants: ["Mix Best Seller", "Original", "Keju", "Hot", "Mini"],
    image: "/images/product-kanzler-sosis.jpg",
    imageAlt: "Kanzler Sosis Singles dan Cocktail kemasan rapi",
    imageBgClass: "bg-[#F3EFEA]",
    tiers: [
      {
        id: "kanzler-1-pack",
        label: "1 Pack (12 pcs)",
        price: 90000,
        priceText: "Rp 90.000",
      },
      {
        id: "kanzler-2-pack",
        label: "2 Pack",
        price: 175000,
        priceText: "Rp 175.000",
        savings: 5000,
        note: "Hemat Rp 5.000",
        noteTone: "savings",
      },
      {
        id: "kanzler-4-pack",
        label: "4 Pack",
        price: 340000,
        priceText: "Rp 340.000",
        savings: 20000,
        note: "Hemat Rp 20.000",
        noteTone: "savings",
      },
      {
        id: "kanzler-1-dus",
        label: "1 Dus (10 Pack)",
        price: 830000,
        priceText: "Rp 830.000",
        savings: 70000,
        note: "Harga Grosir",
        noteTone: "wholesale",
      },
    ],
  },
  {
    id: "cimory-yogurt-squeeze",
    category: "cimory",
    name: "Cimory Yogurt Squeeze 120g",
    subtitle:
      "Kemasan pouch praktis tinggal hisap, kaya probiotik & lembut di lidah — cocok untuk sarapan dan bekal.",
    badge: "Favorit Keluarga",
    badgeTone: "fresh",
    rating: "4.9",
    soldText: "780+ paket terjual",
    variants: [
      "Mix All Varian",
      "Strawberry",
      "Blueberry",
      "Original",
      "Peach & Honey",
    ],
    image: "/images/product-cimory-squeeze.jpg",
    imageAlt: "Cimory Yogurt Squeeze 120g berbagai varian rasa",
    imageBgClass: "bg-[#E9F4FC]",
    tiers: [
      {
        id: "squeeze-6-pcs",
        label: "6 Pcs (Mix Rasa)",
        price: 54000,
        priceText: "Rp 54.000",
      },
      {
        id: "squeeze-12-pcs",
        label: "12 Pcs (1 Lusin)",
        price: 102000,
        priceText: "Rp 102.000",
        savings: 6000,
        note: "Hemat Rp 6.000",
        noteTone: "savings",
      },
      {
        id: "squeeze-1-dus",
        label: "1 Dus (24 Pcs)",
        price: 198000,
        priceText: "Rp 198.000",
        savings: 18000,
        note: "Harga Grosir",
        noteTone: "wholesale",
      },
    ],
  },
  {
    id: "cimory-uht-milk",
    category: "cimory",
    name: "Cimory UHT Milk 250ml",
    subtitle:
      "Susu segar UHT pilihan dengan rasa creamy kaya nutrisi — stok wajib di kulkas dan laris dijual kembali.",
    badge: "Stok Fresh",
    badgeTone: "fresh",
    rating: "4.8",
    soldText: "920+ dus terjual",
    variants: [
      "Mix Favorit",
      "Cokelat",
      "Matcha",
      "Marie Biscuit",
      "Strawberry & Almond",
    ],
    image: "/images/product-cimory-uht.jpg",
    imageAlt: "Cimory UHT Milk 250ml berbagai varian rasa",
    imageBgClass: "bg-[#E9F4FC]",
    tiers: [
      {
        id: "uht-6-kotak",
        label: "6 Kotak (Mix Rasa)",
        price: 36000,
        priceText: "Rp 36.000",
      },
      {
        id: "uht-12-kotak",
        label: "12 Kotak",
        price: 69000,
        priceText: "Rp 69.000",
        savings: 3000,
        note: "Hemat Rp 3.000",
        noteTone: "savings",
      },
      {
        id: "uht-1-dus",
        label: "1 Dus (24 Kotak)",
        price: 132000,
        priceText: "Rp 132.000",
        savings: 12000,
        note: "Harga Grosir",
        noteTone: "wholesale",
      },
    ],
  },
  {
    id: "kanzler-crispy-nugget",
    category: "kanzler",
    name: "Kanzler Crispy Chicken Nugget (450g)",
    subtitle:
      "Nugget ayam extra crispy dengan bubble crumb renyah di luar dan daging ayam tebal juicy di dalam.",
    badge: "Extra Crispy",
    badgeTone: "hot",
    rating: "5.0",
    soldText: "850+ pack terjual",
    variants: ["Original Crispy", "Stick Crispy", "Spicy Crispy"],
    image: "/images/product-kanzler-nugget.jpg",
    imageAlt: "Kanzler Crispy Chicken Nugget 450g kemasan dan sajian renyah",
    imageBgClass: "bg-[#F5F0E8]",
    tiers: [
      {
        id: "nugget-1-pack",
        label: "1 Pack (450g)",
        price: 47000,
        priceText: "Rp 47.000",
      },
      {
        id: "nugget-2-pack",
        label: "2 Pack",
        price: 91000,
        priceText: "Rp 91.000",
        savings: 3000,
        note: "Hemat Rp 3.000",
        noteTone: "savings",
      },
      {
        id: "nugget-1-dus",
        label: "1 Dus (10 Pack)",
        price: 440000,
        priceText: "Rp 440.000",
        savings: 30000,
        note: "Harga Grosir",
        noteTone: "wholesale",
      },
    ],
  },
  {
    id: "kanzler-bakso-singles",
    category: "kanzler",
    name: "Kanzler Bakso Singles (Isi 12)",
    subtitle:
      "Bakso sapi premium siap makan tanpa perlu dimasak, kenyal berdaging — nikmat langsung santap atau topping mie.",
    badge: "Lauk Praktis",
    badgeTone: "best",
    rating: "4.9",
    soldText: "640+ pack terjual",
    variants: ["Mix Ori & Keju", "Original", "Keju", "Hot"],
    image: "/images/product-kanzler-bakso.jpg",
    imageAlt: "Kanzler Bakso Singles siap santap dengan daging sapi pilihan",
    imageBgClass: "bg-[#F5F0E8]",
    tiers: [
      {
        id: "bakso-1-pack",
        label: "1 Pack (12 pcs)",
        price: 88000,
        priceText: "Rp 88.000",
      },
      {
        id: "bakso-2-pack",
        label: "2 Pack",
        price: 171000,
        priceText: "Rp 171.000",
        savings: 5000,
        note: "Hemat Rp 5.000",
        noteTone: "savings",
      },
      {
        id: "bakso-1-dus",
        label: "1 Dus (10 Pack)",
        price: 815000,
        priceText: "Rp 815.000",
        savings: 65000,
        note: "Harga Grosir",
        noteTone: "wholesale",
      },
    ],
  },
];

export const BUNDLES: BundleItem[] = [
  {
    id: "bundle-keluarga",
    name: "Paket Stok Kulkas Keluarga",
    tag: "Paling Diminati",
    description:
      "Kombinasi camilan sehat & lauk praktis untuk stok mingguan di rumah.",
    contents: [
      "1 Pack Cimory Yogurt Stick (25 pcs, Mix Varian)",
      "1 Pack Kanzler Sosis Singles (12 pcs)",
      "1 Pack Kanzler Crispy Chicken Nugget (450g)",
    ],
    originalPrice: 192000,
    price: 182000,
    savings: 10000,
    highlight: true,
  },
  {
    id: "bundle-reseller",
    name: "Paket Usaha & Mitra Warung",
    tag: "Cocok Reseller",
    description:
      "Modal ringan dengan margin menarik untuk warung, kantin, dan reseller rumahan.",
    contents: [
      "1 Dus Cimory Yogurt Stick (4 Pack / 100 pcs)",
      "1 Dus Cimory UHT Milk 250ml (24 Kotak)",
      "2 Pack Kanzler Sosis Singles (24 pcs)",
    ],
    originalPrice: 512000,
    price: 495000,
    savings: 17000,
  },
  {
    id: "bundle-bekal",
    name: "Paket Bekal Anak & Camilan",
    tag: "Favorit Bunda",
    description:
      "Serba Cimory segar untuk bekal sekolah anak yang praktis dan bergizi.",
    contents: [
      "1 Pack Cimory Yogurt Stick (25 pcs)",
      "6 Pcs Cimory Yogurt Squeeze 120g (Mix)",
      "6 Kotak Cimory UHT Milk 250ml (Mix)",
    ],
    originalPrice: 145000,
    price: 138000,
    savings: 7000,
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
      "Langganan ambil Cimory Yogurt Stick & Kanzler Nugget di sini. Expired selalu panjang, dikirim pakai ojol masih dingin segar, harganya jauh lebih hemat dari minimarket!",
    ordered: "Paket Stok Kulkas Keluarga",
  },
  {
    id: "t2",
    name: "Mas Hendra Wijaya",
    initials: "HW",
    role: "Pemilik Warung & Frozen",
    area: "Tapos, Depok",
    quote:
      "Ambil grosiran 1 dus Cimory dan Kanzler Sosis setiap minggu. Adminnya ramah banget, fast respon di WA, stok varian lengkap dan bisa langsung ambil di tempat atau COD.",
    ordered: "1 Dus Cimory Stick + 2 Pack Kanzler",
  },
  {
    id: "t3",
    name: "Mba Dinda Amelia",
    initials: "DA",
    role: "Reseller Rumahan",
    area: "Jatijajar, Depok",
    quote:
      "Enaknya belanja di Hasanah Karimah Store bisa campur varian rasa sesuai pesanan pelanggan saya. Pengemasan rapi banget dan pengiriman cepat area Depok.",
    ordered: "Paket Usaha & Mitra Warung",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Apakah pembelian 1 pack atau 1 dus bisa campur varian rasa?",
    answer:
      "Bisa banget! Anda bebas memilih satu rasa favorit atau campur (mix) semua varian rasa yang ready stok hari ini. Cukup pilih opsi varian di katalog atau tulis catatan saat kirim pesanan ke WhatsApp.",
  },
  {
    id: "faq-2",
    question: "Apakah produk dijamin original dan aman dikirim dalam kondisi dingin?",
    answer:
      "100% produk original langsung dari distributor resmi Cimory & Kanzler dengan masa kedaluwarsa panjang. Pengiriman area Depok menggunakan Ojol Instan/Sameday atau kurir COD kami sehingga produk tetap segar sampai di rumah.",
  },
  {
    id: "faq-3",
    question: "Area mana saja yang bisa COD atau kirim cepat via Ojol?",
    answer:
      "Kami melayani COD & kirim cepat area Cilangkap, Tapos, Jatijajar, Cimanggis, Sukmajaya, hingga Cibinong dan seluruh wilayah Kota Depok. Anda juga bisa datang langsung ke alamat toko kami di Kp. Nyencle.",
  },
  {
    id: "faq-4",
    question: "Apakah melayani reseller warung, kantin, atau pembelian partai besar?",
    answer:
      "Ya, kami sangat terbuka untuk mitra reseller, warung, kantin sekolah, maupun kebutuhan acara. Tersedia harga grosir khusus mulai dari pembelian 2 pack hingga per dus — makin banyak makin hemat!",
  },
  {
    id: "faq-5",
    question: "Metode pembayaran apa saja yang tersedia?",
    answer:
      "Anda bisa bayar via Transfer Bank, QRIS / E-Wallet, COD (bayar di tempat untuk area Depok tertentu), atau checkout aman menggunakan metode pembayaran di toko resmi Shopee kami.",
  },
];

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function buildWhatsappOrderUrl(
  productName: string,
  tier: PriceTier,
  variant?: string,
  adminUrl: string = STORE_INFO.whatsappPrimaryUrl
): string {
  const variantText = variant ? ` [Varian: ${variant}]` : "";
  const message = `Halo Hasanah Karimah Store, saya mau pesan ${productName}${variantText} - ${tier.label} (${tier.priceText}). Apakah stok ready?`;
  return `${adminUrl}?text=${encodeURIComponent(message)}`;
}

export function buildBundleWhatsappUrl(
  bundle: BundleItem,
  adminUrl: string = STORE_INFO.whatsappPrimaryUrl
): string {
  const message = `Halo Hasanah Karimah Store, saya mau pesan *${bundle.name}* (${formatRupiah(bundle.price)} - Hemat ${formatRupiah(bundle.savings)}). Apakah stok ready hari ini?`;
  return `${adminUrl}?text=${encodeURIComponent(message)}`;
}
