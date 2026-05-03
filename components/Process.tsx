"use client";

import { useLang } from "@/lib/LanguageContext";

const c = {
  tr: {
    tag: "Nasıl Çalışır",
    h2: "Siparişten Kapınıza 6 Adım",
    lead: "Fransa'dan sipariş vermek için Türkiye'ye gelmenize hiç gerek yok. Tüm süreci uzaktan, WhatsApp veya e-posta üzerinden yönetiriz.",
    steps: [
      {
        n: "1",
        title: "Ölçü Alımı",
        text: "Pencerenizin genişlik, yükseklik ve profil derinliğini ölçüp bize iletirsiniz. Ölçü rehberimiz her adımı resimli olarak açıklar. Tereddüt ettiğinizde video görüşme de ayarlayabiliriz.",
        icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      },
      {
        n: "2",
        title: "Teklif ve Onay",
        text: "Ölçülere göre hazırlanan teklifiniz 24 saat içinde WhatsApp veya e-posta ile ulaşır. Renk, mekanizma ve kumaş seçeneklerini bu aşamada kesinleştirirsiniz.",
        icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      },
      {
        n: "3",
        title: "Ödeme",
        text: "Banka havalesi veya uluslararası kart ile güvenli ödeme yapılır. Ödeme onaylandıktan sonra üretim hattına alınır; gecikme yaşanmaz.",
        icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
      },
      {
        n: "4",
        title: "Üretim",
        text: "Profil kesimi, yüzey işlemi ve kumaş germe aynı tesis içinde tamamlanır. Kalite kontrol her ürün üzerinde ayrı ayrı yapılır; ölçü sapması 0,5 mm'yi geçemez.",
        icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
      },
      {
        n: "5",
        title: "Paketleme & Kargo",
        text: "Her ürün numaralandırılmış parçalara ayrılır, köpük ve mukavva ile paketlenir. Kargo takip numarası size SMS ve e-posta ile bildirilir.",
        icon: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8l1 12a2 2 0 002 2h8a2 2 0 002-2L19 8",
      },
      {
        n: "6",
        title: "Kurulum",
        text: "Ürün demonte teslim edildiğinden genel bir el becerisi yeterlidir. Resimli montaj kılavuzu ve QR kodlu video rehber kolilerin içindedir.",
        icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
      },
    ],
    note: "Tüm yazışmalar Türkçe ve Fransızca yürütülür. Fransa saati ile uyumlu çalışma saatlerimiz mevcuttur.",
  },
  fr: {
    tag: "Comment ça Marche",
    h2: "De la Commande à votre Porte en 6 Étapes",
    lead: "Pas besoin de venir en Turquie pour commander. Tout se gère à distance, via WhatsApp ou e-mail.",
    steps: [
      {
        n: "1",
        title: "Prise de Mesures",
        text: "Vous mesurez la largeur, la hauteur et la profondeur de votre fenêtre. Notre guide illustré explique chaque étape. En cas de doute, nous pouvons organiser un appel vidéo.",
        icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      },
      {
        n: "2",
        title: "Devis et Validation",
        text: "Votre devis personnalisé arrive sous 24 heures par WhatsApp ou e-mail. Vous confirmez à ce stade la couleur, le mécanisme et le tissu.",
        icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      },
      {
        n: "3",
        title: "Paiement",
        text: "Paiement sécurisé par virement bancaire ou carte internationale. La production démarre dès confirmation du paiement, sans délai.",
        icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
      },
      {
        n: "4",
        title: "Production",
        text: "La découpe des profils, le traitement de surface et la tension du tissu se font dans le même atelier. Le contrôle qualité est effectué sur chaque produit; l'écart de cote ne peut dépasser 0,5 mm.",
        icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
      },
      {
        n: "5",
        title: "Emballage & Expédition",
        text: "Chaque produit est démonté, numéroté et emballé avec mousse et carton. Le numéro de suivi vous est envoyé par SMS et e-mail.",
        icon: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8l1 12a2 2 0 002 2h8a2 2 0 002-2L19 8",
      },
      {
        n: "6",
        title: "Installation",
        text: "Le produit est livré démonté; une habileté manuelle de base suffit pour le montage. Guide illustré et tutoriel vidéo (QR code) sont inclus dans le colis.",
        icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
      },
    ],
    note: "Toutes les communications se font en français et en turc. Nous adaptons nos horaires au fuseau horaire français.",
  },
};

export default function Process() {
  const { lang } = useLang();
  const t = c[lang];

  return (
    <section id="surec" className="section-pad bg-primary-xlight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
            {t.tag}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary mb-4">{t.h2}</h2>
          <p className="text-secondary/65 max-w-2xl mx-auto text-lg">{t.lead}</p>
        </div>

        {/* Steps grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.steps.map((step, i) => (
            <div
              key={step.n}
              className="relative bg-white rounded-2xl p-6 shadow-sm border border-primary/10"
            >
              {/* Step number */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-black text-lg flex-shrink-0">
                  {step.n}
                </div>
                <h3 className="font-bold text-secondary text-base">{step.title}</h3>
              </div>
              <p className="text-sm text-secondary/65 leading-relaxed">{step.text}</p>
              {/* SVG icon subtle bg */}
              <div className="absolute top-4 right-4 opacity-5">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#404e5e" strokeWidth="1.5">
                  <path d={step.icon} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="mt-10 text-center text-sm text-secondary/50 bg-white rounded-xl px-6 py-4 shadow-sm border border-primary/10 max-w-2xl mx-auto">
          ℹ️ {t.note}
        </p>
      </div>
    </section>
  );
}
