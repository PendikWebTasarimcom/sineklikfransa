"use client";

import { useLang } from "@/lib/LanguageContext";

const c = {
  tr: {
    tag: "Malzeme ve Kalite",
    h2: "Avrupa Normlarında Hammadde",
    lead: "Ürünlerimizin ömrü, kullandığımız malzemenin kalitesinden doğrudan beslenir. Bu yüzden hammadde seçiminde fiyat ikinci planda kalır.",
    intro: "<strong>Alüminyum profil alaşımı</strong>, Fransa'nın nemli kıyı iklimine ve İç Fransa'nın aşırı sıcaklarına göre optimize edilmiştir. 6063-T5 standardındaki bu alaşım, hem bükülme direnci hem de ağırlık açısından pencere sistemleri için ideal sonuçlar verir. <em>Toz boya kaplamanın</em> mikron kalınlığı, tuzlu hava ve UV radyasyonuna karşı çalışan ilk savunma hattıdır.",
    body2: "Göz malzemesinde kullandığımız <strong>18×16 fiberglas dokuma</strong>, standart pencere sinekliği için ISO normlarını karşılamaktadır. Göz aralığı yeterince küçüktür; böylece kaplan sivrisineği dahil tüm böcek türleri filtrelenir. Plise sistemlerdeki <em>yay mekanizması</em>, 50.000 döngü testinden sorunsuz geçmektedir.",
    body3: "Her ürün için kullanılan <u>aksam ve bağlantı elemanları</u> çelik veya pirinçten üretilmektedir. Plastik aksam yalnızca geri dönüştürülmüş ABS veya yüksek yoğunluklu PE malzeme ile temin edilir; piyasada sık rastlanan kırılgan PVC aksamlar tercih edilmez.",
    materialsTable: {
      headers: ["Bileşen", "Malzeme", "Standart", "Özellik"],
      rows: [
        ["Çerçeve Profil", "Alüminyum 6063-T5", "EN 755-2", "Hafif, dayanımlı, korozyona dirençli"],
        ["Yüzey Kaplama", "Elektrostatik toz boya", "EN 12206-1", "60–80 µm, UV dirençli"],
        ["Pencere Gözü", "18×16 fiberglas", "ANSI/WDMA", "Sivrisineği filtreler, görüşü bozmaz"],
        ["Yay Sistemi", "Paslanmaz çelik yay", "EN ISO 4217", "50.000+ döngü testi"],
        ["Kılavuz Ray", "Pres alüminyum", "DIN EN 573", "Sürtünmesiz kayma"],
        ["Aksam", "Çelik / pirinç", "DIN 267", "Pas tutmaz, uzun ömürlü"],
      ],
    },
    benefits: [
      { title: "Korozyon Direnci", text: "Tuz spreyi testi: 1.000 saat (ISO 9227). Atlantik kıyılarında ideal." },
      { title: "UV Stabilitesi", text: "500 saat QUV testi. Renk solması beş yılda %5'in altında." },
      { title: "Isıl Stabilite", text: "-20°C ile +70°C arasında mekanik bozulma yok." },
      { title: "Gıda Güvenliği", text: "REACH Yönetmeliği kapsamında tüm kimyasal kısıtlamalara uygun." },
    ],
  },
  fr: {
    tag: "Matériaux et Qualité",
    h2: "Matières Premières aux Normes Européennes",
    lead: "La durée de vie de nos produits dépend directement de la qualité de nos matériaux. C'est pourquoi le prix passe au second plan dans le choix des matières premières.",
    intro: "<strong>L'alliage du profil aluminium</strong> est optimisé pour le climat humide des côtes françaises et les fortes chaleurs de l'intérieur du pays. Cet alliage 6063-T5 offre les résultats idéaux pour les systèmes de fenêtres, tant en résistance à la flexion qu'en légèreté. <em>L'épaisseur en microns du revêtement en poudre</em> constitue la première ligne de défense contre l'air salin et les UV.",
    body2: "La <strong>tresse en fibre de verre 18×16</strong> utilisée comme maille répond aux normes ISO pour les moustiquaires de fenêtres standard. L'espacement de la maille est suffisamment fin pour filtrer toutes les espèces d'insectes, y compris le moustique tigre. <em>Le mécanisme à ressort</em> des systèmes plissés a passé sans problème le test de 50 000 cycles.",
    body3: "Les <u>quincailleries et fixations</u> de chaque produit sont en acier ou en laiton. Les pièces plastiques sont exclusivement en ABS recyclé ou PE haute densité ; les quincailleries PVC fragiles, répandues sur le marché, ne sont pas utilisées.",
    materialsTable: {
      headers: ["Composant", "Matériau", "Norme", "Caractéristique"],
      rows: [
        ["Profil Cadre", "Aluminium 6063-T5", "EN 755-2", "Léger, résistant, anticorrosion"],
        ["Revêtement Surface", "Laque époxy électrostatique", "EN 12206-1", "60–80 µm, résistant UV"],
        ["Maille", "Fibre de verre 18×16", "ANSI/WDMA", "Filtre les insectes, préserve la vue"],
        ["Système Ressort", "Ressort acier inoxydable", "EN ISO 4217", "Test 50 000+ cycles"],
        ["Rail Guide", "Aluminium pressé", "DIN EN 573", "Glissement sans friction"],
        ["Quincaillerie", "Acier / laiton", "DIN 267", "Anti-rouille, longue durée"],
      ],
    },
    benefits: [
      { title: "Résistance à la Corrosion", text: "Test brouillard salin : 1 000 h (ISO 9227). Idéal pour les côtes atlantiques." },
      { title: "Stabilité UV", text: "Test QUV 500 h. Décoloration inférieure à 5% en cinq ans." },
      { title: "Stabilité Thermique", text: "Aucune dégradation mécanique entre -20°C et +70°C." },
      { title: "Sécurité Chimique", text: "Conformité totale aux restrictions chimiques du Règlement REACH." },
    ],
  },
};

export default function ProductQuality() {
  const { lang } = useLang();
  const t = c[lang];

  return (
    <section className="section-pad bg-secondary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
            {t.tag}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary mb-4">{t.h2}</h2>
          <p className="text-secondary/65 text-lg mb-5">{t.lead}</p>
          <p
            className="text-secondary/70 leading-relaxed mb-4"
            dangerouslySetInnerHTML={{ __html: t.intro }}
          />
          <p
            className="text-secondary/70 leading-relaxed mb-4"
            dangerouslySetInnerHTML={{ __html: t.body2 }}
          />
          <p
            className="text-secondary/70 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: t.body3 }}
          />
        </div>

        {/* Materials table */}
        <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
          <table className="data-table">
            <thead>
              <tr>
                {t.materialsTable.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.materialsTable.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} className={ci === 0 ? "font-semibold text-secondary" : ""}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Benefits grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.benefits.map((b) => (
            <div key={b.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center mb-4">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-bold text-secondary mb-2">{b.title}</h3>
              <p className="text-sm text-secondary/65 leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
