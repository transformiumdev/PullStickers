const fr = {
  nav: { home: "Accueil", categories: "Catégories", shop: "Boutique", about: "À propos", contact: "Contact" },
  ui: {
    menu: "Ouvrir ou fermer le menu", appearance: "Apparence", language: "Langue",
    light: "Thème clair", dark: "Thème sombre", system: "Thème du système",
    order: "Commander", whatsapp: "Écrire sur WhatsApp",
    helloMessage: "Bonjour PullStickers, j'ai une question.",
    orderMessage: (name: string) => `Bonjour PullStickers, je voudrais commander des stickers de la catégorie « ${name} ».`,
  },
  hero: {
    title: "Rendez votre monde", highlight: "plus personnel.",
    text: "Des stickers uniques inspirés de la technologie, de la créativité et du quotidien. Donnez de la personnalité à vos objets préférés.",
    shop: "Découvrir la boutique", categories: "Explorer les catégories",
    imageAlt: "Stickers PullStickers sur un ordinateur, un smartphone et des accessoires",
  },
  collections: {
    badge: "Explorez nos collections", title: "Découvrez nos collections de stickers",
    paragraphs: [
      "Découvrez des stickers inspirés de la technologie, de la programmation, de l'électronique et de la créativité. Chaque collection a son identité et son style.",
      "Développeur, passionné de technologie, amateur d'électronique ou esprit créatif, vous trouverez des designs qui reflètent vos centres d'intérêt.",
      "Personnalisez votre ordinateur, votre carnet, votre téléphone, votre gourde ou votre espace de travail.",
      "Parcourez nos collections et trouvez les stickers qui représentent votre monde.",
    ],
    cta: "Voir tous les stickers",
  },
  categories: {
    development: { name: "Développement", description: "Pour les développeurs et les amoureux du code." },
    technology: { name: "Technologie", description: "Explorez le monde de la technologie." },
    electronics: { name: "Électronique", description: "Pour les passionnés d'électronique et de matériel." },
    creativity: { name: "Créativité", description: "Exprimez votre personnalité créative." },
  },
  shop: { title: "Boutique", text: "Choisissez une catégorie et commandez sur WhatsApp.", all: "Toutes" },
  footer: { tagline: "Votre passion. Votre style. Vos stickers.", help: "Aide", legal: "Informations légales" },
  notFound: { title: "Page introuvable", text: "Cette adresse ne correspond à aucune page.", back: "Revenir à l'accueil" },
  pages: {
    about: { title: "À propos de PullStickers", intro: "PullStickers propose des stickers inspirés de la programmation, de l'informatique, de l'électronique et de la culture numérique.", sections: [
      ["Ce que nous faisons", "Nos stickers physiques sont imprimés à la commande. Des designs numériques sont aussi prévus."],
      ["Où nous sommes", "Nous démarrons en République démocratique du Congo. La devise principale est le franc congolais (CDF)."],
    ] },
    contact: { title: "Contact", intro: "Une question ou une commande ? Écrivez-nous sur WhatsApp.", sections: [["WhatsApp", "+243 849 676 676"]] },
    faq: { title: "Questions fréquentes", intro: "L'essentiel sur les commandes.", sections: [
      ["Comment commander ?", "Appuyez sur « Commander » sur une catégorie. WhatsApp s'ouvre avec un message prérempli."],
      ["Quels sont les prix et les délais ?", "Ils vous sont confirmés sur WhatsApp avant toute commande."],
      ["Les stickers sont-ils en stock ?", "Les stickers physiques sont imprimés à la commande."],
    ] },
    delivery: { title: "Livraison", intro: "Comment se passe la livraison.", sections: [
      ["Zone", "La République démocratique du Congo est notre premier marché."],
      ["Délais et frais", "Ils dépendent de votre adresse et vous sont confirmés sur WhatsApp avant la commande."],
    ] },
    terms: { title: "Conditions de vente", intro: "Version provisoire, à valider avant la mise en ligne.", sections: [
      ["Commandes", "Une commande est confirmée après accord sur WhatsApp au sujet des produits, du prix et de la livraison."],
      ["Fabrication", "Les stickers physiques sont produits à la commande."],
      ["Réclamations", "Signalez tout problème sur WhatsApp en joignant une photo."],
    ] },
    privacy: { title: "Confidentialité", intro: "Version provisoire, à valider avant la mise en ligne.", sections: [
      ["Sur votre appareil", "Le site enregistre uniquement votre choix de thème et de langue dans votre navigateur."],
      ["Services externes", "Les polices sont chargées depuis Google Fonts. Les commandes passent par WhatsApp, qui applique ses propres règles."],
    ] },
  },
};

export type Translation = typeof fr;

const en: Translation = {
  nav: { home: "Home", categories: "Categories", shop: "Shop", about: "About", contact: "Contact" },
  ui: {
    menu: "Open or close the menu", appearance: "Appearance", language: "Language",
    light: "Light theme", dark: "Dark theme", system: "System theme",
    order: "Order", whatsapp: "Message us on WhatsApp",
    helloMessage: "Hello PullStickers, I have a question.",
    orderMessage: (name) => `Hello PullStickers, I would like to order stickers from the “${name}” category.`,
  },
  hero: {
    title: "Make your world", highlight: "more personal.",
    text: "Discover unique stickers inspired by technology, creativity and everyday life. Give your favorite objects a personality.",
    shop: "Visit the shop", categories: "Explore categories",
    imageAlt: "PullStickers stickers on a laptop, a smartphone and accessories",
  },
  collections: {
    badge: "Explore our collections", title: "Discover our sticker collections",
    paragraphs: [
      "Discover a world of stickers inspired by technology, programming, electronics and creativity. Each collection has its own identity and style.",
      "Whether you're a developer, a technology enthusiast, an electronics lover or a creative mind, you'll find designs that reflect your interests and passions.",
      "Personalize your laptop, notebook, phone, water bottle or workspace.",
      "Explore our collections and find the stickers that represent your world.",
    ],
    cta: "Explore all stickers",
  },
  categories: {
    development: { name: "Development", description: "For developers and code lovers." },
    technology: { name: "Technology", description: "Explore the world of technology." },
    electronics: { name: "Electronics", description: "For electronics and hardware enthusiasts." },
    creativity: { name: "Creativity", description: "Express your creative personality." },
  },
  shop: { title: "Shop", text: "Pick a category and order on WhatsApp.", all: "All" },
  footer: { tagline: "Your passion. Your style. Your stickers.", help: "Help", legal: "Legal" },
  notFound: { title: "Page not found", text: "This address doesn't match any page.", back: "Back to home" },
  pages: {
    about: { title: "About PullStickers", intro: "PullStickers offers stickers inspired by programming, computing, electronics and digital culture.", sections: [
      ["What we do", "Our physical stickers are printed to order. Digital designs are also planned."],
      ["Where we are", "We are starting in the Democratic Republic of the Congo. The main currency is the Congolese franc (CDF)."],
    ] },
    contact: { title: "Contact", intro: "A question or an order? Message us on WhatsApp.", sections: [["WhatsApp", "+243 849 676 676"]] },
    faq: { title: "Frequently asked questions", intro: "The essentials about ordering.", sections: [
      ["How do I order?", "Tap “Order” on a category. WhatsApp opens with a ready-made message."],
      ["What are the prices and lead times?", "They are confirmed on WhatsApp before any order."],
      ["Are the stickers in stock?", "Physical stickers are printed to order."],
    ] },
    delivery: { title: "Delivery", intro: "How delivery works.", sections: [
      ["Area", "The Democratic Republic of the Congo is our first market."],
      ["Times and fees", "They depend on your address and are confirmed on WhatsApp before you order."],
    ] },
    terms: { title: "Terms of sale", intro: "Draft version, to be validated before launch.", sections: [
      ["Orders", "An order is confirmed once products, price and delivery are agreed on WhatsApp."],
      ["Production", "Physical stickers are produced to order."],
      ["Complaints", "Report any problem on WhatsApp with a photo."],
    ] },
    privacy: { title: "Privacy", intro: "Draft version, to be validated before launch.", sections: [
      ["On your device", "The site only stores your theme and language choice in your browser."],
      ["External services", "Fonts are loaded from Google Fonts. Orders go through WhatsApp, which applies its own rules."],
    ] },
  },
};

export const translations = { fr, en };
