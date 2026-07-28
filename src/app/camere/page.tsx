import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/lib/data";
import BookingEngine from "@/components/BookingEngine";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Camere — Max Night Dreams București",
  description:
    "Descoperă camerele noastre: Camera Dublă Tip B, Camera Dublă Tip A și Studio cu Bucătărie. WiFi gratuit, parcare privată, facilități moderne.",
};

export default function RoomsPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="relative text-center mb-12 py-16">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/maxnightdreams/camera-dubla-b/22.jpg"
            alt=""
            fill
            className="object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <h1 className="font-display text-5xl font-bold text-cream mb-4">Camere</h1>
          <p className="text-muted text-lg">Max Night Dreams · București</p>
          <div className="w-24 h-px gold-line mx-auto mt-6" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <BookingEngine />
        </div>

        <div className="space-y-16">
          {rooms.map((room, i) => (
            <Reveal key={room.slug} delay={i * 100}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:[direction:rtl]" : ""}`}>
                <div className="relative aspect-4/3 overflow-hidden group [direction:ltr] bg-black">
                  <video
                    src={room.videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-night/40 to-transparent" />
                </div>
                <div className="[direction:ltr]">
                  <h2 className="font-display text-3xl font-bold text-cream mb-3">
                    {room.name}
                  </h2>
                  <p className="text-gold text-xl font-bold mb-4">
                    De la {room.price} lei<span className="text-muted text-base font-normal">/noapte</span>
                  </p>
                  <p className="text-cream/70 leading-relaxed mb-6">
                    {room.description.split("\n\n")[0]}
                  </p>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-muted text-xs uppercase tracking-wider mb-1">Capacitate</p>
                      <p className="text-cream text-sm">{room.capacity}</p>
                    </div>
                    <div>
                      <p className="text-muted text-xs uppercase tracking-wider mb-1">Suprafață</p>
                      <p className="text-cream text-sm">{room.size} mp²</p>
                    </div>
                    <div>
                      <p className="text-muted text-xs uppercase tracking-wider mb-1">Pat</p>
                      <p className="text-cream text-sm">{room.beds}</p>
                    </div>
                    <div>
                      <p className="text-muted text-xs uppercase tracking-wider mb-1">Băi</p>
                      <p className="text-cream text-sm">{room.baths}</p>
                    </div>
                  </div>
                  <Link
                    href={`/camere/${room.slug}`}
                    className="inline-block px-8 py-4 border border-gold text-gold text-sm font-semibold uppercase tracking-wider no-underline transition-all hover:bg-gold hover:text-night"
                  >
                    Vezi detalii →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
