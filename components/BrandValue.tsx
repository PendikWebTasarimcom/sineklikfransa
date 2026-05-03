"use client";

import { useLang } from "@/lib/LanguageContext";

const c = {
  tr: {
    tag: "Marka Değeri",
    h2: "\"Fenetre\" Fransa'da Pencere Demek",
    intro: "Marka adımız tesadüf değil; Fransızcada \"pencere\" anlamına gelen <em>fenêtre</em> sözcüğünden ilham alındı. Bu tercih, ürünlerimizin nereye hitap ettiğini ve neye hizmet ettiğini özetliyor.",
    body1: "<strong>Fenetre Systems</strong>, 2008'den bu yana Gebze'deki üretim tesisinde alüminyum işleme, kumaş seçimi ve mekanik montaj süreçlerini tek çatı altında yönetmektedir. Yıllar içinde edinilen tecrübe, salt bir üretim kapasitesinden çok daha derin bir <u>kalite kültürüne</u> dönüşmüştür.",
    body2: "Avrupa pazarına açıldığımız günden itibaren Fransız tüketicinin beklentilerini öğrenmek için sahada çalıştık. Ürünlerimizin <strong>demonte paketleme sistemi</strong>, uluslararası kargo süreçlerine göre özel tasarlanmıştır; her parça numaralandırılmış torbalarda yolculuğunu tamamlar.",
    values: [
      { num: "01", title: "Üretim Kalitesi", text: "Her profil CNC makinesinden çıkar. Toleranslar 0,1 mm'nin altında tutulur." },
      { num: "02", title: "Malzeme Seçimi", text: "Tedarikçi değerlendirmesi yılda iki kez yapılır. Standart altı malzeme reddedilir." },
      { num: "03", title: "Paketleme", text: "Hasar görmeden ulaşmak için çift katmanlı köpük ve mukavva kombine ambalaj." },
      { num: "04", title: "Teslimat", text: "Fransa'nın tüm departmanlarına 4–10 iş gününde, adrese teslim." },
    ],
  },
  fr: {
    tag: "Valeur de Marque",
    h2: "\"Fenetre\" Signifie Fenêtre en Français",
    intro: "Le nom de notre marque n'est pas un hasard ; il s'inspire directement du mot français <em>fenêtre</em>. Ce choix résume à lui seul notre vocation et notre marché cible.",
    body1: "<strong>Fenetre Systems</strong> gère depuis 2008, dans son usine de Gebze, l'ensemble des étapes de production : usinage de l'aluminium, sélection des tissus et assemblage mécanique. Cette maîtrise de bout en bout a créé une véritable <u>culture qualité</u>, bien au-delà d'une simple capacité industrielle.",
    body2: "Depuis notre entrée sur le marché européen, nous avons travaillé sur le terrain pour comprendre les attentes des consommateurs français. Notre <strong>système d'emballage démonté</strong> est spécialement conçu pour le transport international ; chaque pièce voyage dans des sachets numérotés.",
    values: [
      { num: "01", title: "Qualité de Production", text: "Chaque profil sort d'une machine CNC. Les tolérances sont inférieures à 0,1 mm." },
      { num: "02", title: "Sélection des Matériaux", text: "Les fournisseurs sont évalués deux fois par an. Les matériaux non conformes sont rejetés." },
      { num: "03", title: "Emballage", text: "Double couche mousse + carton pour une livraison sans dommages, à chaque fois." },
      { num: "04", title: "Livraison", text: "Dans tous les départements français en 4–10 jours ouvrés, à domicile." },
    ],
  },
};

export default function BrandValue() {
  const { lang } = useLang();
  const t = c[lang];

  return (
    <section className="section-pad bg-secondary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div className="space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold">
              {t.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary">{t.h2}</h2>
            <p
              className="text-secondary/75 text-lg leading-relaxed"
              dangerouslySetInnerHTML={{ __html: t.intro }}
            />
            <p
              className="text-secondary/70 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: t.body1 }}
            />
            <p
              className="text-secondary/70 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: t.body2 }}
            />
          </div>

          {/* Right — values grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {t.values.map((v) => (
              <div key={v.num} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="text-4xl font-black text-primary/20 leading-none mb-3">{v.num}</div>
                <h3 className="font-bold text-secondary text-base mb-2">{v.title}</h3>
                <p className="text-sm text-secondary/65 leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fact bar */}
        <div className="mt-14 rounded-2xl bg-secondary p-8 grid sm:grid-cols-3 gap-6 text-center">
          {[
            lang === "tr"
              ? ["2008", "Kuruluş Yılı"]
              : ["2008", "Année de Création"],
            lang === "tr"
              ? ["12 Ülke", "İhracat Pazarı"]
              : ["12 Pays", "Marchés à l'Export"],
            lang === "tr"
              ? ["ISO 9001", "Kalite Yönetimi"]
              : ["ISO 9001", "Management Qualité"],
          ].map(([val, label]) => (
            <div key={label}>
              <div className="text-3xl font-black text-primary">{val}</div>
              <div className="text-white/60 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
