"use client";

import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";

const navTR = [
  { label: "Ürünler", href: "#urunler" },
  { label: "Bölgeler", href: "#bolgeler" },
  { label: "Nasıl Çalışır", href: "#surec" },
  { label: "SSS", href: "#sss" },
  { label: "İletişim", href: "#iletisim" },
];

const navFR = [
  { label: "Produits", href: "#urunler" },
  { label: "Régions", href: "#bolgeler" },
  { label: "Comment ça marche", href: "#surec" },
  { label: "FAQ", href: "#sss" },
  { label: "Contact", href: "#iletisim" },
];

export default function Header() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const nav = lang === "tr" ? navTR : navFR;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2" aria-label="Sineklik Fransa Ana Sayfa">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="white" strokeWidth="2"/>
                <path d="M3 9h18M9 3v18M15 3v18M3 15h18" stroke="white" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className="leading-tight">
              <div className="font-bold text-secondary text-sm tracking-wide">Fenetre Systems</div>
              <div className="text-xs text-primary font-medium">Sineklik Fransa</div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-secondary hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Lang switcher */}
            <div className="flex rounded-lg overflow-hidden border border-gray-200">
              <button
                onClick={() => setLang("tr")}
                className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                  lang === "tr" ? "bg-primary text-white" : "bg-white text-secondary hover:bg-gray-50"
                }`}
                aria-label="Türkçe"
              >
                TR
              </button>
              <button
                onClick={() => setLang("fr")}
                className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                  lang === "fr" ? "bg-primary text-white" : "bg-white text-secondary hover:bg-gray-50"
                }`}
                aria-label="Français"
              >
                FR
              </button>
            </div>

            {/* Phone (desktop) */}
            <a
              href="tel:+905403363873"
              className="hidden md:flex items-center gap-1.5 text-sm text-secondary hover:text-primary font-medium"
            >
              <Phone size={14} />
              <span>+90 540 336 3873</span>
            </a>

            {/* CTA */}
            <a
              href="https://wa.me/905403363873?text=Merhaba%2C%20sineklik%20fiyat%20bilgisi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white text-sm font-semibold shadow-sm"
            >
              {lang === "tr" ? "Teklif Al" : "Demander un Devis"}
            </a>

            {/* Hamburger */}
            <button
              className="lg:hidden p-1.5 text-secondary"
              onClick={() => setOpen(!open)}
              aria-label="Menü"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1 shadow-lg">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-secondary hover:bg-primary-light hover:text-primary"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 border-t border-gray-100 mt-2">
            <a
              href="tel:+905403363873"
              className="flex items-center gap-2 px-3 py-2.5 text-sm text-secondary font-medium"
            >
              <Phone size={14} />
              +90 540 336 3873
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
