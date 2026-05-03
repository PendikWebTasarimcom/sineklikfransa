"use client";

import { useLang } from "@/lib/LanguageContext";

const socials = [
  { name: "Facebook", href: "https://www.facebook.com/FenetreSystems/", icon: "facebook" },
  { name: "Instagram", href: "https://www.instagram.com/fenetresystems/", icon: "instagram" },
  { name: "Twitter/X", href: "https://x.com/FenetreSystems", icon: "twitter" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/fenetresystems/", icon: "linkedin" },
  { name: "Pinterest", href: "https://tr.pinterest.com/fenetresystems/", icon: "pinterest" },
  { name: "YouTube", href: "https://www.youtube.com/@FenetreSystems", icon: "youtube" },
];

const SocialIcon = ({ name }: { name: string }) => {
  const paths: Record<string, string> = {
    facebook: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
    instagram: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 20h11a3 3 0 003-3V7a3 3 0 00-3-3h-11a3 3 0 00-3 3v10a3 3 0 003 3z",
    twitter: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z",
    linkedin: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z",
    pinterest: "M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.428 1.808-2.428.852 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.476 1.806 1.772 0 3.136-1.867 3.136-4.563 0-2.387-1.715-4.056-4.163-4.056-2.836 0-4.5 2.128-4.5 4.327 0 .857.33 1.776.741 2.278a.3.3 0 01.07.284c-.076.312-.244.995-.277 1.134-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z",
    youtube: "M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z M9.75 15.02V8.98L15.5 12l-5.75 3.02z",
  };
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name] || ""} />
    </svg>
  );
};

export default function Footer() {
  const { lang } = useLang();

  const productLinks = [
    { label: lang === "tr" ? "Sineklik" : "Moustiquaire Fixe", href: "/" },
    { label: lang === "tr" ? "Plise Sineklik" : "Moustiquaire Plissée", href: "/" },
    { label: lang === "tr" ? "Plise Perde" : "Store Plissé", href: "/" },
    { label: lang === "tr" ? "Jaluzi Perde" : "Store Vénitien", href: "/" },
    { label: lang === "tr" ? "Düet Perde" : "Store Duo", href: "/" },
    { label: lang === "tr" ? "Honeycomb Perde" : "Store Cellulaire", href: "/" },
    { label: lang === "tr" ? "Zip Perde" : "Store Zip", href: "/" },
  ];

  return (
    <footer className="bg-secondary text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="2" stroke="white" strokeWidth="2"/>
                  <path d="M3 9h18M9 3v18M15 3v18M3 15h18" stroke="white" strokeWidth="1.5"/>
                </svg>
              </div>
              <div>
                {/* Dofollow link to fenetresystems.com */}
                <a
                  href="https://www.fenetresystems.com"
                  target="_blank"
                  rel="dofollow"
                  className="font-bold text-white hover:text-primary transition-colors"
                >
                  Fenetre Systems
                </a>
                <div className="text-xs text-white/50">Sineklik Fransa</div>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              {lang === "tr"
                ? "Türkiye'den üretilen Avrupa standartlarında sineklik ve perde sistemleri. Fransa'nın her bölgesine kapıda teslim."
                : "Moustiquaires et stores aux normes européennes, fabriqués en Turquie. Livraison à domicile dans toute la France."}
            </p>
            {/* Social links */}
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-primary flex items-center justify-center transition-colors"
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-bold text-white mb-4">
              {lang === "tr" ? "Ürünler" : "Produits"}
            </h3>
            <ul className="space-y-2">
              {productLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-white/60 hover:text-primary transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-white mb-4">
              {lang === "tr" ? "Hızlı Erişim" : "Accès Rapide"}
            </h3>
            <ul className="space-y-2">
              {(lang === "tr"
                ? [
                    ["Marka Değeri", "#"],
                    ["Nasıl Çalışır", "#surec"],
                    ["Fransa Bölgeleri", "#bolgeler"],
                    ["Ürün Kalitesi", "#"],
                    ["Sıkça Sorulan Sorular", "#sss"],
                    ["Bayilik", "https://wa.me/905403363873?text=Bayilik%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."],
                  ]
                : [
                    ["Valeur de Marque", "#"],
                    ["Comment ça Marche", "#surec"],
                    ["Régions France", "#bolgeler"],
                    ["Qualité Matériaux", "#"],
                    ["Questions Fréquentes", "#sss"],
                    ["Partenariat", "https://wa.me/905403363873"],
                  ]
              ).map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-sm text-white/60 hover:text-primary transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-4">
              {lang === "tr" ? "İletişim" : "Contact"}
            </h3>
            <div className="space-y-3 text-sm text-white/60">
              <p>
                <a href="tel:+905403363873" className="hover:text-primary transition-colors">
                  +90 540 336 3873
                </a>
              </p>
              <p>
                <a href="mailto:info@fenetresystems.com" className="hover:text-primary transition-colors">
                  info@fenetresystems.com
                </a>
              </p>
              <p className="leading-relaxed">
                Cumhuriyet Mah. 2233 Sok.<br />
                No:4/A Gebze / Kocaeli
              </p>
              <a
                href="https://wa.me/905403363873"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white font-semibold text-xs"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>
            © {new Date().getFullYear()} Sineklik Fransa —{" "}
            <a
              href="https://www.fenetresystems.com"
              target="_blank"
              rel="dofollow"
              className="hover:text-primary transition-colors font-medium text-white/60"
            >
              Fenetre Systems
            </a>
          </p>
          <div className="flex items-center gap-4">
            <span>{lang === "tr" ? "Tüm Hakları Saklıdır" : "Tous droits réservés"}</span>
            <span>·</span>
            <a href="/" className="hover:text-primary transition-colors">
              {lang === "tr" ? "Fransa Sineklik" : "Moustiquaire France"}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
