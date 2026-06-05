import luxuryPerfumeImg from '../assets/luxury_perfume.png';

export const CURATED_PRODUCTS = [
  {
    _id: 'mock-1',
    name: 'N°18 Oud Vénitien',
    brand: 'Atelier 18',
    smellType: 'WOODY',
    volume: 100,
    price: 185,
    description: 'A hypnotic blend of dark Cambodian oud, Damask rose, and rich leather. An intense evening statement.',
    imageUrl: luxuryPerfumeImg,
    pyramid: {
      top: 'Calabrian Bergamot, Pink Pepper',
      heart: 'Damask Rose, Frankincense',
      base: 'Cambodian Oud, Castoreum, Black Leather'
    },
    concentration: 'Extrait de Parfum (22% Concentration)',
    story: 'Oud Vénitien captures the spirit of early Venetian trade routes, merging dark woods of the East with rich spices of European ports. Macerated for three months in oak casks.'
  },
  {
    _id: 'mock-2',
    name: 'N°07 Bergamote Impériale',
    brand: 'Atelier 18',
    smellType: 'CITRUSY',
    volume: 100,
    price: 160,
    description: 'Bright Calabrian bergamot infused with green vetiver and cold sea salt. A solar daytime scent.',
    imageUrl: luxuryPerfumeImg,
    pyramid: {
      top: 'Cold Sea Salt, Bitter Grapefruit',
      heart: 'Calabrian Bergamot, Neroli',
      base: 'Haitian Vetiver, White Ambergris'
    },
    concentration: 'Eau de Parfum (18% Concentration)',
    story: 'A tribute to the sun-soaked citrus orchards of southern Italy. Bergamote Impériale is crisp, ozone-rich, and carries the mineral saltiness of coastal waves.'
  },
  {
    _id: 'mock-3',
    name: 'N°23 Noir Cardamome',
    brand: 'Atelier 18',
    smellType: 'SPICE',
    volume: 50,
    price: 175,
    description: 'Smoky black cardamom, cedarwood, and a whisper of sweet vanilla. Mysterious and intoxicating.',
    imageUrl: luxuryPerfumeImg,
    pyramid: {
      top: 'Black Cardamom, Wild Sage',
      heart: 'Smoked Cedarwood, Nutmeg',
      base: 'Madagascar Vanilla Pods, Tobacco Absolute'
    },
    concentration: 'Extrait de Parfum (24% Concentration)',
    story: 'Noir Cardamome is an olfactory chiaroscuro. The initial sharp burst of wild spices slowly gives way to dark woods and a warm, velvety vanilla finish.'
  },
  {
    _id: 'mock-4',
    name: 'N°11 Rose de Solitude',
    brand: 'Atelier 18',
    smellType: 'FLORAL',
    volume: 100,
    price: 190,
    description: 'An isolated, architectural rose absolute paired with wet earth, patchouli, and cold incense.',
    imageUrl: luxuryPerfumeImg,
    pyramid: {
      top: 'Cold Incense, Aldehydes',
      heart: 'Turkish Rose Absolute, Iris Powder',
      base: 'Damp Earth, Indonesian Patchouli'
    },
    concentration: 'Eau de Parfum (20% Concentration)',
    story: 'A dark, brooding rose that blooms in solitude. Rose de Solitude rejects generic sweetness in favor of an earthy, mineral depth that lingers on the skin.'
  },
  {
    _id: 'mock-5',
    name: 'N°05 Ambre Absolu',
    brand: 'Atelier 18',
    smellType: 'WOODY',
    volume: 100,
    price: 210,
    description: 'Deep amber resin, labdanum, and warm vanilla absolute. Rich, cozy, and majestic.',
    imageUrl: luxuryPerfumeImg,
    pyramid: {
      top: 'Benzoin, Sweet Clove',
      heart: 'Labdanum Absolute, Patchouli',
      base: 'Warm Ambergris, Vanilla Absolute'
    },
    concentration: 'Extrait de Parfum (25% Concentration)',
    story: 'A golden elixir. Ambre Absolu envelopes you in a warm, resinous cocoon that lasts for over twelve hours, leaving a powerful and elegant trail.'
  },
  {
    _id: 'mock-6',
    name: 'N°14 Néroli Solaire',
    brand: 'Atelier 18',
    smellType: 'CITRUSY',
    volume: 100,
    price: 165,
    description: 'Delicate orange blossom, sparkling petitgrain, and clean white musk. A Mediterranean breeze.',
    imageUrl: luxuryPerfumeImg,
    pyramid: {
      top: 'Petitgrain, Italian Lemon',
      heart: 'Orange Blossom Absolute, Jasmine',
      base: 'White Musk, Benzoin Tears'
    },
    concentration: 'Eau de Parfum (16% Concentration)',
    story: 'The scent of mid-summer noon in a citrus garden. Néroli Solaire is bright, floral, clean, and carries a subtle warmth underneath its fresh exterior.'
  },
  {
    _id: 'mock-7',
    name: 'N°09 Jasmin de Nuit',
    brand: 'Atelier 18',
    smellType: 'FLORAL',
    volume: 50,
    price: 180,
    description: 'Sensual night-blooming jasmine, creamy tuberose, and warm sandalwood.',
    imageUrl: luxuryPerfumeImg,
    pyramid: {
      top: 'White Peach, Green Tea',
      heart: 'Night-blooming Jasmine, Creamy Tuberose',
      base: 'Sandalwood, White Honey'
    },
    concentration: 'Extrait de Parfum (20% Concentration)',
    story: 'Jasmin de Nuit is only harvested under moonlight when the petals release their most intense aroma. A deep, carnal floral experience.'
  },
  {
    _id: 'mock-8',
    name: 'N°27 Safran Sauvage',
    brand: 'Atelier 18',
    smellType: 'SPICE',
    volume: 100,
    price: 195,
    description: 'Exotic saffron threads, pink pepper, and patchouli. Edgy and sophisticated.',
    imageUrl: luxuryPerfumeImg,
    pyramid: {
      top: 'Saffron Threads, Pink Pepper',
      heart: 'Black Violet, Suede Accord',
      base: 'Earthy Patchouli, Blonde Woods'
    },
    concentration: 'Eau de Parfum (19% Concentration)',
    story: 'A modern, leathery spice composition. Safran Sauvage is daring and dry, combining the metallic heat of saffron with smooth suede undertones.'
  },
  {
    _id: 'mock-9',
    name: 'N°03 Cèdre Divin',
    brand: 'Atelier 18',
    smellType: 'WOODY',
    volume: 100,
    price: 170,
    description: 'Virginian cedarwood, fresh cypress, and a touch of smokey incense.',
    imageUrl: luxuryPerfumeImg,
    pyramid: {
      top: 'Cypress Leaves, Juniper Berry',
      heart: 'Virginian Cedarwood, Pine Needles',
      base: 'Frankincense, Oakmoss Absolute'
    },
    concentration: 'Eau de Parfum (18% Concentration)',
    story: 'Walking through a sacred mountain forest at dawn. Cèdre Divin is dry, woody, and meditative, with a subtle mineral incense background.'
  },
  {
    _id: 'mock-10',
    name: 'N°21 Santal Royal',
    brand: 'Atelier 18',
    smellType: 'WOODY',
    volume: 100,
    price: 225,
    description: 'Creamy Mysore sandalwood, cinnamon, and soft leather accords.',
    imageUrl: luxuryPerfumeImg,
    pyramid: {
      top: 'Cinnamon Bark, Nutmeg',
      heart: 'Mysore Sandalwood, Cardamom',
      base: 'Soft Leather, Ambergris'
    },
    concentration: 'Extrait de Parfum (26% Concentration)',
    story: 'A highly luxurious wood composition. Santal Royal features a milk-smooth Mysore sandalwood blended with subtle sweet spices and aged leather.'
  },
  {
    _id: 'mock-11',
    name: 'N°15 Musc Blanc',
    brand: 'Atelier 18',
    smellType: 'FLORAL',
    volume: 50,
    price: 155,
    description: 'Soft white musk, iris powder, and clean cotton accords.',
    imageUrl: luxuryPerfumeImg,
    pyramid: {
      top: 'Cotton Flower, White Tea',
      heart: 'Iris Powder, Heliotrope',
      base: 'White Musk, Creamy Sandalwood'
    },
    concentration: 'Eau de Parfum (15% Concentration)',
    story: 'Musc Blanc is clean, quiet, and intimate. It behaves like a second skin, offering a powdery, floral warmth that is comforting and subtle.'
  },
  {
    _id: 'mock-12',
    name: 'N°19 Gingembre Épicé',
    brand: 'Atelier 18',
    smellType: 'SPICE',
    volume: 100,
    price: 180,
    description: 'Zesty fresh ginger, clove buds, and dark vetiver.',
    imageUrl: luxuryPerfumeImg,
    pyramid: {
      top: 'Fresh Ginger Root, Lime Zest',
      heart: 'Clove Buds, Cinnamon Bark',
      base: 'Java Vetiver, Patchouli'
    },
    concentration: 'Eau de Parfum (20% Concentration)',
    story: 'A vibrant, fizzy spice composition. Gingembre Épicé merges the cold, zesty sting of fresh ginger with dark, rootsy vetiver and sweet cloves.'
  }
];
