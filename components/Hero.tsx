"use client";

import { MessageCircle, ChevronDown, Truck, Shield, Award, Clock } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

const content = {
  tr: {
    badge: "🇫🇷 Fransa'nın Her Bölgesine Teslimat",
    h1a: "Fransa İçin",
    h1b: "Sineklik",
    h1c: "ve Perde Sistemleri",
    sub: "Gebze'deki üretim tesisimizden çıkan her ürün, Fransa sınırlarına kadar titizlikle paketlenir. Plise sineklikten honeycomb perdeye uzanan geniş ürün yelpazemiz; Avrupa normlarını, estetik tasarımı ve uzun ömürlü malzemeyi tek çatı altında buluşturuyor.",
    cta1: "Hemen Teklif Al",
    cta2: "WhatsApp'ta Yaz",
    scrollHint: "Daha fazlası için kaydırın",
    badges: [
      { icon: "truck", text: "4–10 Günde Teslim" },
      { icon: "shield", text: "Avrupa Standartları" },
      { icon: "award", text: "Fenetre Systems Güvencesi" },
      { icon: "clock", text: "15+ Yıl Deneyim" },
    ],
    statsLabel: ["Ülke", "Ürün Modeli", "Yıl Deneyim", "Memnun Müşteri"],
    statsVal: ["12+", "200+", "15+", "50.000+"],
    h1French: "Moustiquaires & Stores",
  },
  fr: {
    badge: "🇫🇷 Livraison dans toute la France",
    h1a: "Pour la France —",
    h1b: "Moustiquaires",
    h1c: "et Stores Sur Mesure",
    sub: "Depuis notre usine de Gebze, chaque produit est soigneusement emballé et expédié dans toute la France en 4 à 10 jours ouvrés. Notre gamme complète — moustiquaires plissées, stores vénitiens, stores cellulaires et stores zip — réunit les normes européennes, un design élégant et une durabilité exceptionnelle.",
    cta1: "Demander un Devis",
    cta2: "WhatsApp",
    scrollHint: "Faites défiler pour en savoir plus",
    badges: [
      { icon: "truck", text: "Livraison 4–10 Jours" },
      { icon: "shield", text: "Normes Européennes" },
      { icon: "award", text: "Marque Fenetre Systems" },
      { icon: "clock", text: "15+ Ans d'Expérience" },
    ],
    statsLabel: ["Pays", "Modèles", "Ans d'Exp.", "Clients"],
    statsVal: ["12+", "200+", "15+", "50 000+"],
    h1French: "Sineklik Fransa",
  },
};

function IconComp({ name }: { name: string }) {
  if (name === "truck") return <Truck size={18} className="text-primary" />;
  if (name === "shield") return <Shield size={18} className="text-primary" />;
  if (name === "award") return <Award size={18} className="text-primary" />;
  return <Clock size={18} className="text-primary" />;
}

export default function Hero() {
  const { lang } = useLang();
  const c = content[lang];

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-white via-primary-xlight to-primary-light"
      aria-label={lang === "tr" ? "Ana Sayfa Hero" : "Section héro principale"}
    >
      {/* Decorative blobs */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #83bd81, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, #404e5e, transparent 70%)" }}
      />

      {/* Grid pattern overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #404e5e 0px, #404e5e 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #404e5e 0px, #404e5e 1px, transparent 1px, transparent 40px)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Content */}
          <div className="space-y-7">
            {/* Top badge */}
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-primary/30 text-secondary text-sm font-medium shadow-sm">
              {c.badge}
            </span>

            {/* H1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-secondary leading-tight">
              {c.h1a}{" "}
              <span className="text-primary relative">
                {c.h1b}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-primary opacity-40"
                />
              </span>
              <br />
              {c.h1c}
            </h1>

            {/* Sub */}
            <p className="text-lg text-secondary/80 leading-relaxed max-w-xl">
              {c.sub}
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20sineklik%20fiyat%20bilgisi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-base shadow-md hover:shadow-lg"
              >
                <MessageCircle size={20} />
                {c.cta1}
              </a>
              <a
                href="tel:+905403363873"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border-2 border-secondary/20 hover:border-primary text-secondary hover:text-primary font-bold text-base"
              >
                {c.cta2}
              </a>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {c.badges.map((b, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-white/80 border border-primary/20 shadow-sm"
                >
                  <IconComp name={b.icon} />
                  <span className="text-sm font-medium text-secondary">{b.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual card */}
          <div className="relative">
            {/* Main visual card */}
            <div className="rounded-3xl overflow-hidden shadow-2xl bg-white border border-primary/20">
              {/* Window illustration */}
              <div
                className="w-full h-64 sm:h-80 relative"
                style={{
                  background: "linear-gradient(180deg, #c8e6f5 0%, #e8f5e8 60%, #f0faf0 100%)",
                }}
              >
                {/* Window frame SVG */}
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 480 320"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  {/* Sky background */}
                  <rect width="480" height="320" fill="url(#skyGrad)" />
                  <defs>
                    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c8e6f5" />
                      <stop offset="100%" stopColor="#e8f5e8" />
                    </linearGradient>
                    <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#83bd81" />
                      <stop offset="100%" stopColor="#5a9e58" />
                    </linearGradient>
                  </defs>
                  {/* Ground */}
                  <ellipse cx="240" cy="320" rx="260" ry="60" fill="url(#grassGrad)" opacity="0.3" />
                  {/* Eiffel Tower simplified */}
                  <g opacity="0.15">
                    <polygon points="240,80 224,200 256,200" fill="#404e5e" />
                    <rect x="222" y="200" width="36" height="6" fill="#404e5e" />
                    <rect x="228" y="206" width="24" height="4" fill="#404e5e" />
                    <polygon points="240,206 232,240 248,240" fill="#404e5e" />
                    <rect x="230" y="240" width="20" height="40" fill="#404e5e" />
                  </g>
                  {/* Window outer frame */}
                  <rect x="60" y="40" width="360" height="240" rx="8" fill="white" stroke="#404e5e" strokeWidth="8" />
                  {/* Window cross divider */}
                  <line x1="240" y1="40" x2="240" y2="280" stroke="#404e5e" strokeWidth="6" />
                  <line x1="60" y1="160" x2="420" y2="160" stroke="#404e5e" strokeWidth="6" />
                  {/* Plise screen overlay - top left */}
                  <rect x="64" y="44" width="172" height="112" fill="#83bd81" opacity="0.25" />
                  {/* Plise lines */}
                  {[64,78,92,106,120,134,148,162,176,190,204,218,232].map((y, i) => (
                    <line key={i} x1="64" y1={y} x2="236" y2={y} stroke="#83bd81" strokeWidth="1.5" opacity="0.6" />
                  ))}
                  {/* Screen handle */}
                  <rect x="144" y="153" width="16" height="10" rx="3" fill="#404e5e" />
                </svg>

                {/* Floating product label */}
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                  Plise Sineklik
                </div>
                <div className="absolute bottom-4 left-4 bg-secondary text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg">
                  Fenetre Systems®
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-4 divide-x divide-gray-100 border-t border-gray-100">
                {c.statsVal.map((val, i) => (
                  <div key={i} className="py-4 text-center">
                    <div className="text-xl font-extrabold text-primary">{val}</div>
                    <div className="text-[10px] text-secondary/60 font-medium mt-0.5">{c.statsLabel[i]}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating delivery badge */}
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl border border-primary/20 px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                <Truck size={18} className="text-primary" />
              </div>
              <div>
                <div className="text-xs font-bold text-secondary">
                  {lang === "tr" ? "Kapıda Teslim" : "Livraison à Domicile"}
                </div>
                <div className="text-xs text-secondary/60">
                  {lang === "tr" ? "4–10 iş günü · Tüm Fransa" : "4–10 jours · Toute la France"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="mt-16 flex justify-center">
          <a href="#urunler" className="flex flex-col items-center gap-2 text-secondary/40 hover:text-primary text-xs">
            <span>{c.scrollHint}</span>
            <ChevronDown size={20} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
