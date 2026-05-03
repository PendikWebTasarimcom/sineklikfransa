"use client";

import { useLang } from "@/lib/LanguageContext";

const applications = [
  {
    label: { tr: "Konut — Yatak Odası", fr: "Résidentiel — Chambre" },
    sub: { tr: "Plise sineklik, gece uykusunu böceğe kaptırmaz.", fr: "La moustiquaire plissée protège votre sommeil." },
    bg: "from-blue-50 to-indigo-100",
    icon: "🛏️",
  },
  {
    label: { tr: "Oturma Odası — Büyük Kanat", fr: "Séjour — Grande Baie" },
    sub: { tr: "Geniş cam yüzeyler için özel ölçü üretim.", fr: "Fabrication sur mesure pour les grandes baies vitrées." },
    bg: "from-green-50 to-emerald-100",
    icon: "🪟",
  },
  {
    label: { tr: "Teras ve Balkon", fr: "Terrasse et Balcon" },
    sub: { tr: "Zip perde, rüzgar ve böcekten korur.", fr: "Le store zip protège du vent et des insectes." },
    bg: "from-amber-50 to-orange-100",
    icon: "🏠",
  },
  {
    label: { tr: "Restoran ve Kafe", fr: "Restaurant et Café" },
    sub: { tr: "Ticari mekanlar için güçlendirilmiş profil seçeneği.", fr: "Profil renforcé pour les espaces commerciaux." },
    bg: "from-rose-50 to-pink-100",
    icon: "🍽️",
  },
  {
    label: { tr: "Çatı Katı Penceresi", fr: "Fenêtre de Toit (Velux)" },
    sub: { tr: "Eğik pencereler için plise perde sistemleri.", fr: "Stores plissés pour fenêtres inclinées Velux." },
    bg: "from-purple-50 to-violet-100",
    icon: "🏚️",
  },
  {
    label: { tr: "Otel ve Konaklama", fr: "Hôtel et Hébergement" },
    sub: { tr: "Toplu sipariş indirimi, standart oda ölçüleri.", fr: "Remise pour commandes groupées, cotes standard chambre." },
    bg: "from-cyan-50 to-sky-100",
    icon: "🏨",
  },
];

export default function Gallery() {
  const { lang } = useLang();

  return (
    <section className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
            {lang === "tr" ? "Uygulama Örnekleri" : "Exemples d'Application"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary mb-4">
            {lang === "tr" ? "Her Mekân İçin Bir Çözüm" : "Une Solution Pour Chaque Espace"}
          </h2>
          <p className="text-secondary/65 max-w-2xl mx-auto text-lg">
            {lang === "tr"
              ? "Yatak odasından ticari mekâna, çatı penceresinden geniş terasa — tüm uygulamalarda Fenetre Systems ürünleri çalışır."
              : "De la chambre à l'espace commercial, de la fenêtre de toit à la grande terrasse — les produits Fenetre Systems s'adaptent à tout."}
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {applications.map((app, i) => (
            <div
              key={i}
              className={`rounded-2xl p-8 bg-gradient-to-br ${app.bg} border border-white/60 shadow-sm`}
            >
              <div className="text-4xl mb-4">{app.icon}</div>
              <h3 className="font-bold text-secondary text-lg mb-2">{app.label[lang]}</h3>
              <p className="text-sm text-secondary/65">{app.sub[lang]}</p>
            </div>
          ))}
        </div>

        {/* CTA row */}
        <div className="mt-12 text-center">
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20uygulama%20ornekleri%20hakkinda%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow-md"
          >
            {lang === "tr" ? "Projenizi Paylaşın" : "Partagez votre Projet"}
          </a>
        </div>
      </div>
    </section>
  );
}
