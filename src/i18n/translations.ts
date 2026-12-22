const fr = {
  nav: { home: "Accueil", categories: "Catégories", about: "À propos", contact: "Contact" },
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
    order: "Commander sur WhatsApp", categories: "Explorer les catégories",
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
  },
  categories: {
    development: { name: "Développement", description: "Commandes Git, accolades et lignes de code pour les développeurs et les amoureux du code." },
    technology: { name: "Technologie", description: "Des designs pour celles et ceux qui suivent la tech et la culture numérique." },
    electronics: { name: "Électronique", description: "Pour les passionnés de circuits, de cartes et de matériel à bricoler." },
    creativity: { name: "Créativité", description: "Des visuels pour exprimer votre personnalité et sortir de l'ordinaire." },
  },
  footer: { tagline: "Votre passion. Votre style. Vos stickers.", help: "Aide", legal: "Informations légales" },
  about: {
    title: "À propos de PullStickers",
    paragraphs: [
      "PullStickers part d’une idée simple : les objets que nous utilisons tous les jours peuvent raconter qui nous sommes. Un ordinateur, un carnet ou une gourde devient plus personnel avec un sticker bien choisi.",
      "Nos designs s'inspirent de la programmation, de l'informatique, de l'électronique et de la culture numérique. Une commande Git, une paire d'accolades ou une ligne de code : des clins d'œil que la communauté tech reconnaît tout de suite.",
      "Que vous appreniez à coder, que vous bricoliez des circuits ou que vous aimiez simplement la technologie, ces stickers sont faits pour vous.",
    ],
    points: [
      ["Un univers tech et créatif", "Développement, technologie, électronique et créativité : quatre collections pour afficher ce qui vous passionne."],
      ["Pour vos objets du quotidien", "Ordinateur portable, téléphone, carnet, gourde ou poste de travail : choisissez où coller votre style."],
      ["Imprimés à la commande", "Nos stickers physiques sont produits après votre commande, selon ce que vous avez choisi."],
      ["Depuis la République démocratique du Congo", "La RDC est notre premier marché, et le franc congolais notre devise principale."],
    ],
  },
  contact: {
    title: "Parlons de vos stickers",
    imageAlt: "Stickers PullStickers sur un ordinateur, une tablette, un téléphone et une gourde",
    intro: "Une question, une idée de design ou une envie de commander ? Écrivez-nous directement sur WhatsApp.",
    details: "Dites-nous quelle collection vous intéresse, combien de stickers vous souhaitez et où vous vous trouvez. Nous vous répondons avec le prix et les conditions de livraison.",
    stepsTitle: "Comment commander",
    steps: [
      ["Choisissez une collection", "Parcourez les quatre catégories et repérez celle qui vous ressemble."],
      ["Écrivez-nous", "Le bouton « Commander » ouvre WhatsApp avec un message prérempli."],
      ["Confirmez les détails", "Nous convenons ensemble des designs, de la quantité, du prix et de la livraison."],
      ["Recevez vos stickers", "Ils sont imprimés pour vous, puis livrés comme convenu."],
    ],
  },
  notFound: { title: "Page introuvable", text: "Cette adresse ne correspond à aucune page.", back: "Revenir à l'accueil" },
  pages: {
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
  nav: { home: "Home", categories: "Categories", about: "About", contact: "Contact" },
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
    order: "Order on WhatsApp", categories: "Explore categories",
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
  },
  categories: {
    development: { name: "Development", description: "Git commands, curly braces and lines of code for developers and code lovers." },
    technology: { name: "Technology", description: "Designs for people who follow tech and digital culture." },
    electronics: { name: "Electronics", description: "For fans of circuits, boards and hands-on hardware." },
    creativity: { name: "Creativity", description: "Artwork to express your personality and stand out." },
  },
  footer: { tagline: "Your passion. Your style. Your stickers.", help: "Help", legal: "Legal" },
  about: {
    title: "About PullStickers",
    paragraphs: [
      "PullStickers starts from a simple idea: the things we use every day can say who we are. A laptop, a notebook or a water bottle feels more personal with the right sticker.",
      "Our designs are inspired by programming, computing, electronics and digital culture. A Git command, a pair of curly braces or a line of code: small nods the tech community recognizes right away.",
      "Whether you are learning to code, tinkering with circuits or simply love technology, these stickers are made for you.",
    ],
    points: [
      ["A tech and creative universe", "Development, technology, electronics and creativity: four collections to show what you love."],
      ["For your everyday objects", "Laptop, phone, notebook, water bottle or desk: choose where your style goes."],
      ["Printed to order", "Our physical stickers are produced after you order, based on what you picked."],
      ["From the Democratic Republic of the Congo", "The DRC is our first market, and the Congolese franc our main currency."],
    ],
  },
  contact: {
    title: "Let's talk stickers",
    imageAlt: "PullStickers stickers on a laptop, a tablet, a phone and a bottle",
    intro: "A question, a design idea or ready to order? Message us directly on WhatsApp.",
    details: "Tell us which collection interests you, how many stickers you want and where you are. We will reply with the price and delivery terms.",
    stepsTitle: "How to order",
    steps: [
      ["Pick a collection", "Browse the four categories and find the one that fits you."],
      ["Message us", "The “Order” button opens WhatsApp with a ready-made message."],
      ["Confirm the details", "We agree on designs, quantity, price and delivery."],
      ["Get your stickers", "They are printed for you, then delivered as agreed."],
    ],
  },
  notFound: { title: "Page not found", text: "This address doesn't match any page.", back: "Back to home" },
  pages: {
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
