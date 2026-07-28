export interface Room {
  slug: string;
  name: string;
  price: number;
  priceShort: number;
  size: number;
  capacity: string;
  beds: string;
  baths: number;
  image: string;
  gallery: string[];
  description: string;
  facilities: string[];
  videoUrl?: string;
}

export const rooms: Room[] = [
  {
    slug: "camera-dubla-tip-b",
    name: "Camera Dublă Tip B",
    price: 190,
    priceShort: 150,
    size: 16,
    capacity: "2 persoane",
    beds: "1 pat dublu",
    baths: 1,
    image: "/images/maxnightdreams/camera-dubla-b/1.jpg",
    gallery: [
      "/images/maxnightdreams/camera-dubla-b/1.jpg",
      "/images/maxnightdreams/camera-dubla-b/2.jpg",
      "/images/maxnightdreams/camera-dubla-b/3.jpg",
      "/images/maxnightdreams/camera-dubla-b/4.jpg",
      "/images/maxnightdreams/camera-dubla-b/5.jpg",
      "/images/maxnightdreams/camera-dubla-b/6.jpg",
      "/images/maxnightdreams/camera-dubla-b/7.jpg",
      "/images/maxnightdreams/camera-dubla-b/8.jpg",
      "/images/maxnightdreams/camera-dubla-b/9.jpg",
      "/images/maxnightdreams/camera-dubla-b/10.jpg",
      "/images/maxnightdreams/camera-dubla-b/11.jpg",
      "/images/maxnightdreams/camera-dubla-b/12.jpg",
      "/images/maxnightdreams/camera-dubla-b/13.jpg",
      "/images/maxnightdreams/camera-dubla-b/14.jpg",
      "/images/maxnightdreams/camera-dubla-b/15.jpg",
      "/images/maxnightdreams/camera-dubla-b/16.jpg",
      "/images/maxnightdreams/camera-dubla-b/17.jpg",
      "/images/maxnightdreams/camera-dubla-b/18.jpg",
      "/images/maxnightdreams/camera-dubla-b/19.jpg",
      "/images/maxnightdreams/camera-dubla-b/20.jpg",
      "/images/maxnightdreams/camera-dubla-b/21.jpg",
      "/images/maxnightdreams/camera-dubla-b/22.jpg",
      "/images/maxnightdreams/camera-dubla-b/23.jpg",
    ],
    description:
      "Camera Dublă Tip B oferă un spațiu confortabil și modern, ideal pentru sejururi scurte sau de lungă durată. Dotată cu toate facilitățile necesare pentru o ședere plăcută în București.\n\nCamera dispune de pat dublu, frigider, TV, aer condiționat, dulap, duș și cafetieră (capsule incluse). WiFi gratuit în toate camerele.",
    facilities: [
      "Pat dublu",
      "Frigider",
      "TV",
      "Aer condiționat",
      "Dulap",
      "Duș",
      "Cafetieră (capsule incluse)",
      "WiFi gratuit",
    ],
    videoUrl: "/videos/maxnightdreams/camera-dubla-b.mp4",
  },
  {
    slug: "camera-dubla-tip-a",
    name: "Camera Dublă Tip A",
    price: 210,
    priceShort: 160,
    size: 18,
    capacity: "2 persoane",
    beds: "1 pat dublu",
    baths: 1,
    image: "/images/maxnightdreams/camera-dubla-a/1.jpg",
    gallery: [
      "/images/maxnightdreams/camera-dubla-a/1.jpg",
      "/images/maxnightdreams/camera-dubla-a/2.jpg",
      "/images/maxnightdreams/camera-dubla-a/3.jpg",
      "/images/maxnightdreams/camera-dubla-a/4.jpg",
      "/images/maxnightdreams/camera-dubla-a/5.jpg",
      "/images/maxnightdreams/camera-dubla-a/6.jpg",
      "/images/maxnightdreams/camera-dubla-a/7.jpg",
      "/images/maxnightdreams/camera-dubla-a/8.jpg",
      "/images/maxnightdreams/camera-dubla-a/9.jpg",
      "/images/maxnightdreams/camera-dubla-a/10.jpg",
      "/images/maxnightdreams/camera-dubla-a/11.jpg",
      "/images/maxnightdreams/camera-dubla-a/12.jpg",
      "/images/maxnightdreams/camera-dubla-a/13.jpg",
      "/images/maxnightdreams/camera-dubla-a/14.jpg",
    ],
    description:
      "Camera Dublă Tip A este superioară, cu un design modern și dotări premium. Spațioasă și luminoasă, oferă confort sporit pentru călătorii de afaceri sau city break.\n\nCamera dispune de pat dublu, frigider, TV, aer condiționat, dulap, duș și cafetieră (capsule incluse). WiFi gratuit în toate camerele.",
    facilities: [
      "Pat dublu",
      "Frigider",
      "TV",
      "Aer condiționat",
      "Dulap",
      "Duș",
      "Cafetieră (capsule incluse)",
      "WiFi gratuit",
    ],
    videoUrl: "/videos/maxnightdreams/camera-dubla-a.mp4",
  },
  {
    slug: "studio-cu-bucatarie",
    name: "Studio cu Bucătărie",
    price: 390,
    priceShort: 200,
    size: 30,
    capacity: "2-3 persoane",
    beds: "1 pat dublu + canapea",
    baths: 1,
    image: "/images/maxnightdreams/studio/1.jpg",
    gallery: [
      "/images/maxnightdreams/studio/1.jpg",
      "/images/maxnightdreams/studio/2.jpg",
      "/images/maxnightdreams/studio/3.jpg",
      "/images/maxnightdreams/studio/4.jpg",
      "/images/maxnightdreams/studio/5.jpg",
      "/images/maxnightdreams/studio/6.jpg",
      "/images/maxnightdreams/studio/7.jpg",
    ],
    description:
      "Studio cu bucătărie complet utilată, ideal pentru sejururi mai lungi sau familii. Spațiu generos cu zonă de living, dormitor și bucătărie independentă. Perfect pentru o experiență de tip home-away-from-home în București.\n\nDispune de pat dublu, bucătărie complet utilată, frigider, TV, aer condiționat, dulap, duș și cafetieră (capsule incluse). WiFi gratuit.",
    facilities: [
      "Pat dublu",
      "Bucătărie complet utilată",
      "Frigider",
      "TV",
      "Aer condiționat",
      "Dulap",
      "Duș",
      "Cafetieră (capsule incluse)",
      "WiFi gratuit",
    ],
    videoUrl: "/videos/maxnightdreams/studio-bucatarie.mp4",
  },
];

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((r) => r.slug === slug);
}

export const facilities = [
  { icon: "wifi", label: "WiFi gratuit", desc: "Internet de mare viteză în toate camerele" },
  { icon: "car", label: "Parcare privată", desc: "Parcare gratuită pentru oaspeți" },
  { icon: "cleaning", label: "Curățenie zilnică", desc: "Serviciu de curățenie inclus" },
  { icon: "ac", label: "Aer condiționat", desc: "AC în toate camerele (20 lei/noapte)" },
  { icon: "luggage", label: "Depozitare bagaje", desc: "100 lei/sejur" },
  { icon: "transfer", label: "Transfer aeroport", desc: "Serviciu de transfer 200 lei" },
  { icon: "kitchen", label: "Cafetieră", desc: "Capsule incluse în toate camerele" },
  { icon: "tv", label: "TV", desc: "Televizor în fiecare cameră" },
];

export const reviews = [
  { name: "Andrei M.", rating: 5, text: "Locație curată și modernă, foarte bine poziționată în București. Personalul este amabil și receptiv. Recomand!", date: "August 2025" },
  { name: "Maria P.", rating: 5, text: "Studio-ul cu bucătărie este perfect pentru sejururi mai lungi. Curat, confortabil, cu toate dotările necesare.", date: "Iulie 2025" },
  { name: "Florin D.", rating: 4, text: "Raport calitate-preț excelent. Camera dublă Tip A este spațioasă și modernă. Parcare gratuită un mare plus!", date: "August 2025" },
];

export interface GalleryImage {
  src: string;
  category: "camere" | "exterior" | "facilitati";
  title: string;
}

export const galleryImages: GalleryImage[] = [
  // Camera Dubla Tip B (23 imagini)
  { src: "/images/maxnightdreams/camera-dubla-b/1.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/2.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/3.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/4.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/5.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/6.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/7.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/8.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/9.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/10.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/11.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/12.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/13.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/14.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/15.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/16.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/17.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/18.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/19.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/20.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/21.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/22.jpg", category: "camere", title: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/camera-dubla-b/23.jpg", category: "camere", title: "Camera Dublă Tip B" },
  // Camera Dubla Tip A (14 imagini)
  { src: "/images/maxnightdreams/camera-dubla-a/1.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/2.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/3.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/4.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/5.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/6.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/7.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/8.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/9.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/10.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/11.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/12.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/13.jpg", category: "camere", title: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-a/14.jpg", category: "camere", title: "Camera Dublă Tip A" },
  // Studio (7 imagini)
  { src: "/images/maxnightdreams/studio/1.jpg", category: "camere", title: "Studio cu Bucătărie" },
  { src: "/images/maxnightdreams/studio/2.jpg", category: "camere", title: "Studio cu Bucătărie" },
  { src: "/images/maxnightdreams/studio/3.jpg", category: "camere", title: "Studio cu Bucătărie" },
  { src: "/images/maxnightdreams/studio/4.jpg", category: "camere", title: "Studio cu Bucătărie" },
  { src: "/images/maxnightdreams/studio/5.jpg", category: "camere", title: "Studio cu Bucătărie" },
  { src: "/images/maxnightdreams/studio/6.jpg", category: "camere", title: "Studio cu Bucătărie" },
  { src: "/images/maxnightdreams/studio/7.jpg", category: "camere", title: "Studio cu Bucătărie" },
];

export const sliderImages = [
  { src: "/images/maxnightdreams/camera-dubla-a/1.jpg", alt: "Camera Dublă Tip A" },
  { src: "/images/maxnightdreams/camera-dubla-b/1.jpg", alt: "Camera Dublă Tip B" },
  { src: "/images/maxnightdreams/studio/1.jpg", alt: "Studio cu Bucătărie" },
];
