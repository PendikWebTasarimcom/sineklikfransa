"use client";

import { useLang } from "@/lib/LanguageContext";

const c = {
  tr: {
    tag: "Deneyim ve Uzmanlık",
    h2: "15 Yılda Öğrendiklerimiz",
    lead: "Her yanlış bir ders taşır. Şu an sunduğumuz çözümler, sahada edinilmiş bilginin damıtılmış halidir.",
    body: "<strong>Alüminyum profil geometrisi</strong> ile kumaş gerginliği arasındaki denge, yıllar süren prototip testleriyle kuruldu. Fransa'nın nem yüklü kıyı ikliminden İç Fransa'nın sert karasal kışlarına kadar farklı koşullar, ürünlerimizin sınırlarını belirledi. Bugün kullandığımız alaşım bileşimi ve <em>yüzey işlemi kombinasyonu</em>, on yılı aşkın sahadan geri bildirimin ürünüdür.",
    table: {
      headers: ["Alan", "Detay", "Sonuç"],
      rows: [
        ["Alüminyum Profil", "6063-T5 alaşımı, 1,2 mm et kalınlığı", "Hafiflik + yüksek dayanım"],
        ["Yüzey İşlemi", "Elektrostatik toz boya, 60–80 mikron", "Çizilmez, paslanmaz"],
        ["Göz Malzemesi", "18×16 örgü, 0,25 mm fiberglas", "Mükemmel görüş + hava akışı"],
        ["Mekanik Test", "50.000 açma-kapama döngüsü", "Uzun ömürlü mekanizma"],
        ["Kargo Paketi", "Çift katman köpük, mukavva fıçı", "Hasarsız teslimat"],
      ],
    },
    expertiseItems: [
      { title: "Ölçü Hassasiyeti", text: "±0,5 mm tolerans. Standart dışı pencereler için özel profil kesilir." },
      { title: "Renk Sürekliliği", text: "Her lot için renk kartı kontrolü. Aynı projenin parçaları birbiriyle tam eşleşir." },
      { title: "Kargo Danışmanlığı", text: "Fransa operatörleriyle kurulu ilişkiler sayesinde takip numarası anında iletilir." },
      { title: "Kurulum Desteği", text: "Ölçülü çizimli kurulum rehberi her siparişe dahildir. Video destek mevcuttur." },
    ],
  },
  fr: {
    tag: "Expérience et Expertise",
    h2: "Ce que 15 Ans Nous ont Appris",
    lead: "Chaque erreur porte une leçon. Les solutions que nous proposons aujourd'hui sont le fruit d'un savoir distillé sur le terrain.",
    body: "L'équilibre entre la <strong>géométrie du profil aluminium</strong> et la tension du tissu a été mis au point après des années de tests prototypes. Des côtes humides de Bretagne aux hivers rigoureux du Massif Central, les différentes conditions climatiques ont défini les limites de nos produits. <em>La combinaison d'alliage et de traitement de surface</em> que nous utilisons aujourd'hui résulte de plus de dix ans de retours terrain.",
    table: {
      headers: ["Domaine", "Détail", "Résultat"],
      rows: [
        ["Profil Aluminium", "Alliage 6063-T5, épaisseur 1,2 mm", "Légèreté + haute résistance"],
        ["Traitement de Surface", "Laque époxy électrostatique, 60–80 microns", "Anti-rayures, anti-rouille"],
        ["Maille", "Tresse 18×16, fibre de verre 0,25 mm", "Vue dégagée + ventilation"],
        ["Test Mécanique", "50 000 cycles ouverture-fermeture", "Mécanisme longue durée"],
        ["Emballage Colis", "Double mousse + carton renforcé", "Livraison sans dommages"],
      ],
    },
    expertiseItems: [
      { title: "Précision Dimensionnelle", text: "Tolérance ±0,5 mm. Des profils sur mesure pour les fenêtres atypiques." },
      { title: "Cohérence des Couleurs", text: "Contrôle par carte colorimétrique à chaque lot. Correspondance parfaite pour un même chantier." },
      { title: "Conseil Logistique", text: "Relations établies avec des transporteurs français. Numéro de suivi transmis immédiatement." },
      { title: "Aide à la Pose", text: "Guide d'installation avec schémas coté inclus dans chaque commande. Support vidéo disponible." },
    ],
  },
};

export default function Expertise() {
  const { lang } = useLang();
  const t = c[lang];

  return (
    <section className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
            {t.tag}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary mb-4">{t.h2}</h2>
          <p className="text-secondary/65 text-lg">{t.lead}</p>
          <p
            className="mt-4 text-secondary/70 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: t.body }}
          />
        </div>

        {/* Data table */}
        <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
          <table className="data-table">
            <thead>
              <tr>
                {t.table.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.table.rows.map((row, ri) => (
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

        {/* Expertise cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.expertiseItems.map((item) => (
            <div key={item.title} className="bg-primary-xlight rounded-2xl p-6 border border-primary/10">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center mb-4">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="font-bold text-secondary mb-2">{item.title}</h3>
              <p className="text-sm text-secondary/65 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
