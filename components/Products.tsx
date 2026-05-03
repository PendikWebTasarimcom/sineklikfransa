"use client";

import { useLang } from "@/lib/LanguageContext";

const products = {
  tr: {
    sectionTag: "Ürün Kataloğu",
    h2: "Fransa'ya Gönderilen 7 Farklı Sistem",
    lead: "Her pencere farklı bir çözüm bekler. Geniş ürün ailemiz; Fransız evlerinin klasik kanatlarından geniş cam cephelere kadar her türlü ölçüye ve kullanım ihtiyacına yanıt verir.",
    cta: "Teklif İste",
    items: [
      {
        slug: "sineklik",
        name: "Sineklik",
        nameFR: "Moustiquaire",
        color: "#83bd81",
        desc: "Alüminyum profil gövdesiyle şekillenen bu sistem, pencere kasasına geçirilmesi yalnızca birkaç dakika alır. <strong>Sabit sineklik</strong> modeli, özellikle yoğun böcek faaliyetinin yaşandığı Güney Fransa'da tercih edilir. <em>Fiberglas dokuma göz</em>, uzun soluklu bir koruma sunar; nem ve tuzlu deniz havasından etkilenmez.",
        features: ["Alüminyum çerçeve", "Fiberglas veya alüminyum göz", "Çeşitli renk seçenekleri", "Kolayca takılıp sökülebilir"],
      },
      {
        slug: "plise-sineklik",
        name: "Plise Sineklik",
        nameFR: "Moustiquaire Plissée",
        color: "#6aab68",
        desc: "<strong>Plise sineklik</strong>, Fransız konutlarının açılır-kapanır kanatlarına en uygun çözümdür. Yay mekanizmalı körük katlanma sistemi sayesinde pencereyi tam açtığınızda yalnızca birkaç santimetre yer kaplar. <em>Poliester örgü dokusunun</em> inceliği, manzara görünümünü bozmadan kesintisiz hava akışı sağlar.",
        features: ["Körük katlama mekanizması", "Yumuşak yay sistemi", "Çift kanat seçeneği", "Özel ölçü üretimi"],
      },
      {
        slug: "plise-perde",
        name: "Plise Perde",
        nameFR: "Store Plissé",
        color: "#5097ae",
        desc: "<strong>Plise perde</strong>, gün içindeki ışığı yumuşatmak için tasarlanmış hassas bir katlama sistemidir. <em>Bal peteği benzeri kumaş yapısı</em>, dağılan güneş ışığını evin içine dengeli biçimde taşır. Fransa'da özellikle çatı katı daireler ve eğik tavan pencereleri için talep görmektedir.",
        features: ["Çatı pencerelerine uyumlu", "Işık filtreli kumaş seçeneği", "Blackout seçenek", "Kompakt profile"],
      },
      {
        slug: "jaluzi-perde",
        name: "Jaluzi Perde",
        nameFR: "Store Vénitien",
        color: "#8a6ba8",
        desc: "<strong>Jaluzi perde</strong>, alüminyum lamellerinin açı ayarı sayesinde ışık kontrolünde son derece esnektir. 25 mm, 35 mm ve 50 mm lamel genişlikleri mevcuttur. <em>Toz boyalı yüzey işlemi</em>, Fransız mutfak ve banyolarının yüksek nem ortamına karşı tam dayanıklılık sunar.",
        features: ["25 / 35 / 50 mm lamel", "Toz boya kaplama", "Açı ayarlı kontrol", "Çelik aksam"],
      },
      {
        slug: "duet-perde",
        name: "Düet Perde",
        nameFR: "Store Duo",
        color: "#c07a54",
        desc: "<strong>Düet perde</strong>, tek kasette iki farklı kumaş taşır: güneş filtreli tül ve tam karartma katmanı. Gün boyunca mahremiyet istersiniz, gece ise tamamen karartma. <em>Her iki ihtiyacı</em> aynı ray sisteminde çözen bu ürün, Fransa'nın büyük şehirlerindeki site konutlarında yaygın tercih haline gelmiştir.",
        features: ["Çift kumaş tek kasette", "Tam karartma seçeneği", "Zincirsiz motorlu seçenek", "Geniş renk koleksiyonu"],
      },
      {
        slug: "honeycomb-perde",
        name: "Honeycomb Perde",
        nameFR: "Store Cellulaire",
        color: "#b5973a",
        desc: "<strong>Honeycomb perde</strong>, hücresel yapısıyla ısı yalıtımında rakipsiz bir seçenektir. RE2020 enerji direktifine uyum arayan Fransız konut sahipleri bu ürüne yönelmektedir. <em>Tek, çift veya üç katlı hücre</em> seçenekleriyle enerji tasarrufu kademeli olarak artırılabilir; kış aylarında ısı kaybı yüzde kırkın üzerinde azalır.",
        features: ["Tek / çift / üç hücre", "RE2020 enerji uyumu", "Çift taraflı gün-gece", "Tüm pencere tiplerine uyum"],
      },
      {
        slug: "zip-perde",
        name: "Zip Perde",
        nameFR: "Store Zip",
        color: "#4e7a9e",
        desc: "<strong>Zip perde</strong>, kumaşın her iki yanındaki kanallara geçirilen fermuarımsı kılavuz sayesinde rüzgarda bile sabit kalır. Fransa'nın Atlantik kıyıları ve Mistral rüzgarının sert estiği Rhône vadisinde bu özellik belirleyici fark yaratır. <em>Dış mekan kullanımına</em> uygun özel kumaşları UV radyasyonunu yüzde doksanın üzerinde filtreler.",
        features: ["Fermuarlı kılavuz ray", "Rüzgar dirençli yapı", "UV filtreli kumaş", "Motorlu veya manuel seçenek"],
      },
    ],
  },
  fr: {
    sectionTag: "Catalogue Produits",
    h2: "7 Systèmes Expédiés vers la France",
    lead: "Chaque fenêtre appelle une solution différente. Notre gamme complète répond à toutes les configurations — des fenêtres battantes traditionnelles aux grandes baies vitrées modernes.",
    cta: "Demander un Devis",
    items: [
      {
        slug: "sineklik",
        name: "Moustiquaire Fixe",
        nameFR: "Moustiquaire",
        color: "#83bd81",
        desc: "Ce système à cadre aluminium se pose en quelques minutes sur n'importe quelle fenêtre. <strong>La moustiquaire fixe</strong> est particulièrement prisée dans le Sud de la France, où les insectes sont très présents dès le printemps. <em>La maille en fibre de verre</em> résiste à l'humidité et à l'air salin du bord de mer.",
        features: ["Cadre aluminium", "Maille fibre de verre ou alu", "Plusieurs coloris", "Pose et dépose faciles"],
      },
      {
        slug: "plise-sineklik",
        name: "Moustiquaire Plissée",
        nameFR: "Moustiquaire Plissée",
        color: "#6aab68",
        desc: "<strong>La moustiquaire plissée</strong> est la solution idéale pour les fenêtres à deux vantaux. Le mécanisme plissé à ressort se replie discrètement lorsque la fenêtre est ouverte. <em>La grille polyester ultra-fine</em> préserve la vue et assure une ventilation optimale.",
        features: ["Mécanisme plissé à ressort", "Option double vantail", "Sur mesure", "Discret et élégant"],
      },
      {
        slug: "plise-perde",
        name: "Store Plissé",
        nameFR: "Store Plissé",
        color: "#5097ae",
        desc: "<strong>Le store plissé</strong> filtre la lumière tout en habillant élégamment la fenêtre. <em>Son tissu en nid d'abeille</em> diffuse la luminosité de façon douce et homogène. Très demandé pour les fenêtres de toit Velux et les verrières en France.",
        features: ["Compatible fenêtres de toit", "Tissu filtrant ou occultant", "Profil ultra-compact", "Large gamme de couleurs"],
      },
      {
        slug: "jaluzi-perde",
        name: "Store Vénitien",
        nameFR: "Store Vénitien",
        color: "#8a6ba8",
        desc: "<strong>Le store vénitien</strong> en aluminium permet un contrôle précis de la lumière grâce à l'orientation des lames. Disponible en lames 25, 35 et 50 mm. <em>Le laquage époxy</em> assure une résistance totale à l'humidité des cuisines et salles de bains françaises.",
        features: ["Lames 25 / 35 / 50 mm", "Laquage époxy", "Orientation précise", "Accessoires acier"],
      },
      {
        slug: "duet-perde",
        name: "Store Duo",
        nameFR: "Store Duo",
        color: "#c07a54",
        desc: "<strong>Le store duo</strong> réunit deux tissus dans un seul caisson : voilage filtrant pour la journée et occultant total pour la nuit. <em>Cette solution 2 en 1</em> est très appréciée dans les appartements en résidence des grandes villes françaises comme Paris, Lyon et Bordeaux.",
        features: ["Double tissu / caisson unique", "Option occultant total", "Option motorisée", "Large palette"],
      },
      {
        slug: "honeycomb-perde",
        name: "Store Cellulaire",
        nameFR: "Store Cellulaire",
        color: "#b5973a",
        desc: "<strong>Le store cellulaire</strong> est imbattable en isolation thermique grâce à sa structure alvéolaire. Il répond parfaitement aux exigences de la réglementation RE2020 en France. <em>En simple, double ou triple cellule</em>, il peut réduire les pertes de chaleur de plus de 40% en hiver.",
        features: ["Simple / double / triple cellule", "Conforme RE2020", "Effet jour-nuit réversible", "Universel"],
      },
      {
        slug: "zip-perde",
        name: "Store Zip",
        nameFR: "Store Zip",
        color: "#4e7a9e",
        desc: "<strong>Le store zip</strong> reste parfaitement tendu même par grand vent grâce à ses guides latéraux à fermeture éclair. Indispensable sur la côte Atlantique et dans la vallée du Rhône battue par le Mistral. <em>Ses toiles extérieures spéciales</em> filtrent plus de 90% des UV.",
        features: ["Guides zip latéraux", "Résistant au vent", "Toile anti-UV", "Option motorisée"],
      },
    ],
  },
};

function ProductIcon({ color }: { color: string }) {
  return (
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ backgroundColor: color + "20" }}
    >
      <div className="w-6 h-6 rounded-md" style={{ backgroundColor: color }} />
    </div>
  );
}

export default function Products() {
  const { lang } = useLang();
  const c = products[lang];

  return (
    <section id="urunler" className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
            {c.sectionTag}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary mb-4">{c.h2}</h2>
          <p className="text-secondary/70 max-w-2xl mx-auto text-lg">{c.lead}</p>
        </div>

        {/* Products grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {c.items.map((p, i) => (
            <article
              key={p.slug}
              className="product-card rounded-2xl border border-gray-100 bg-white shadow-sm p-6 flex flex-col gap-4"
              id={`urun-${p.slug}`}
            >
              <div className="flex items-start gap-3">
                <ProductIcon color={p.color} />
                <div>
                  {/* Internal link for SEO — links back to homepage with keyword */}
                  <a href="/" className="block font-bold text-secondary text-lg leading-snug hover:text-primary">
                    {p.name}
                  </a>
                  <span className="text-xs text-secondary/50 font-medium">{p.nameFR}</span>
                </div>
              </div>

              <div
                className="text-sm text-secondary/75 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: p.desc }}
              />

              <ul className="space-y-1.5 mt-auto">
                {p.features.map((f, fi) => (
                  <li key={fi} className="flex items-start gap-2 text-xs text-secondary/70">
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                      <svg className="w-2.5 h-2.5 text-primary" fill="currentColor" viewBox="0 0 12 12">
                        <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20sineklik%20fiyat%20bilgisi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 w-full text-center px-4 py-2.5 rounded-xl border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold text-sm transition-colors"
              >
                {c.cta}
              </a>
            </article>
          ))}
        </div>

        {/* Internal link row — SEO keywords */}
        <nav
          className="mt-12 pt-8 border-t border-gray-100"
          aria-label={lang === "tr" ? "Ürün Bağlantıları" : "Liens Produits"}
        >
          <p className="text-xs text-secondary/40 mb-3 text-center font-medium">
            {lang === "tr" ? "Hızlı Erişim:" : "Accès rapide :"}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              ["Sineklik", "/"],
              ["Sineklik Fransa", "/"],
              ["Fransa Sineklik", "/"],
              ["Plise Sineklik", "/"],
              ["Plise Perde", "/"],
              ["Jaluzi Perde", "/"],
              ["Honeycomb Perde", "/"],
              ["Zip Perde", "/"],
              ["Düet Perde", "/"],
              ["Fransa Sineklik Siparişi", "/"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="px-3 py-1 rounded-full bg-primary-light text-primary text-xs font-medium hover:bg-primary hover:text-white transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
