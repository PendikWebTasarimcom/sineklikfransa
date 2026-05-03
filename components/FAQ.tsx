"use client";

import { useLang } from "@/lib/LanguageContext";

const faqs = {
  tr: [
    {
      q: "Fransa'ya sineklik siparişi nasıl verilir?",
      a: "Sipariş süreci tamamen dijital yürür. WhatsApp veya e-posta üzerinden pencere ölçülerinizi paylaşın; 24 saat içinde kişiselleştirilmiş teklifiniz hazır olur. Ödeme onaylandıktan sonra üretim başlar ve ürün Fransa adresinize doğrudan teslim edilir. Türkiye'ye gelmenize ya da bir aracıya ihtiyacınız yoktur.",
    },
    {
      q: "Teslimat süresi gerçekten 4–10 gün içinde mi?",
      a: "Evet. Üretim süreci tamamlandıktan sonra kargo kolisi Fransa'ya yönlendirilir. Paris ve Lyon gibi büyük şehirlere 4–6 iş günü, Korsika ve kırsal bölgelere 8–10 iş günü gibi bir süre öngörülmektedir. Kesin teslimat tarihi, sipariş onay aşamasında bildirilir. Takip numarası kargo çıkışının hemen ardından iletilir.",
    },
    {
      q: "Plise sineklik ile sabit sineklik arasındaki fark nedir?",
      a: "Sabit sineklik, pencereye tek parça olarak monte edilir ve yerinden oynatılmaz. Plise sineklik ise yay mekanizmasıyla katlanır; pencereyi tam açtığınızda sistem yalnızca birkaç santimetre yer kaplar. Fransa'nın yaygın kanatli pencere tipine (fenêtre battante) en uygun model plise sinekliktir. Sabit sineklik ise sürgülü veya tek yönlü açılan pencereler için daha avantajlıdır.",
    },
    {
      q: "Ürünler CE sertifikalı mı, Avrupa normlarını karşılıyor mu?",
      a: "Evet. Tüm ürünlerimiz CE uygunluk beyanıyla teslim edilir. Alüminyum profiller EN 755-2 standardını karşılar; yüzey kaplama EN 12206-1 normu dahilinde test edilir. REACH kimyasal uyumu belgesi mevcuttur. Bu belgeler talep halinde sipariş aşamasında iletilir.",
    },
    {
      q: "Özel ölçü üretim yapılıyor mu?",
      a: "Kesinlikle. Her sipariş bireysel ölçüye göre üretilir. Fransa'daki tarihi binalarda sıkça karşılaşılan standart dışı pencere boyutları sorun teşkil etmez. Minimum 40 cm, maksimum 300 cm genişlik ve yükseklik aralığında üretim gerçekleştirilir. Yuvarlak veya trapez formlar için ise farklı profil kesim seçenekleri mevcuttur.",
    },
    {
      q: "Honeycomb perde gerçekten enerji tasarrufu sağlar mı?",
      a: "Bağımsız test sonuçları, çift hücreli honeycomb perdenin kış döneminde pencere yüzeyinden olan ısı kaybını yüzde kırka kadar azalttığını göstermektedir. Bu oran, Fransa'nın RE2020 enerji direktifine uyumu destekler. Yaz aylarında ise sıcak havanın iç mekâna girişini de yavaşlatır. Tek hücreli model giriş seviyesi tasarruf sağlarken, üç hücreli varyant en yüksek performansı sunar.",
    },
    {
      q: "Zip perde dış mekânda kullanıma uygun mu?",
      a: "Evet. Zip perde, açık alanlara yönelik tasarlanmış özel kumaşlarla üretilir. Fermuarlı kılavuz sistemi sayesinde rüzgarda bile kumaş yerinden oynamaz. UV koruma faktörü yüzde doksan üzerindedir. Balkon ve teras uygulamalarında yaygın olarak tercih edilir. Fransa'nın Atlantik kıyılarında ve Mistral rüzgarının etkili olduğu Rhône vadisinde özellikle talep görmektedir.",
    },
    {
      q: "Kargo ücreti nasıl hesaplanır, ne kadar?",
      a: "Kargo ücreti siparişin ağırlığına ve hacmine göre belirlenir. Fransa'nın büyük şehirleri için kargo maliyeti teklif aşamasında net olarak paylaşılır. Belirli bir minimum sipariş tutarının üzerindeki büyük siparişlerde kargo ücretsiz olabilir. Kesin bilgi için WhatsApp üzerinden ölçülerinizi iletmeniz yeterlidir.",
    },
    {
      q: "Ürünler demonte mi, birleşik mi teslim edilir?",
      a: "Tüm ürünler demonte olarak gönderilir. Bu tercih, hem kargo hasarı riskini minimize eder hem de kolinin boyutunu küçülterek nakliye maliyetini düşürür. Her parça numaralandırılmış torbalara ayrılmış şekilde ambalajlanır. Montaj kılavuzu ve QR kodlu video eğitimi kolinin içinde yer alır.",
    },
    {
      q: "Kurulum için usta tutmak gerekiyor mu?",
      a: "Hayır. Temel el becerisi yeterlidir. Montaj işlemi vidalı desteksiz gerçekleşir; yalnızca yapıştırma veya klips sistemleriyle pencere kasasına sabitleme yapılır. Ortalama bir ürün 15–30 dakika içinde takılabilir. Herhangi bir adımda tıkanırsanız video çağrısı desteği sağlıyoruz.",
    },
    {
      q: "Renk seçenekleri nelerdir?",
      a: "Beyaz, antrasit gri, RAL 7016 koyu gri, kahverengi ve ham alüminyum standart seçeneklerdir. Özel RAL rengi talepleri belirli minimum sipariş miktarında karşılanabilir. Kumaşlarda ise krem, gri, bej, siyah ve beyaz başta olmak üzere geniş bir renk koleksiyonu sunulmaktadır.",
    },
    {
      q: "Garanti koşulları nedir?",
      a: "Mekanik aksamlar ve profil çerçeveler için 3 yıl, kumaş ve kaplama için 2 yıl garanti uygulanmaktadır. Kullanıcı hatası kaynaklı hasarlar kapsam dışıdır. Garanti kapsamındaki arızalar için ücretsiz yedek parça gönderimi yapılmaktadır. Ürünün kurulumunu belgeleyen fotoğraf ve sipariş numarasını saklayın.",
    },
    {
      q: "Hangi ödeme yöntemleri kabul ediliyor?",
      a: "Banka havalesi, SEPA transferi ve Stripe altyapısı üzerinden uluslararası kart ödemesi kabul edilir. Büyük siparişlerde yüzde elli peşin, yüzde elli kargo çıkışında ödeme seçeneği sunulabilir. Türkiye'den Fransa'ya döviz transferi konusunda müşterilerimize rehberlik etmekteyiz.",
    },
    {
      q: "Bayilik veya toplu satış yapmak mümkün mü?",
      a: "Evet. Fransa'da bayilik sistemi kurulumu için özel koşullar sunulmaktadır. Belirli bir yıllık ciro taahhüdü karşılığında iskonto oranları, promosyon materyalleri ve teknik eğitim desteği sağlanır. Bayilik görüşmeleri için WhatsApp üzerinden iletişime geçebilirsiniz.",
    },
    {
      q: "İade ve değişim politikası nedir?",
      a: "Ölçü hatası bizden kaynaklanıyorsa ürün yeniden üretilir ve ücretsiz gönderilir. Müşteri kaynaklı ölçü hatalarında ise yalnızca malzeme ve kargo bedeli alınarak yeniden üretim yapılır. Hasarlı teslimatlarda kargo şirketiyle birlikte çözüm üretilir; fotoğraflı belgeleme şarttır.",
    },
    {
      q: "Fransa'da kaplan sivrisineği bu kadar yaygın mı?",
      a: "Santé Publique France verilerine göre 2023 itibarıyla 78 Fransız departmanı Aedes albopictus yani kaplan sivrisineği tehdidi altındadır. Bu sayı her yıl artmaktadır. Kaplan sivrisineği gündüz saatlerinde ısırdığından kaçınmak oldukça güçtür. Fiziksel bariyer, yani pencere sinekliği, en etkili ve kalıcı çözüm olarak öne çıkmaktadır.",
    },
    {
      q: "Düet perde ile jaluzi perde arasında nasıl karar veririm?",
      a: "Düet perde gün içinde filtreli tül, gece ise tam karartma sağlar; ışık kontrolü ön planda. Jaluzi perde ise lamel açısını ayarlayarak hem ışık hem de hava akışını yönetmenizi sağlar; daha pratik bir mimari katkısı vardır. Yüksek nem ortamlarında jaluzi perde alüminyum lamelinin bakımı kolaydır. Oturma odaları ve yatak odaları için düet, ofis ve mutfak için jaluzi daha çok tercih edilir.",
    },
    {
      q: "Toplu konut veya otel projeleri için özel fiyat var mı?",
      a: "Evet. On ve üzeri oda veya daire kapsayan projelerde birim fiyata özel indirim uygulanır. Proje kapsamına göre aynı ölçüleri tekrarlayan siparişlerde kalıp maliyeti düşer ve birim maliyet azalır. Büyük projeler için ileri tarihli üretim planlaması da yapılabilmektedir.",
    },
    {
      q: "Ölçüyü hatalı gönderirsem ne olur?",
      a: "Ölçü rehberimiz resimli ve adım adım hazırlanmıştır; hata oranı düşüktür. Yine de yanlış ölçü gönderilmesi durumunda, üretim başlamadan önce geri bildirim yapılır. Üretim başladıktan sonraki aşamada ise ek maliyet talep edilmeden ürün boyutunda makul ayarlamalar yapılabilir.",
    },
    {
      q: "Tüm Fransa bölgelerine teslimat yapılıyor mu, Korsika dahil mi?",
      a: "Evet. Korsika, Mayotte, Réunion ve Fransa'nın denizaşırı toprakları dahil olmak üzere tüm Fransız adreslerine teslimat gerçekleştiriyoruz. Adacıl konumlara teslimat süresi biraz uzayabilir; ancak kargo hattı kesilmemektedir. Korsika için ortalama teslimat süresi 6–10 iş günüdür.",
    },
    {
      q: "Plise perdenin avantajları nedir, neden tercih edilmeli?",
      a: "Plise perde, ışık kırılması ve gizlilik konusunda dengeli bir performans sunar. Özellikle çatı katı daireler ve eğik tavan pencereleri için standart perdeler yetersiz kalır; bu boşluğu yalnızca plise perde doldurur. Katlama mekanizması pencereyi yarı açık bırakma imkânı tanır. Renk ve geçirgenlik seçenekleri oldukça geniştir.",
    },
  ],
  fr: [
    {
      q: "Comment commander une moustiquaire pour la France ?",
      a: "Toute la procédure se déroule en ligne. Envoyez vos mesures de fenêtre par WhatsApp ou e-mail ; votre devis personnalisé est prêt en 24 heures. Dès confirmation du paiement, la production commence et le produit est livré directement à votre adresse en France. Aucun déplacement en Turquie ni intermédiaire n'est nécessaire.",
    },
    {
      q: "La livraison est-elle vraiment assurée en 4 à 10 jours ?",
      a: "Oui. Une fois la production terminée, le colis est acheminé vers la France. Pour les grandes villes comme Paris et Lyon, comptez 4 à 6 jours ouvrés ; pour la Corse et les zones rurales, 8 à 10 jours. La date de livraison précise est communiquée à la confirmation de commande. Le numéro de suivi est transmis dès l'expédition.",
    },
    {
      q: "Quelle est la différence entre moustiquaire plissée et moustiquaire fixe ?",
      a: "La moustiquaire fixe se pose en un seul bloc et ne se déplace pas. La moustiquaire plissée se plie grâce à un mécanisme à ressort ; lorsque la fenêtre est grande ouverte, le système n'occupe que quelques centimètres. Pour la fenêtre battante typique des logements français, la moustiquaire plissée est la solution la plus adaptée. La moustiquaire fixe convient mieux aux fenêtres coulissantes ou à un seul vantail.",
    },
    {
      q: "Les produits sont-ils certifiés CE et conformes aux normes européennes ?",
      a: "Oui. Tous nos produits sont livrés avec une déclaration de conformité CE. Les profils aluminium satisfont la norme EN 755-2 ; le revêtement de surface est testé selon la norme EN 12206-1. Un document de conformité chimique REACH est disponible. Ces attestations peuvent être fournies sur demande lors de la commande.",
    },
    {
      q: "Peut-on commander sur mesure ?",
      a: "Absolument. Chaque commande est produite selon les dimensions individuelles du client. Les fenêtres atypiques des immeubles anciens en France ne posent aucun problème. La production couvre une largeur et une hauteur de 40 cm à 300 cm. Pour les formes rondes ou trapézoïdales, des options de découpe de profils spéciales sont disponibles.",
    },
    {
      q: "Le store cellulaire génère-t-il vraiment des économies d'énergie ?",
      a: "Les résultats de tests indépendants montrent que le store cellulaire double couche réduit les pertes de chaleur par la surface vitrée jusqu'à 40% en hiver. Ce niveau de performance soutient la conformité à la réglementation RE2020 en France. En été, il ralentit également la pénétration de la chaleur. Le modèle simple cellule offre des économies d'entrée de gamme ; la variante triple cellule atteint les meilleures performances.",
    },
    {
      q: "Le store zip est-il adapté à un usage extérieur ?",
      a: "Oui. Le store zip est produit avec des toiles spéciales conçues pour les espaces ouverts. Grâce au système de guide à fermeture éclair, la toile ne bouge pas même par grand vent. Le facteur de protection UV dépasse 90%. Il est largement utilisé sur les balcons et terrasses. Il est particulièrement demandé sur les côtes atlantiques françaises et dans la vallée du Rhône battue par le Mistral.",
    },
    {
      q: "Comment est calculé le tarif de livraison ?",
      a: "Le frais de transport est déterminé selon le poids et le volume de la commande. Pour les grandes villes françaises, le coût de livraison est clairement indiqué dès le devis. Pour les commandes importantes dépassant un certain montant, la livraison peut être gratuite. Il suffit de nous envoyer vos mesures sur WhatsApp pour obtenir un tarif précis.",
    },
    {
      q: "Les produits sont-ils livrés montés ou démontés ?",
      a: "Tous les produits sont expédiés démontés. Ce choix minimise le risque de dommages pendant le transport et réduit les dimensions du colis. Chaque pièce est conditionnée dans des sachets numérotés. Le guide d'installation et un tutoriel vidéo (QR code) sont inclus dans le colis.",
    },
    {
      q: "Faut-il faire appel à un professionnel pour la pose ?",
      a: "Non. Une habileté manuelle de base suffit. La pose s'effectue sans perçage ; la fixation au cadre de fenêtre se fait uniquement par collage ou clips. Un produit standard peut être installé en 15 à 30 minutes. Si vous bloquez sur une étape, nous proposons un support par appel vidéo.",
    },
    {
      q: "Quelles sont les options de coloris disponibles ?",
      a: "Blanc, gris anthracite, RAL 7016 gris foncé, marron et aluminium brut sont les coloris standard. Les demandes de RAL spéciaux sont acceptées à partir d'une certaine quantité minimum. Pour les tissus, une large gamme est disponible : crème, gris, beige, noir et blanc notamment.",
    },
    {
      q: "Quelles sont les conditions de garantie ?",
      a: "Une garantie de 3 ans s'applique aux mécanismes et cadres de profils, et de 2 ans aux tissus et revêtements. Les dommages causés par une mauvaise utilisation ne sont pas couverts. Les pannes sous garantie donnent lieu à un envoi gratuit de pièces de rechange. Conservez les photos d'installation et le numéro de commande.",
    },
    {
      q: "Le moustique tigre est-il vraiment si répandu en France ?",
      a: "Selon les données de Santé Publique France, 78 départements français sont concernés par l'Aedes albopictus (moustique tigre) en 2023. Ce chiffre augmente chaque année. Comme ce moustique pique en journée, l'évitement est très difficile. La barrière physique — c'est-à-dire la moustiquaire de fenêtre — est la solution la plus efficace et la plus durable.",
    },
    {
      q: "Y a-t-il des tarifs spéciaux pour les projets groupés ou hôteliers ?",
      a: "Oui. Pour les projets comprenant dix chambres ou appartements ou plus, une remise est appliquée au prix unitaire. Pour les commandes répétitives aux mêmes cotes dans un même projet, le coût de gabarit diminue et le coût unitaire baisse. Une planification de production anticipée est également possible pour les grands projets.",
    },
    {
      q: "Quels modes de paiement sont acceptés ?",
      a: "Virement bancaire, transfert SEPA et paiement par carte internationale via Stripe sont acceptés. Pour les commandes importantes, une option 50% à la commande et 50% à l'expédition peut être proposée. Nous guidons nos clients pour les transferts de devises de Turquie vers la France.",
    },
    {
      q: "Est-il possible de devenir revendeur ou distributeur ?",
      a: "Oui. Des conditions spéciales sont proposées pour mettre en place un réseau de revendeurs en France. En échange d'un engagement de chiffre d'affaires annuel, des remises, des supports promotionnels et une formation technique sont fournis. Contactez-nous par WhatsApp pour discuter d'un partenariat.",
    },
  ],
};

const faqSchema = (items: typeof faqs.tr) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
});

export default function FAQ() {
  const { lang } = useLang();
  const items = faqs[lang];

  return (
    <section id="sss" className="section-pad bg-primary-xlight">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* JSON-LD for FAQ (TR only for primary SEO) */}
        {lang === "tr" && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs.tr)) }}
          />
        )}

        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
            {lang === "tr" ? "Sıkça Sorulan Sorular" : "Questions Fréquentes"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary mb-4">
            {lang === "tr"
              ? "Aklınızdaki Her Sorunun Yanıtı"
              : "Toutes les Réponses à vos Questions"}
          </h2>
          <p className="text-secondary/65 text-lg">
            {lang === "tr"
              ? "Fransa'ya sineklik siparişi vermeden önce merak ettiğiniz her konuyu aşağıda bulabilirsiniz."
              : "Retrouvez ci-dessous toutes les informations dont vous avez besoin avant de passer commande."}
          </p>
        </div>

        {/* FAQ accordion — CSS only via <details> */}
        <div className="space-y-3">
          {items.map((item, i) => (
            <details
              key={i}
              className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none">
                <span className="font-semibold text-secondary text-base pr-4">{item.q}</span>
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary-light flex items-center justify-center text-primary">
                  <svg
                    className="faq-arrow w-4 h-4 transition-transform duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-5">
                <div className="h-px bg-gray-100 mb-4" />
                <p className="text-secondary/70 leading-relaxed text-sm">{item.a}</p>
              </div>
            </details>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center bg-white rounded-2xl p-8 border border-primary/10 shadow-sm">
          <p className="text-secondary/70 mb-4">
            {lang === "tr"
              ? "Sorunuzun yanıtını bulamadınız mı? Hemen yazın."
              : "Vous n'avez pas trouvé votre réponse ? Écrivez-nous."}
          </p>
          <a
            href="https://wa.me/905403363873"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow-md"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
