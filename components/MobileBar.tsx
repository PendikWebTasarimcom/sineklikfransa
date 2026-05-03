"use client";

import { Phone, MessageCircle } from "lucide-react";

const PHONE = "+905403363873";
const WA = "905403363873";

export default function MobileBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden flex border-t border-gray-200 shadow-2xl">
      <a
        href={`tel:${PHONE}`}
        className="flex-1 flex items-center justify-center gap-2 bg-secondary text-white py-4 font-semibold text-sm active:opacity-80"
        aria-label="Telefon ile ara"
      >
        <Phone size={20} />
        <span>Ara</span>
      </a>
      <a
        href={`https://wa.me/${WA}?text=Merhaba%2C%20Fransa%20i%C3%A7in%20sineklik%20bilgisi%20almak%20istiyorum.`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-primary text-white py-4 font-semibold text-sm active:opacity-80"
        aria-label="WhatsApp ile yaz"
      >
        <MessageCircle size={20} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
