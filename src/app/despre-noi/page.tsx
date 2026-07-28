import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/lib/data";
import Reveal from "@/components/Reveal";
import FAQ from "@/components/FAQ";
import DespreSlider from "@/components/DespreSlider";

export const metadata = {
  title: "Despre Noi — Max Night Dreams București",
  description:
    "Max Night Dreams — cazare de lux în București, acreditat 3 stele de Ministerul Turismului. Camere moderne, WiFi gratuit, parcare privată.",
};

export default function DespreNoiPage() {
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
          <div className="relative z-10 max-w-5xl mx-auto px-6">
            <h1 className="font-display text-5xl font-bold text-cream mb-4">
              Despre Noi
            </h1>
            <p className="text-muted text-lg">Max Night Dreams · București</p>
            <div className="w-24 h-px gold-line mx-auto mt-6" />
          </div>
        </div>

      <div className="max-w-5xl mx-auto px-6">

        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-12">
            <DespreSlider />
            <div className="space-y-6 text-cream/80 leading-relaxed">
              <p className="text-lg">
                MaxNightDreams este o locație dedicată oferirii celor mai bune
                opțiuni de cazare pentru călătorii din București. Ne specializăm
                în oferirea unor experiențe de cazare unice și memorabile, cu
                camere moderne, confortabile și dotări de calitate.
              </p>
              <p>
                Acreditat cu 3 stele din anul 2025 de către Ministerul Economiei,
                Digitalizării, Antreprenoriatului și Turismului, oferim servicii
                profesionale de cazare cu WiFi gratuit, parcare privată, curățenie
                zilnică și transfer către aeroport.
              </p>
              <p>
                Situați în Sector 5, pe Strada Dantelei nr. 36A, oferim acces
                ușor la principalele atracții din București, cu transport public
                în apropiere și parcare gratuită pentru oaspeți.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-night-light border border-border-dark p-6 text-center card-hover">
              <div className="text-3xl mb-3">📶</div>
              <h3 className="text-cream font-semibold mb-2">WiFi gratuit</h3>
              <p className="text-muted text-sm">
                Internet de mare viteză în toate camerele
              </p>
            </div>
            <div className="bg-night-light border border-border-dark p-6 text-center card-hover">
              <div className="text-3xl mb-3">🚗</div>
              <h3 className="text-cream font-semibold mb-2">Parcare privată</h3>
              <p className="text-muted text-sm">
                Parcare gratuită pentru toți oaspeții noștri
              </p>
            </div>
            <div className="bg-night-light border border-border-dark p-6 text-center card-hover">
              <div className="text-3xl mb-3">⭐</div>
              <h3 className="text-cream font-semibold mb-2">Acreditat 3 stele</h3>
              <p className="text-muted text-sm">
                Certificat de Ministerul Turismului din 2025
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-night-light border border-border-dark p-6 text-center">
              <p className="font-display text-3xl font-bold text-gold">3</p>
              <p className="text-muted text-xs uppercase tracking-wider mt-1">Tipuri camere</p>
            </div>
            <div className="bg-night-light border border-border-dark p-6 text-center">
              <p className="font-display text-3xl font-bold text-gold">WiFi</p>
              <p className="text-muted text-xs uppercase tracking-wider mt-1">Gratuit</p>
            </div>
            <div className="bg-night-light border border-border-dark p-6 text-center">
              <p className="font-display text-3xl font-bold text-gold">24/7</p>
              <p className="text-muted text-xs uppercase tracking-wider mt-1">Recepție</p>
            </div>
            <div className="bg-night-light border border-border-dark p-6 text-center">
              <p className="font-display text-3xl font-bold text-gold">3★</p>
              <p className="text-muted text-xs uppercase tracking-wider mt-1">Acreditare</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-12">
            <h2 className="font-display text-3xl font-bold text-cream mb-6 text-center">
              De ce să ne alegi
            </h2>
            <div className="w-24 h-px gold-line mx-auto mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-night-light border border-border-dark p-6 flex gap-4">
                <div className="text-2xl shrink-0">📍</div>
                <div>
                  <h3 className="text-cream font-semibold mb-1">Locație excelentă</h3>
                  <p className="text-muted text-sm leading-relaxed">
                    Situați în Sector 5, București, cu acces ușor la transport
                    public și principalele atracții din Capitală.
                  </p>
                </div>
              </div>
              <div className="bg-night-light border border-border-dark p-6 flex gap-4">
                <div className="text-2xl shrink-0">🏨</div>
                <div>
                  <h3 className="text-cream font-semibold mb-1">Camere moderne</h3>
                  <p className="text-muted text-sm leading-relaxed">
                    3 tipuri de camere: Dublă Tip B, Dublă Tip A și Studio cu
                    bucătărie, toate dotate cu facilități moderne.
                  </p>
                </div>
              </div>
              <div className="bg-night-light border border-border-dark p-6 flex gap-4">
                <div className="text-2xl shrink-0">🧹</div>
                <div>
                  <h3 className="text-cream font-semibold mb-1">Curățenie zilnică</h3>
                  <p className="text-muted text-sm leading-relaxed">
                    Serviciu de curățenie inclus, pentru o ședere confortabilă
                    și plăcută în orice moment.
                  </p>
                </div>
              </div>
              <div className="bg-night-light border border-border-dark p-6 flex gap-4">
                <div className="text-2xl shrink-0">✈️</div>
                <div>
                  <h3 className="text-cream font-semibold mb-1">Transfer aeroport</h3>
                  <p className="text-muted text-sm leading-relaxed">
                    Serviciu de transfer către aeroport disponibil la cerere,
                    pentru o călătorie fără griji.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-12 p-8 bg-night-light border border-border-dark">
            <h2 className="font-display text-2xl font-bold text-cream mb-4">
              Facilități incluse
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "WiFi gratuit",
                "Parcare privată",
                "Curățenie zilnică",
                "Aer condiționat",
                "Cafetieră (capsule incluse)",
                "TV în fiecare cameră",
                "Frigider",
                "Depozitare bagaje",
                "Transfer aeroport",
                "Recepție 24/7",
                "Bucătărie (Studio)",
                "Plată cu cardul",
              ].map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-cream/80">
                  <span className="text-gold">✦</span>
                  {f}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-16">
            <p className="text-gold text-sm font-semibold uppercase tracking-[0.3em] mb-4 text-center">
              Cazare
            </p>
            <h2 className="font-display text-3xl font-bold text-cream mb-6 text-center">
              Camerele noastre
            </h2>
            <div className="w-24 h-px gold-line mx-auto mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {rooms.map((room, i) => (
                <Reveal key={room.slug} delay={i * 100}>
                  <Link href={`/camere/${room.slug}`} className="group block no-underline">
                    <div className="relative overflow-hidden aspect-4/3 mb-5">
                      <Image
                        src={room.image}
                        alt={room.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-night/80 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <p className="text-gold text-xs font-semibold uppercase tracking-wider">
                          {room.capacity} · {room.price} lei/noapte
                        </p>
                      </div>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-cream mb-2 group-hover:text-gold transition-colors">
                      {room.name}
                    </h3>
                    <p className="text-muted text-sm mb-4 line-clamp-2">
                      {room.description.split("\n\n")[0]}
                    </p>
                    <span className="text-gold text-sm font-semibold uppercase tracking-wider">
                      Vezi detalii →
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-16">
            <h2 className="font-display text-3xl font-bold text-cream mb-6 text-center">
              Întrebări frecvente
            </h2>
            <div className="w-24 h-px gold-line mx-auto mb-8" />
            <FAQ />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
