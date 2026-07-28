import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-night-light border-t border-border-dark pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <Link href="/" className="no-underline mb-4 block">
              <Image
                src="/images/maxnightdreams/maxnightdreams-logo.png"
                alt="Max Night Dreams"
                width={160}
                height={64}
                className="object-contain mb-4"
              />
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              Cazare de lux în București, cu camere moderne și confortabile, la prețuri accesibile. WiFi gratuit, parcare privată și servicii de calitate.
            </p>
          </div>

          <div>
            <h3 className="text-gold text-sm font-semibold uppercase tracking-wider mb-4">
              Link-uri utile
            </h3>
            <ul className="flex flex-col gap-2 list-none">
              <li><Link href="/" className="text-sm text-muted hover:text-gold no-underline transition-colors">Acasă</Link></li>
              <li><Link href="/despre-noi" className="text-sm text-muted hover:text-gold no-underline transition-colors">Despre noi</Link></li>
              <li><Link href="/camere" className="text-sm text-muted hover:text-gold no-underline transition-colors">Camere</Link></li>
              <li><Link href="/galerie" className="text-sm text-muted hover:text-gold no-underline transition-colors">Galerie</Link></li>
              <li><Link href="/facilitati" className="text-sm text-muted hover:text-gold no-underline transition-colors">Facilități</Link></li>
              <li><Link href="/contact" className="text-sm text-muted hover:text-gold no-underline transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gold text-sm font-semibold uppercase tracking-wider mb-4">
              Informații contact
            </h3>
            <ul className="flex flex-col gap-2 list-none">
              <li><a href="tel:0775230230" className="text-sm text-muted hover:text-gold no-underline transition-colors">0775 230 230</a></li>
              <li><a href="mailto:maxnightdreams@gmail.com" className="text-sm text-muted hover:text-gold no-underline transition-colors">maxnightdreams@gmail.com</a></li>
              <li className="text-sm text-muted">Strada Dantelei nr. 36A, Sector 5, București</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gold text-sm font-semibold uppercase tracking-wider mb-4">
              Urmărește-ne
            </h3>
            <div className="flex gap-4">
              <a href="https://www.booking.com/hotel/ro/max-night-dreams-bucuresti1.html" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-border-dark rounded-full flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all no-underline">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.53-1.05-.93-1.95-.93-.64 0-1.2.25-1.5.65V14c0-.55-.45-1-1-1h-1v-2c0-.55-.45-1-1-1H8v-1h2c.55 0 1-.45 1-1V6h1c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border-dark flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Max Night Dreams. Toate drepturile rezervate.
          </p>
          <p className="text-xs text-muted">
            Strada Dantelei nr. 36A, Sector 5, București
          </p>
          <p className="text-xs text-muted">
            by{" "}
            <a
              href="https://forsite.ro"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Forsite.ro — Web design, dezvoltare și optimizare SEO"
              className="text-muted hover:text-gold no-underline transition-colors"
            >
              Forsite.ro
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
