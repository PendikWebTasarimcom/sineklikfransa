"use client";

import { useLang } from "@/lib/LanguageContext";

const c = {
  tr: {
    tag: "Güven Kanıtları",
    h2: "Neden Fenetre Systems?",
    lead: "Rakamlar ve referanslar kendi başına konuşur. Fransa'dan gelen müşterilerimizin deneyimleri, en güçlü kartvizitimizdir.",
    stats: [
      { val: "50.000+", label: "Teslim Edilen Ürün" },
      { val: "12+", label: "İhracat Ülkesi" },
      { val: "%98", label: "Müşteri Memnuniyeti" },
      { val: "4,8/5", label: "Ortalama Değerlendirme" },
    ],
    reviews: [
      {
        name: "Aurélie M.",
        city: "Lyon, Auvergne-Rhône-Alpes",
        stars: 5,
        text: "Komşum tavsiye etti ve hiç tereddüt etmeden sipariş verdim. Paket eksiksiz geldi, montaj kılavuzu son derece anlaşılırdı. Plise sineklik pencereye o kadar iyi oturdu ki; sanki özel yapılmış gibi.",
      },
      {
        name: "Jean-Pierre L.",
        city: "Montpellier, Occitanie",
        stars: 5,
        text: "Güney Fransa'da yaz boyunca sivrisineklerden çok çekerdik. Zip perde terası adeta başka bir mekâna dönüştürdü. Kalite ve fiyat dengesi beklentilerimin çok üzerindeydi.",
      },
      {
        name: "Nathalie B.",
        city: "Bordeaux, Nouvelle-Aquitaine",
        stars: 5,
        text: "WhatsApp üzerinden Türkçe konuşmamıza rağmen her şey son derece düzenli yürüdü. Honeycomb perde kış boyunca ısı tasarrufu sağladı; fatura farkı gözle görülür oldu.",
      },
    ],
    certs: [
      "ISO 9001:2015 Kalite Yönetimi",
      "CE Uygunluk Belgesi",
      "Avrupa İhracat Tescili",
      "REACH Kimyasal Uyumu",
    ],
    certsTitle: "Sertifikalar ve Belgeler",
  },
  fr: {
    tag: "Preuves de Confiance",
    h2: "Pourquoi Fenetre Systems ?",
    lead: "Les chiffres et les avis parlent d'eux-mêmes. Les retours de nos clients français sont notre meilleure carte de visite.",
    stats: [
      { val: "50 000+", label: "Produits Livrés" },
      { val: "12+", label: "Pays Export" },
      { val: "98%", label: "Satisfaction Client" },
      { val: "4,8/5", label: "Note Moyenne" },
    ],
    reviews: [
      {
        name: "Aurélie M.",
        city: "Lyon, Auvergne-Rhône-Alpes",
        stars: 5,
        text: "Mon voisin me l'a recommandé et j'ai commandé sans hésiter. Le colis était complet, le guide de pose très clair. La moustiquaire plissée s'est parfaitement adaptée à ma fenêtre.",
      },
      {
        name: "Jean-Pierre L.",
        city: "Montpellier, Occitanie",
        stars: 5,
        text: "Nous souffrions des moustiques tout l'été dans le Sud. Le store zip a transformé notre terrasse. Rapport qualité-prix bien au-delà de mes attentes.",
      },
      {
        name: "Nathalie B.",
        city: "Bordeaux, Nouvelle-Aquitaine",
        stars: 5,
        text: "Malgré la barrière de langue, tout s'est passé de façon très organisée. Le store cellulaire a réduit sensiblement notre facture de chauffage cet hiver.",
      },
    ],
    certs: [
      "Qualité ISO 9001:2015",
      "Déclaration de Conformité CE",
      "Enregistrement Export Européen",
      "Conformité Chimique REACH",
    ],
    certsTitle: "Certifications et Documents",
  },
};

export default function TrustProofs() {
  const { lang } = useLang();
  const t = c[lang];

  return (
    <section className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
            {t.tag}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary mb-4">{t.h2}</h2>
          <p className="text-secondary/65 max-w-2xl mx-auto text-lg">{t.lead}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {t.stats.map((s) => (
            <div key={s.label} className="text-center bg-primary-xlight rounded-2xl py-8 px-4 border border-primary/10">
              <div className="text-4xl font-black text-primary">{s.val}</div>
              <div className="text-sm text-secondary/65 mt-2 font-medium">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Reviews */}
        <div className="grid md:grid-cols-3 gap-6">
          {t.reviews.map((r) => (
            <div key={r.name} className="bg-secondary-light rounded-2xl p-6 border border-gray-100">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.stars }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-secondary/75 leading-relaxed mb-4 italic">&quot;{r.text}&quot;</p>
              <div>
                <div className="font-bold text-secondary text-sm">{r.name}</div>
                <div className="text-xs text-secondary/50">{r.city}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-secondary rounded-2xl p-8">
          <h3 className="text-white font-bold text-lg mb-6 text-center">{t.certsTitle}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.certs.map((cert) => (
              <div key={cert} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-white/80 text-sm font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
