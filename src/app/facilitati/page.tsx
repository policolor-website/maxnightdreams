import Image from "next/image";
import Link from "next/link";
import { facilities, rooms } from "@/lib/data";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Facilități și Prețuri — Max Night Dreams București",
  description:
    "WiFi gratuit, parcare privată, curățenie zilnică, aer condiționat, transfer aeroport. Lista completă de prețuri pentru camere și servicii.",
};

const iconMap: Record<string, string> = {
  wifi: "📶",
  car: "🚗",
  cleaning: "🧹",
  ac: "❄️",
  luggage: "🧳",
  transfer: "✈️",
  kitchen: "☕",
  tv: "📺",
};

const pricedServices = [
  { name: "Servicii de curățenie în cameră", price: "0 lei", desc: "Servicii de curățenie în cameră asigură un mediu curat și confortabil, transformând orice spațiu într-un loc plăcut." },
  { name: "Parcare privată", price: "0 lei", desc: "Parcarea privată este rezervată exclusiv pentru clienții hotelului." },
  { name: "Acces la internet wireless", price: "0 lei", desc: "Accesul la internet wireless este extrem de util și comod în era tehnologiei moderne." },
  { name: "Depozitare bagaje", price: "100 lei/sejur", desc: "Depozitarea bagajelor este esențială atunci când călătorești, pentru a te asigura că bunurile tale sunt în siguranță." },
  { name: "Servicii de transfer către aeroport", price: "200 lei", desc: "Servicii de transfer către aeroport sunt o opțiune comodă și sigură pentru a ajunge rapid și fără stres la destinația dorită." },
];

export default function FacilitatiPage() {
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
          <h1 className="font-display text-5xl font-bold text-cream mb-4">Facilități și Prețuri</h1>
          <p className="text-muted text-lg">Servicii de calitate pentru o ședere relaxantă</p>
          <div className="w-24 h-px gold-line mx-auto mt-6" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Facilități */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {facilities.map((f, i) => (
            <Reveal key={f.label} delay={i * 80}>
              <div className="card-hover bg-night-light border border-border-dark p-6 text-center h-full">
                <div className="text-3xl mb-3">{iconMap[f.icon] || "✨"}</div>
                <h3 className="text-cream font-semibold text-sm mb-1">{f.label}</h3>
                <p className="text-muted text-xs leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Lista de prețuri - Camere */}
        <Reveal>
          <div className="mb-16">
            <h2 className="font-display text-3xl font-bold text-cream mb-2">Lista de prețuri</h2>
            <p className="text-muted text-sm mb-2">Prețuri pentru camere și apartamente în București</p>
            <p className="text-gold text-sm font-semibold mb-6">
              Check-in: 14:30 · Check-out: 11:00
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border-dark">
                    <th className="text-left py-4 px-4 text-gold text-xs uppercase tracking-wider">Tip cameră</th>
                    <th className="text-right py-4 px-4 text-gold text-xs uppercase tracking-wider">Pe noapte</th>
                    <th className="text-right py-4 px-4 text-gold text-xs uppercase tracking-wider">3 ore</th>
                    <th className="text-right py-4 px-4 text-gold text-xs uppercase tracking-wider">Detalii</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((room) => (
                    <tr key={room.slug} className="border-b border-border-dark hover:bg-night-light transition-colors">
                      <td className="py-4 px-4">
                        <Link href={`/camere/${room.slug}`} className="text-cream hover:text-gold no-underline transition-colors font-medium">
                          {room.name}
                        </Link>
                      </td>
                      <td className="text-right py-4 px-4 text-cream">{room.price} lei</td>
                      <td className="text-right py-4 px-4 text-cream">{room.priceShort} lei</td>
                      <td className="text-right py-4 px-4">
                        <Link href={`/camere/${room.slug}`} className="text-gold text-xs hover:text-gold-light no-underline transition-colors">
                          Vezi →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 space-y-2 text-sm text-muted">
              <p>* Nu este inclusă taxa turistică: 10 lei/noapte/persoană</p>
              <p>* Toate camerele sunt echipate cu aer condiționat — pentru această facilitate se achită separat o taxă de 20 lei/noapte</p>
              <p>* Locația este deschisă din iulie 2025, cu toate dotările noi și prețuri promoționale</p>
            </div>
          </div>
        </Reveal>

        {/* Servicii cu preț */}
        <Reveal>
          <div className="mb-16">
            <h2 className="font-display text-3xl font-bold text-cream mb-6">Servicii suplimentare</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pricedServices.map((s, i) => (
                <Reveal key={s.name} delay={i * 80}>
                  <div className="bg-night-light border border-border-dark p-6 h-full">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-cream font-semibold text-sm">{s.name}</h3>
                      <span className="text-gold font-bold text-sm whitespace-nowrap ml-3">{s.price}</span>
                    </div>
                    <p className="text-muted text-xs leading-relaxed">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Informații utile */}
        <Reveal>
          <div className="p-8 bg-night-light border border-border-dark">
            <h2 className="font-display text-2xl font-bold text-cream mb-4">
              Informații utile
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-cream/80">
              <div>
                <h3 className="text-gold font-semibold mb-2">Check-in / Check-out</h3>
                <p className="text-muted">Check-in: 14:30 (02:30 PM)<br />Check-out: 11:00 AM</p>
              </div>
              <div>
                <h3 className="text-gold font-semibold mb-2">Taxe suplimentare</h3>
                <p className="text-muted">
                  Taxa turistică: 10 lei/noapte/persoană<br />
                  Aer condiționat: 20 lei/noapte<br />
                  Depozitare bagaje: 100 lei/sejur<br />
                  Transfer aeroport: 200 lei
                </p>
              </div>
              <div>
                <h3 className="text-gold font-semibold mb-2">Plată</h3>
                <p className="text-muted">Acceptăm plăți cu cardul și online prin Booking.com</p>
              </div>
              <div>
                <h3 className="text-gold font-semibold mb-2">Acreditare</h3>
                <p className="text-muted">Acreditat 3 stele — Ministerul Economiei, Digitalizării, Antreprenoriatului și Turismului (2025)</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-border-dark">
              <Link
                href="/camere"
                className="inline-block px-8 py-4 border border-gold text-gold text-sm font-semibold uppercase tracking-wider no-underline transition-all hover:bg-gold hover:text-night"
              >
                Vezi camerele →
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
