import { facilities } from "@/lib/data";
import Reveal from "./Reveal";

const iconMap: Record<string, string> = {
  wifi: "\u{1F4F6}",
  car: "\u{1F697}",
  cleaning: "\u{1F9FE}",
  ac: "\u2744\uFE0F",
  luggage: "\u{1F9F3}",
  transfer: "\u{1F6EC}",
  kitchen: "\u{1F373}",
  tv: "\u{1F4FA}",
};

export default function Facilities() {
  return (
    <section className="py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="text-center mb-16">
          <p className="text-gold text-sm font-semibold uppercase tracking-[0.3em] mb-4">
            Facilitati
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream">
            Facilitățile noastre
          </h2>
          <div className="w-24 h-px gold-line mx-auto mt-6" />
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {facilities.map((f, i) => (
            <Reveal key={f.label} delay={i * 80}>
              <div className="card-hover bg-night-light border border-border-dark p-6 text-center h-full">
                <div className="text-3xl mb-3">{iconMap[f.icon] || "\u2728"}</div>
                <h3 className="text-cream font-semibold text-sm mb-1">{f.label}</h3>
                <p className="text-muted text-xs">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
