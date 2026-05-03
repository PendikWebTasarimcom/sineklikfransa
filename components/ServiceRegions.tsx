"use client";

import { useLang } from "@/lib/LanguageContext";

const regions = [
  {
    name: { tr: "Île-de-France", fr: "Île-de-France" },
    cities: { tr: "Paris, Versailles, Boulogne-Billancourt, Saint-Denis", fr: "Paris, Versailles, Boulogne-Billancourt, Saint-Denis" },
    climate: {
      tr: "12 milyonluk nüfusuyla Fransa'nın en kalabalık bölgesi. Seine kıyılarında yaz aylarında sivrisinek popülasyonu oldukça fazladır. Paris'teki kapalı avlular ve tarihi binalara <strong>plise sineklik</strong> uygulaması çok yaygındır.",
      fr: "La région la plus peuplée de France avec 12 millions d'habitants. Les bords de Seine abritent une forte population de moustiques en été. Les cours fermées des immeubles haussmanniens sont de parfaits terrains pour la <strong>moustiquaire plissée</strong>.",
    },
    demand: { tr: "Yüksek", fr: "Élevée" },
    delivery: "4–7",
    color: "#404e5e",
  },
  {
    name: { tr: "Provence-Alpes-Côte d'Azur", fr: "Provence-Alpes-Côte d'Azur" },
    cities: { tr: "Marsilya, Nice, Toulon, Aix-en-Provence", fr: "Marseille, Nice, Toulon, Aix-en-Provence" },
    climate: {
      tr: "Akdeniz iklimi ve uzun yazlar, böcek faaliyetini yılın 8 ayına yayar. Kaplan sivrisineği (Aedes albopictus) bu bölgeden Fransa'ya girmiş; <em>tüm departmanlar etkilenmiş durumdadır.</em> Plise ve zip perde talebi bölgede sürekli artar.",
      fr: "Le climat méditerranéen et les longs étés étendent l'activité des insectes sur 8 mois. Le moustique tigre (Aedes albopictus) est entré en France par cette région. <em>Tous les départements sont touchés.</em> La demande en stores plissés et zip est en hausse constante.",
    },
    demand: { tr: "Çok Yüksek", fr: "Très Élevée" },
    delivery: "5–9",
    color: "#e07a54",
  },
  {
    name: { tr: "Occitanie", fr: "Occitanie" },
    cities: { tr: "Toulouse, Montpellier, Nîmes, Perpignan", fr: "Toulouse, Montpellier, Nîmes, Perpignan" },
    climate: {
      tr: "Garonne ve Hérault havzaları, yaz ortasında oldukça sıcak ve kurak bir iklim sunar. Akşamları esen ılık esintiler <u>açık pencerelerde sineksiz oturma</u> ihtiyacını zorunlu kılar. Honeycomb perde ise bölge evlerinin yalıtım gereksinimini karşılar.",
      fr: "Les bassins du Garonne et de l'Hérault offrent un été chaud et sec. Les brises tièdes du soir rendent indispensable la <u>protection anti-insectes fenêtre ouverte</u>. Le store cellulaire répond aux besoins d'isolation des maisons de la région.",
    },
    demand: { tr: "Çok Yüksek", fr: "Très Élevée" },
    delivery: "5–9",
    color: "#83bd81",
  },
  {
    name: { tr: "Nouvelle-Aquitaine", fr: "Nouvelle-Aquitaine" },
    cities: { tr: "Bordeaux, Limoges, Pau, La Rochelle, Bayonne", fr: "Bordeaux, Limoges, Pau, La Rochelle, Bayonne" },
    climate: {
      tr: "Atlantik kıyısı boyunca uzanan bu geniş bölge, nemli ve ılık bir iklime sahiptir. Bataklık ve göl alanları (Landes, Médoc) sivrisinek üremesine oldukça elverişlidir. <strong>Sabit sineklik ve plise sineklik</strong> kombinasyonu çokça tercih edilir.",
      fr: "Cette vaste région longeant la côte Atlantique bénéficie d'un climat doux et humide. Les zones marécageuses (Landes, Médoc) sont propices à la prolifération des moustiques. La combinaison <strong>moustiquaire fixe et plissée</strong> est très prisée.",
    },
    demand: { tr: "Yüksek", fr: "Élevée" },
    delivery: "5–9",
    color: "#5097ae",
  },
  {
    name: { tr: "Auvergne-Rhône-Alpes", fr: "Auvergne-Rhône-Alpes" },
    cities: { tr: "Lyon, Grenoble, Clermont-Ferrand, Annecy, Chambéry", fr: "Lyon, Grenoble, Clermont-Ferrand, Annecy, Chambéry" },
    climate: {
      tr: "Rhône vadisi, yaz aylarında sıcaklığın 35°C'yi aştığı yerlerden biridir. Lyon'daki tarihi \"traboules\" yapılarında ve göl kıyısı konutlarında böcek sorunu belgelidir. <em>Zip perde</em>, Mistral rüzgarına karşı da etkin bir çözüm sunar.",
      fr: "La vallée du Rhône est l'une des zones où les températures dépassent 35°C en été. La présence d'insectes est documentée dans les traboules lyonnaises et les résidences lacustres. <em>Le store zip</em> offre également une protection efficace contre le vent du Mistral.",
    },
    demand: { tr: "Yüksek", fr: "Élevée" },
    delivery: "5–8",
    color: "#8a6ba8",
  },
  {
    name: { tr: "Grand Est", fr: "Grand Est" },
    cities: { tr: "Strasbourg, Metz, Reims, Mulhouse, Nancy", fr: "Strasbourg, Metz, Reims, Mulhouse, Nancy" },
    climate: {
      tr: "Alsace ve Lorraine geçişleri, kıta ikliminin en belirgin yaşandığı alanlardır. Yaz yağışları ren böceği ve sivrisinek popülasyonlarını besler. Enerji verimliliği yüksek <strong>honeycomb perdelere</strong> olan talep, kış için de geçerlidir.",
      fr: "Les transitions entre Alsace et Lorraine sont les zones à climat continental le plus marqué. Les pluies estivales favorisent les populations de moustiques. La demande pour les <strong>stores cellulaires</strong> à haute efficacité énergétique s'étend aussi à l'hiver.",
    },
    demand: { tr: "Orta-Yüksek", fr: "Moyenne-Élevée" },
    delivery: "5–8",
    color: "#b5973a",
  },
  {
    name: { tr: "Hauts-de-France", fr: "Hauts-de-France" },
    cities: { tr: "Lille, Amiens, Calais, Dunkerque, Roubaix", fr: "Lille, Amiens, Calais, Dunkerque, Roubaix" },
    climate: {
      tr: "Kuzey Fransa'nın nemli ve yağışlı iklimi, yaz sıcağıyla birleşince böcek aktivitesini hızlandırır. Liman kentlerindeki konutlar özellikle akşamları rahatsız edici böcek nüfusuyla mücadele eder. Jaluzi perde tercihinde kolay temizlenebilir yüzeyler ön plana çıkar.",
      fr: "Le climat humide du Nord, combiné à la chaleur estivale, accélère l'activité des insectes. Les logements des villes portuaires luttent notamment contre les insectes le soir. La facilité de nettoyage est un critère clé dans le choix du store vénitien.",
    },
    demand: { tr: "Orta", fr: "Moyenne" },
    delivery: "5–8",
    color: "#4e7a9e",
  },
  {
    name: { tr: "Normandie", fr: "Normandie" },
    cities: { tr: "Rouen, Caen, Le Havre, Cherbourg, Évreux", fr: "Rouen, Caen, Le Havre, Cherbourg, Évreux" },
    climate: {
      tr: "Atlantik'in etkisiyle sürekli değişken bir iklim hüküm sürer. Yaz ve ilkbaharda Seine vadisi boyunca böcek yoğunluğu artar. <em>Hem sineklik hem de perde</em> işlevi üstlenebilen çift katlı sistemler tercih edilir.",
      fr: "Un climat changeant sous influence atlantique. La densité d'insectes augmente au printemps et en été le long de la vallée de la Seine. On préfère les systèmes polyvalents <em>associant moustiquaire et rideau</em>.",
    },
    demand: { tr: "Orta", fr: "Moyenne" },
    delivery: "5–8",
    color: "#6aab68",
  },
  {
    name: { tr: "Bretagne", fr: "Bretagne" },
    cities: { tr: "Rennes, Brest, Quimper, Lorient, Saint-Brieuc", fr: "Rennes, Brest, Quimper, Lorient, Saint-Brieuc" },
    climate: {
      tr: "Okyanus iklimiyle yıl boyunca nemli kalan Bretagne, kıyı bölgelerinde tatlı su birikintileri nedeniyle yoğun böcek aktivitesi barındırır. Açık hava yaşamına alışkın Bretonların balkon ve teras düzenlemelerinde zip perde çözümü giderek yaygınlaşmaktadır.",
      fr: "La Bretagne, humide toute l'année avec son climat océanique, abrite une forte activité d'insectes dans les zones côtières grâce aux eaux douces stagnantes. Le store zip se généralise dans les aménagements de balcons et terrasses des Bretons.",
    },
    demand: { tr: "Orta", fr: "Moyenne" },
    delivery: "6–9",
    color: "#404e5e",
  },
  {
    name: { tr: "Pays de la Loire", fr: "Pays de la Loire" },
    cities: { tr: "Nantes, Le Mans, Angers, Saint-Nazaire", fr: "Nantes, Le Mans, Angers, Saint-Nazaire" },
    climate: {
      tr: "Loire nehri boyunca uzanan geniş vadiler ve sulakalanlar, Mayıs'tan Eylül'e kadar aktif böcek üremesine sahne olur. Nantes şehrinin hızlı büyümesi, yeni konut projelerinde sineklik talebini sürekli canlı tutar.",
      fr: "Les vastes vallées et zones humides le long de la Loire accueillent une reproduction active des insectes de mai à septembre. La croissance rapide de Nantes maintient une demande soutenue en moustiquaires dans les nouveaux projets résidentiels.",
    },
    demand: { tr: "Orta-Yüksek", fr: "Moyenne-Élevée" },
    delivery: "5–9",
    color: "#83bd81",
  },
  {
    name: { tr: "Centre-Val de Loire", fr: "Centre-Val de Loire" },
    cities: { tr: "Orléans, Tours, Blois, Chartres, Bourges", fr: "Orléans, Tours, Blois, Chartres, Bourges" },
    climate: {
      tr: "Fransa'nın kalbinde yer alan bu bölge, Haziran-Ağustos döneminde sıcak ve kuru havalere ev sahipliği yapar. Tarihî şatolar çevresindeki su yapıları, sivrisinek popülasyonunu besleyen sakin sulama alanları oluşturur.",
      fr: "Située au cœur de la France, cette région connaît des étés chauds et secs de juin à août. Les douves et bassins autour des châteaux historiques constituent des zones de reproduction pour les moustiques.",
    },
    demand: { tr: "Orta", fr: "Moyenne" },
    delivery: "5–8",
    color: "#5097ae",
  },
  {
    name: { tr: "Bourgogne-Franche-Comté", fr: "Bourgogne-Franche-Comté" },
    cities: { tr: "Dijon, Besançon, Mâcon, Belfort, Auxerre", fr: "Dijon, Besançon, Mâcon, Belfort, Auxerre" },
    climate: {
      tr: "Kıta iklimiyle sert kışlar ve sıcak yazların bir arada yaşandığı bu bölgede, <strong>hem ısı yalıtımı hem de böcek koruması</strong> sağlayan sistemlere talep güçlüdür. Honeycomb perde ve plise sineklik kombinasyonu öne çıkar.",
      fr: "Avec ses hivers rigoureux et ses étés chauds, la demande est forte pour des systèmes offrant à la fois <strong>isolation thermique et protection anti-insectes</strong>. La combinaison store cellulaire et moustiquaire plissée se distingue.",
    },
    demand: { tr: "Orta-Yüksek", fr: "Moyenne-Élevée" },
    delivery: "5–9",
    color: "#b5973a",
  },
  {
    name: { tr: "Corse", fr: "Corse" },
    cities: { tr: "Ajaccio, Bastia, Porto-Vecchio, Corte", fr: "Ajaccio, Bastia, Porto-Vecchio, Corte" },
    climate: {
      tr: "Akdeniz'in ortasındaki bu ada, yıl boyunca yoğun böcek faaliyetiyle bilinir. Tatil evleri ve küçük otellerde <em>plise sineklik</em> vazgeçilmez bir donanım haline gelmiştir. Özel ölçü gerektiren dar pencereler için profil kesimi standart üretimle karşılanır.",
      fr: "Cette île méditerranéenne est connue pour une activité entomologique intense tout au long de l'année. La <em>moustiquaire plissée</em> est devenue un équipement indispensable dans les maisons de vacances et petits hôtels. Les fenêtres atypiques sont traitées par découpe de profils sur mesure.",
    },
    demand: { tr: "Yüksek", fr: "Élevée" },
    delivery: "6–10",
    color: "#e07a54",
  },
];

export default function ServiceRegions() {
  const { lang } = useLang();

  const tableHeaders = lang === "tr"
    ? ["Bölge", "Başlıca Şehirler", "Teslimat (İş Günü)", "Talep"]
    : ["Région", "Villes Principales", "Livraison (Jours Ouvrés)", "Demande"];

  return (
    <section id="bolgeler" className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
            {lang === "tr" ? "Hizmet Bölgeleri" : "Zones de Service"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary mb-4">
            {lang === "tr" ? "Fransa'nın 13 Bölgesine Teslimat" : "Livraison dans les 13 Régions de France"}
          </h2>
          <p className="text-secondary/65 max-w-2xl mx-auto text-lg">
            {lang === "tr"
              ? "Türkiye'den Fransa'nın Korsika dahil her köşesine 4–10 iş gününde kapıda teslim. Kaplan sivrisineği artık Paris'ten Marsilya'ya tüm Fransa'da yaygın; koruma artık bir lüks değil, zorunluluk."
              : "Livraison de Turquie dans chaque coin de France, y compris la Corse, en 4 à 10 jours ouvrés. Le moustique tigre est désormais présent partout en France, de Paris à Marseille; la protection n'est plus un luxe, c'est une nécessité."}
          </p>
        </div>

        {/* Tiger mosquito alert */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <div className="text-2xl flex-shrink-0">⚠️</div>
            <div>
              <h3 className="font-bold text-secondary mb-1">
                {lang === "tr" ? "Kaplan Sivrisineği Uyarısı" : "Alerte Moustique Tigre"}
              </h3>
              <p className="text-sm text-secondary/70 leading-relaxed">
                {lang === "tr"
                  ? "Santé Publique France verilerine göre 2023 itibarıyla 78 Fransız departmanı Aedes albopictus (kaplan sivrisineği) tehdidi altındadır. Bu tür gündüz saatlerinde ısırdığı için kaçınmak çok daha güçtür. Tek gerçek çözüm: fiziksel bariyer — sineklik ve kapalı perde sistemleri."
                  : "Selon les données de Santé Publique France, 78 départements français sont concernés par l'Aedes albopictus (moustique tigre) en 2023. Cette espèce pique en journée, rendant l'évitement très difficile. La seule vraie solution : la barrière physique — moustiquaires et systèmes de store fermé."}
              </p>
            </div>
          </div>
        </div>

        {/* Summary table */}
        <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
          <table className="data-table">
            <thead>
              <tr>
                {tableHeaders.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {regions.map((r) => (
                <tr key={r.name.tr}>
                  <td className="font-semibold text-secondary">{r.name[lang]}</td>
                  <td className="text-xs">{r.cities[lang]}</td>
                  <td>
                    <span className="region-badge">{r.delivery} {lang === "tr" ? "gün" : "jours"}</span>
                  </td>
                  <td>
                    <span
                      className="region-badge"
                      style={{ backgroundColor: r.color + "20", color: r.color }}
                    >
                      {r.demand[lang]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Region detail cards — first 6 only for page length */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {regions.slice(0, 6).map((r) => (
            <div key={r.name.tr} className="bg-secondary-light rounded-2xl p-6 border border-gray-100">
              <div
                className="w-3 h-3 rounded-full mb-3"
                style={{ backgroundColor: r.color }}
              />
              <h3 className="font-bold text-secondary mb-1">{r.name[lang]}</h3>
              <p className="text-xs text-secondary/50 mb-3">{r.cities[lang]}</p>
              <div
                className="text-sm text-secondary/70 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: r.climate[lang] }}
              />
              <div className="mt-4 flex items-center justify-between">
                <span className="region-badge">{r.delivery} {lang === "tr" ? "iş günü" : "jours ouvrés"}</span>
                <span
                  className="region-badge text-xs"
                  style={{ backgroundColor: r.color + "15", color: r.color }}
                >
                  {r.demand[lang]}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Remaining 7 regions in compact list */}
        <div className="bg-primary-xlight rounded-2xl p-6">
          <h3 className="font-bold text-secondary mb-5 text-center">
            {lang === "tr" ? "Diğer Bölgeler" : "Autres Régions"}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {regions.slice(6).map((r) => (
              <div key={r.name.tr} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-primary/10">
                <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: r.color }} />
                <div>
                  <div className="font-semibold text-secondary text-sm">{r.name[lang]}</div>
                  <div className="text-xs text-secondary/50">{r.cities[lang]}</div>
                  <div className="text-xs text-primary mt-1 font-medium">{r.delivery} {lang === "tr" ? "iş günü" : "j. ouvrés"}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
