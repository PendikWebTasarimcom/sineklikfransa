"use client";

import { MessageCircle, Phone, Mail } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

const c = {
  tr: {
    tag: "Harekete Geçin",
    h2: "Fransa'ya Sineklik Siparişi Vermek Hiç Bu Kadar Kolay Olmadı",
    body: "Ölçünüzü paylaşın, 24 saat içinde teklifiniz hazır olsun. Üretim, paketleme ve teslimat tamamen bizden. Fransa adresinize kapıda teslim.",
    cta1: "WhatsApp'ta Teklif İste",
    cta2: "Telefon",
    cta3: "E-Posta",
    badge1: "Ücretsiz Teklif",
    badge2: "4–10 Günde Teslim",
    badge3: "Avrupa Standartları",
    dealership: "Bayilik için WhatsApp",
    dealershipNote: "Fransa'da bayi ağımıza katılmak için yazın.",
  },
  fr: {
    tag: "Passez à l'Action",
    h2: "Commander une Moustiquaire pour la France n'a Jamais Été Aussi Simple",
    body: "Partagez vos mesures et votre devis sera prêt en 24 heures. Production, emballage et livraison : on s'occupe de tout. Livré à votre porte en France.",
    cta1: "Demander un Devis WhatsApp",
    cta2: "Téléphone",
    cta3: "E-mail",
    badge1: "Devis Gratuit",
    badge2: "Livré en 4–10 Jours",
    badge3: "Normes Européennes",
    dealership: "WhatsApp Partenariat",
    dealershipNote: "Écrivez-nous pour rejoindre notre réseau revendeur en France.",
  },
};

export default function CTA() {
  const { lang } = useLang();
  const t = c[lang];

  return (
    <section id="iletisim" className="section-pad bg-secondary">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        {/* Tag */}
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-semibold">
          {t.tag}
        </span>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
          {t.h2}
        </h2>

        <p className="text-white/70 text-lg max-w-2xl mx-auto">{t.body}</p>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-3">
          {[t.badge1, t.badge2, t.badge3].map((b) => (
            <span
              key={b}
              className="px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium border border-white/20"
            >
              ✓ {b}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20sineklik%20fiyat%20bilgisi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-base shadow-lg"
          >
            <MessageCircle size={20} />
            {t.cta1}
          </a>
          <a
            href="tel:+905403363873"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-base"
          >
            <Phone size={20} />
            {t.cta2}
          </a>
          <a
            href="mailto:info@fenetresystems.com"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-base"
          >
            <Mail size={20} />
            {t.cta3}
          </a>
        </div>

        {/* Dealership CTA */}
        <div className="mt-6 pt-8 border-t border-white/10">
          <p className="text-white/50 text-sm mb-3">{t.dealershipNote}</p>
          <a
            href="https://wa.me/905403363873?text=Bayilik%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary/20 hover:bg-primary/30 border border-primary/30 text-primary text-sm font-semibold"
          >
            <MessageCircle size={16} />
            {t.dealership}
          </a>
        </div>

        {/* Contact details */}
        <div className="grid sm:grid-cols-3 gap-4 mt-4">
          {[
            { label: lang === "tr" ? "Telefon" : "Téléphone", val: "+90 540 336 3873", href: "tel:+905403363873" },
            { label: "E-Posta / E-mail", val: "info@fenetresystems.com", href: "mailto:info@fenetresystems.com" },
            { label: lang === "tr" ? "Adres" : "Adresse", val: "Gebze / Kocaeli, Türkiye", href: "#" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="bg-white/5 rounded-xl px-4 py-4 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="text-white/40 text-xs mb-1">{item.label}</div>
              <div className="text-white font-semibold text-sm">{item.val}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
