"use client";

import { useState } from "react";

const faqItems = [
  {
    question: "Ce ore sunt check-in-ul și check-out-ul?",
    answer:
      "Check-in-ul se face începând cu ora 14:30, iar check-out-ul până la ora 11:00. Pentru arrivări târzii sau cerințe speciale, vă rugăm să ne contactați telefonic.",
  },
  {
    question: "Care sunt tarifele de cazare?",
    answer:
      "Camera Dublă Tip B: 190 lei/noapte sau 150 lei/3 ore. Camera Dublă Tip A: 210 lei/noapte sau 160 lei/3 ore. Studio cu Bucătărie: 390 lei/noapte sau 200 lei/3 ore. Taxa turistică: 10 lei/noapte/persoană (nu este inclusă). Aer condiționat: 20 lei/noapte (se achită separat).",
  },
  {
    question: "Aveți parcare gratuită?",
    answer:
      "Da, dispunem de parcare privată gratuită pentru toți oaspeții noștri.",
  },
  {
    question: "Ce facilități aveți?",
    answer:
      "WiFi gratuit, parcare privată, curățenie zilnică, aer condiționat (20 lei/noapte), depozitare bagaje (100 lei/sejur), transfer către aeroport (200 lei), cafetieră cu capsule incluse, TV în fiecare cameră.",
  },
  {
    question: "Aveți certificare turistică?",
    answer:
      "Da, Max Night Dreams este acreditat cu 3 stele din anul 2025 de către Ministerul Economiei, Digitalizării, Antreprenoriatului și Turismului.",
  },
  {
    question: "Unde sunteți localizați?",
    answer:
      "Ne aflăm în București, Sector 5, pe Strada Dantelei nr. 36A, 052772. Acces ușor cu mașina, transport public în apropiere.",
  },
  {
    question: "Aveți WiFi gratuit?",
    answer:
      "Da, toate camerele dispun de WiFi gratuit cu internet de mare viteză.",
  },
  {
    question: "Pot plăti cu cardul?",
    answer:
      "Da, acceptăm plăți cu cardul. Rezervările se pot face și online prin Booking.com sau direct la recepție.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqItems.map((item, i) => (
        <div
          key={i}
          className="bg-night-light border border-border-dark overflow-hidden transition-colors hover:border-gold/30"
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between gap-4 p-5 text-left bg-transparent border-0 cursor-pointer"
          >
            <span className="text-cream font-semibold text-sm md:text-base">
              {item.question}
            </span>
            <span
              className={`text-gold text-xl shrink-0 transition-transform duration-300 ${
                open === i ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </button>
          <div
            className="grid transition-all duration-300 ease-in-out"
            style={{
              gridTemplateRows: open === i ? "1fr" : "0fr",
            }}
          >
            <div className="overflow-hidden">
              <p className="px-5 pb-5 text-cream/70 text-sm leading-relaxed">
                {item.answer}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
