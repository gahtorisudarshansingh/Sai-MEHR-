export const STORE_INFO = {
  brandName: 'Sai Mehr',
  brandFull: 'Sai Mehr by Deepika Oberai Sehgal',
  founder: 'Deepika Oberai Sehgal',
  tagline: 'Objects with a soul. Homes with a story.',
  yearsActive: 24,
  city: 'Jalandhar',
  state: 'Punjab, India',
  addressLine1: 'Near Mata Rani Chowk, Opp. Bread Basket',
  addressLine2: 'Model Town, Jalandhar 144001, Punjab',
  hours: 'Open daily · 11:00 AM – 8:00 PM',
  phoneDisplay: '+91 98726 33611',
  phoneDigits: '919872633611',
  mapsUrl: 'https://share.google/1vPZaJ98gT2O3WToD',
  instagramHandle: '@saimehr_jalandhar',
  instagramSearchUrl: 'https://www.instagram.com/explore/tags/saimehr/',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.phoneDigits}?text=${encodeURIComponent(message)}`;
}

// Complete registry of all 31 uploaded authentic store assets
export const ASSETS = {
  videos: {
    storeTour: '/assets/aistudio/seconf-outer-view_dd1380fb.mp4',
    founderStory: '/assets/aistudio/interior-video_db684f15.mp4',
    candleSconce: '/assets/aistudio/store-candle-lamp_a5e8e051.mp4',
    flowersReel: '/assets/aistudio/store-flowers_f07e6ded.mp4',
    festiveItemsReel: '/assets/aistudio/store-items_7bd3f04a.mp4',
    freshRacksReel: '/assets/aistudio/vases_82935f33.mp4',
    wallHangingsReel: '/assets/aistudio/wall-hangings_ba83c883.mp4',
  },
  cutouts: {
    flowersCrochet: '/assets/aistudio/cut-flowers_52138ca2.png',
    botanicalVaseSet: '/assets/aistudio/cut-crochet_008d4462.png',
    festiveLanterns: '/assets/aistudio/cut-festive_713c3059.png',
    festiveLarge: '/assets/aistudio/ut-festive-large_32d546d5.png',
    greenShelf: '/assets/aistudio/cut-shelf_7aa384f7.png',
    flowerPitcherSet: '/assets/aistudio/the-flower-set_e65e89dc.png',
  },
  photos: {
    heroInterior: '/assets/aistudio/store-lamps3_e802aae6.jpg',
    floralWall: '/assets/aistudio/store_flower_15fa7046.jpg',
    candleSconce: '/assets/aistudio/store-candle-lamp_1f1774dc.jpg',
    brassAndLamps: '/assets/aistudio/store-decor_472aa58f.webp',
    bluePotteryDisplay: '/assets/aistudio/store-lamps_d92ef891.jpg',
    yellowLampTable: '/assets/aistudio/store-lamps2_767b15ae.webp',
    cushionsAndQuilts: '/assets/aistudio/store_sheets_b58aaa42.webp',
    glassBirdsShelf: '/assets/aistudio/store-home-decore_252789a9.jpg',
    platesAndJars: '/assets/aistudio/store-plates_4d88ed01.webp',
    framesAndClocks: '/assets/aistudio/store-frames-and-lamps_3678c51a.webp',
    vaseCandleTable: '/assets/aistudio/store-decore-vase_e62a82fe.jpg',
    greenShelfFull: '/assets/aistudio/store-pillows_2f3f9382.webp',
    greenShelfElevation: '/assets/aistudio/store-pillows_88e69d6b.png',
    wingedLeopardShelf: '/assets/aistudio/store-lamps_9a79cf36.webp',
    loungeAndQuilts: '/assets/aistudio/store-bedsheets_66834454.webp',
    wideAutumnInterior: '/assets/aistudio/store-shelf-wide_9983e6fe.webp',
    founderDesk: '/assets/aistudio/store-decore_1e8fdbaa.webp',
    storefrontExterior: '/assets/aistudio/outer-view-of-shop_8eb40c02.webp',
  },
} as const;

export const MARQUEE_ITEMS = [
  'Florals & Greens',
  'Candles & Diyas',
  'Brass & Heritage',
  'Blue Pottery & Ginger Jars',
  'Table Lamps & Chandeliers',
  'Frames & Mirrors',
  'Quilts & Cushions',
  'Festive & Personal Gifting',
];

export interface CollectionItem {
  id: string;
  index: string;
  name: string;
  descriptor: string;
  editorialNote: string;
  image: string;
  secondaryImage: string;
  alt: string;
  materials: string;
}

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'florals',
    index: '01',
    name: 'Floral Atelier',
    descriptor: 'Arrangements that stay beautiful.',
    editorialNote:
      'Jewel-toned hydrangeas, blushing peonies, hand-crocheted sunflowers, and magnolia branches arranged in ceramic and brass vessels for rooms across Jalandhar.',
    image: ASSETS.photos.floralWall,
    secondaryImage: ASSETS.cutouts.flowersCrochet,
    alt: 'Warm timber shelves in Sai Mehr layered with pink roses, cobalt hydrangeas, and botanical stems in ceramic planters',
    materials: 'Silk & real-touch botanicals · Hand-crocheted stems · Ceramic planters',
  },
  {
    id: 'candlelight',
    index: '02',
    name: 'Candlelight & Diyas',
    descriptor: 'Warmth for everyday and festive evenings.',
    editorialNote:
      'Antique brass wall sconces, perforated hurricane lanterns, crystal lotus votives, and hand-poured pillar candles chosen for the glow they throw at dusk.',
    image: ASSETS.photos.candleSconce,
    secondaryImage: ASSETS.cutouts.festiveLanterns,
    alt: 'Twin-candle antique brass wall sconce lit against a deep burgundy plaster wall',
    materials: 'Cast brass sconces · Blown glass hurricanes · Pillar & taper candles',
  },
  {
    id: 'brass',
    index: '03',
    name: 'Brass & Heritage',
    descriptor: 'Sculptures, lanterns and old-world details.',
    editorialNote:
      'Carved wooden elephants, brass-winged leopards, temple-inspired silhouettes, and gilded wall reliefs that give quiet corners a lived-in sense of history.',
    image: ASSETS.photos.brassAndLamps,
    secondaryImage: ASSETS.photos.wingedLeopardShelf,
    alt: 'Olive-green shelving holding gilded Buddha bust, brass animal sculptures, mercury-glass lamps, and silver lanterns',
    materials: 'Antiqued brass · Hand-carved wood · Hammered metal vessels',
  },
  {
    id: 'pottery',
    index: '04',
    name: 'Blue Pottery & Porcelain',
    descriptor: 'Hand-painted blues for the table and shelf.',
    editorialNote:
      'Cobalt-and-ivory temple ginger jars, scenic transferware plates, and brass-footed porcelain tureens made to anchor dining consoles and mantels.',
    image: ASSETS.photos.bluePotteryDisplay,
    secondaryImage: ASSETS.photos.platesAndJars,
    alt: 'Blue-and-white porcelain ginger jars and painted ceramic lamps displayed beside brass wall florals',
    materials: 'Glazed porcelain · Blue pottery · Brass-mounted display plates',
  },
  {
    id: 'lamps',
    index: '05',
    name: 'Lamps & Lighting',
    descriptor: 'Sculptural light for quiet corners.',
    editorialNote:
      'Chinoiserie yellow and cobalt ceramic table lamps, pleated linen shades, and multi-arm brass chandeliers wired to soften living rooms after sunset.',
    image: ASSETS.photos.yellowLampTable,
    secondaryImage: ASSETS.photos.framesAndClocks,
    alt: 'Ochre-yellow patterned ceramic table lamp with white pleated shade and brass base alongside decorative plates',
    materials: 'Painted ceramic bases · Pleated fabric shades · Antique brass chandeliers',
  },
  {
    id: 'gifting',
    index: '06',
    name: 'Textiles & Gifting',
    descriptor: 'Thoughtful gifts, wrapped with care.',
    editorialNote:
      'Where Sai Mehr began 24 years ago: quilted bedlinen, botanical embroidered cushions, gilt keepsake frames, and curated festive hampers packed to travel well.',
    image: ASSETS.photos.cushionsAndQuilts,
    secondaryImage: ASSETS.photos.loungeAndQuilts,
    alt: 'Olive-green wall cabinetry displaying embroidered botanical cushions, folded cotton quilts, and a woven cane settee beneath a brass chandelier',
    materials: 'Quilted cotton bedlinen · Embroidered cushions · Bespoke gift wrapping',
  },
];

export interface NewArrivalItem {
  id: string;
  name: string;
  category: string;
  material: string;
  priceLabel: string;
  image: string;
  video?: string;
  alt: string;
}

export const NEW_ARRIVALS: NewArrivalItem[] = [
  {
    id: 'brass-wall-sconce',
    name: 'Twin-Flame Cast Brass Wall Sconce',
    category: 'Candlelight & Brass',
    material: 'Twisted antique brass stem with leaf medallions',
    priceLabel: 'Price on request',
    image: ASSETS.photos.candleSconce,
    video: ASSETS.videos.candleSconce,
    alt: 'Antique cast brass twin-candle wall sconce lit against a burgundy wall',
  },
  {
    id: 'cobalt-ginger-jar',
    name: 'Cobalt & Ivory Temple Ginger Jar',
    category: 'Blue Pottery & Porcelain',
    material: 'Hand-glazed porcelain with finial lid',
    priceLabel: 'Price on request',
    image: ASSETS.photos.bluePotteryDisplay,
    alt: 'Cobalt blue and white glazed porcelain ginger jars alongside gilded brass accents',
  },
  {
    id: 'ochre-table-lamp',
    name: 'Saffron Floral Ceramic Table Lamp',
    category: 'Lamps & Lighting',
    material: 'Glazed Chinoiserie ceramic, brushed brass plinth & linen shade',
    priceLabel: 'Price on request',
    image: ASSETS.photos.yellowLampTable,
    alt: 'Saffron yellow floral ceramic table lamp with brass base on a glass console',
  },
  {
    id: 'murano-glass-birds',
    name: 'Amber & Cobalt Hand-Blown Glass Birds',
    category: 'Cabinet Curiosities',
    material: 'Art-glass kingfisher pair on clear weighted bases',
    priceLabel: 'Price on request',
    image: ASSETS.photos.glassBirdsShelf,
    alt: 'Two hand-blown amber and cobalt glass bird sculptures beside crystal candlesticks and gilt mirrors on olive shelves',
  },
  {
    id: 'crochet-pitcher-set',
    name: 'Brass Pitcher & Hand-Crocheted Blooms',
    category: 'Floral Atelier & Gifting',
    material: 'Etched brass pitcher, crochet sunflower & hummingbird stems',
    priceLabel: 'Price on request',
    image: ASSETS.cutouts.flowerPitcherSet,
    alt: 'Etched antique brass pitcher holding hand-crocheted sunflowers and white peonies beside burgundy pillar candles',
  },
  {
    id: 'blue-display-plates',
    name: 'Botanical Wall Plates & Ribbed Ceramic Jars',
    category: 'Porcelain & Table',
    material: 'Transferware display plates, fluted ceramics & silver birds',
    priceLabel: 'Price on request',
    image: ASSETS.photos.platesAndJars,
    alt: 'Blue-and-white scenic display plates, fluted ceramic jars, and floral cushions arranged on olive-green shelving',
  },
  {
    id: 'mercury-lamps-brass',
    name: 'Mercury Glass Lamps & Carved Heritage Accents',
    category: 'Brass & Lighting',
    material: 'Distressed gold glass shades, brass plinths & carved forms',
    priceLabel: 'Price on request',
    image: ASSETS.photos.brassAndLamps,
    alt: 'Pair of mottled gold glass table lamps on brass stems beside tall ceramic urns and green display shelves',
  },
  {
    id: 'gilt-frames-clocks',
    name: 'French Mantel Clock & Gallery Table Lamps',
    category: 'Frames, Mirrors & Light',
    material: 'Distressed Roman-numeral wall clock & gold-veined ceramic lamps',
    priceLabel: 'Price on request',
    image: ASSETS.photos.framesAndClocks,
    alt: 'Collection of ceramic and crystal table lamps around a vintage French wall clock and oval gilt portrait frames',
  },
];

export interface ShelfHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  title: string;
  material: string;
  priceLabel: string;
  note: string;
}

export const SHELF_HOTSPOTS: ShelfHotspot[] = [
  {
    id: 'amber-hurricane',
    xPercent: 45,
    yPercent: 31,
    title: 'Footed Gold-Crackled Glass Hurricane',
    material: 'Blown gold-flecked glass on sculpted metallic claw feet',
    priceLabel: 'Price on request',
    note: 'Catches evening candlelight across living room credenzas and dining tables.',
  },
  {
    id: 'linen-cushions',
    xPercent: 78,
    yPercent: 29,
    title: 'Botanical Embroidered Linen Cushions',
    material: 'Textured neutral weave with dense botanical embroidery',
    priceLabel: 'Price on request',
    note: 'Tailored to sit effortlessly alongside carved wood and brass accents.',
  },
  {
    id: 'white-stags',
    xPercent: 89,
    yPercent: 60,
    title: 'Porcelain Stag Pair with Gold Antlers',
    material: 'Matte glazed ceramic with electroplated brass antlers',
    priceLabel: 'Price on request',
    note: 'A favourite housewarming and anniversary gift in Model Town.',
  },
  {
    id: 'vintage-trunks',
    xPercent: 44,
    yPercent: 75,
    title: 'Distressed Crimson Keepsake Trunks',
    material: 'Clasp-locked vintage luggage boxes in lacquered red',
    priceLabel: 'Price on request',
    note: 'Ideal for stacking beneath consoles or styling bespoke wedding hampers.',
  },
  {
    id: 'crimson-roses',
    xPercent: 85,
    yPercent: 84,
    title: 'Velvet Rose & Hydrangea Centerpiece',
    material: 'Real-touch botanicals styled in a gilded-rim ceramic bowl',
    priceLabel: 'Price on request',
    note: 'Arranged in-store by Deepika to match your room dimensions and tones.',
  },
];

export interface ConsolePiece {
  id: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  supportsLight: boolean;
  isCutout: boolean;
}

export const CONSOLE_PIECES: ConsolePiece[] = [
  {
    id: 'botanical-vase',
    label: 'Floral Vase & Lotus',
    title: 'Glazed Ceramic Vase with Crystal Lotus Candles',
    caption: 'Soft whites, dusty blues, and flickering crystal votives for entryways.',
    image: ASSETS.cutouts.botanicalVaseSet,
    alt: 'Taupe ceramic vase with white and blue florals paired with crystal lotus votives and a ceramic bird candle',
    supportsLight: true,
    isCutout: true,
  },
  {
    id: 'festive-lanterns',
    label: 'Brass Lanterns & Marigold',
    title: 'Perforated Brass Lanterns, Marigolds & Rangoli',
    caption: 'Warm brass filigreed glow framed by marigold garlands and taper candles.',
    image: ASSETS.cutouts.festiveLanterns,
    alt: 'Brass lanterns wrapped with marigold garlands beside lit pillar candles and colourful floral rangoli mats',
    supportsLight: true,
    isCutout: true,
  },
  {
    id: 'crochet-pitcher',
    label: 'Brass Pitcher & Crochet',
    title: 'Antique Brass Pitcher with Hand-Crocheted Blooms',
    caption: 'Playful stitched sunflowers, burgundy chrysanthemums, and pillar candles.',
    image: ASSETS.cutouts.flowersCrochet,
    alt: 'Etched brass pitcher with hand-crocheted sunflowers, purple florals, and lit burgundy pillar candles',
    supportsLight: true,
    isCutout: true,
  },
  {
    id: 'tabletop-vignette',
    label: 'Evening Table Setting',
    title: 'Candlelit Floral & Swan Crystal Vignette',
    caption: 'A complete dining console pairing — vase, fairy bowl, and lit lotus glass.',
    image: ASSETS.photos.vaseCandleTable,
    alt: 'Styled tabletop vignette with tall floral ceramic vase, lit lotus crystal candle, ceramic bird tea-light, and glass swan',
    supportsLight: true,
    isCutout: false,
  },
  {
    id: 'ceramic-lamp',
    label: 'Saffron Table Lamp',
    title: 'Chinoiserie Ceramic Table Lamp & Painted Plate',
    caption: 'A single sculptural lamp that warms an entire foyer after sunset.',
    image: ASSETS.photos.yellowLampTable,
    alt: 'Saffron floral ceramic table lamp paired with hand-painted display plate',
    supportsLight: true,
    isCutout: false,
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  outcome: string;
  detail: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Home Styling',
    outcome: 'A considered eye for the way you live.',
    detail:
      'From dressing a foyer console to curating an entire living room, Deepika personally pairs lamps, florals, ceramics, and textiles to suit your architecture.',
  },
  {
    number: '02',
    title: 'Festive & Event Décor',
    outcome: 'Flowers, light and detail for the occasion.',
    detail:
      'Diwali corners, wedding homes, and intimate family gatherings layered with brass lanterns, marigold garlands, rangoli accents, and candlelit vessels.',
  },
  {
    number: '03',
    title: 'Corporate & Bulk Gifting',
    outcome: 'Thoughtful gifting, beautifully handled.',
    detail:
      'Tactile objects people actually keep — ceramics, brass pieces, candles, and keepsake boxes curated in small or large runs for Jalandhar businesses and celebrations.',
  },
  {
    number: '04',
    title: 'Personal Gifting',
    outcome: 'The right object for the right person.',
    detail:
      'Housewarmings, trousseau additions, anniversaries, and wedding gifts selected one-on-one in Model Town and wrapped with care.',
  },
];

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  caption: string;
  sublabel: string;
  alt: string;
  aspect: 'portrait' | 'landscape' | 'tall';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-green-shelves',
    type: 'image',
    src: ASSETS.photos.greenShelfFull,
    caption: 'The green shelves',
    sublabel: 'Olive cabinetry & brass rods',
    alt: 'Signature olive-green shelving at Sai Mehr filled with white porcelain deer, red trunks, embroidered cushions, and floral bowls',
    aspect: 'portrait',
  },
  {
    id: 'gal-flowers-reel',
    type: 'video',
    src: ASSETS.videos.flowersReel,
    poster: ASSETS.photos.floralWall,
    caption: 'Flowers curated for every corner',
    sublabel: 'Store film · Floral Atelier',
    alt: 'Video tour of floral shelves with orchids, magnolias, peonies, and hydrangeas at Sai Mehr',
    aspect: 'tall',
  },
  {
    id: 'gal-autumn-interior',
    type: 'image',
    src: ASSETS.photos.wideAutumnInterior,
    caption: 'Golden hour down the aisle',
    sublabel: 'Model Town flagship',
    alt: 'Wide view of Sai Mehr interior showing autumn foliage, brass chandeliers, olive cabinetry, and sunlit glass entrance',
    aspect: 'landscape',
  },
  {
    id: 'gal-festive-reel',
    type: 'video',
    src: ASSETS.videos.festiveItemsReel,
    poster: ASSETS.photos.brassAndLamps,
    caption: 'Make festive feel like home',
    sublabel: 'Store film · Lanterns & brass',
    alt: 'Video showcase of brass hanging lanterns, ceramic sculptures, and festive shelf styling',
    aspect: 'tall',
  },
  {
    id: 'gal-gilt-elevation',
    type: 'image',
    src: ASSETS.photos.greenShelfElevation,
    caption: 'Gilded frames & porcelain',
    sublabel: 'Cabinet of curiosities',
    alt: 'Full elevation of olive-green display shelves lined with ornate gold photo frames, ribbed porcelain jars, and red rose bowl',
    aspect: 'landscape',
  },
  {
    id: 'gal-racks-reel',
    type: 'video',
    src: ASSETS.videos.freshRacksReel,
    poster: ASSETS.photos.glassBirdsShelf,
    caption: 'Fresh on the racks',
    sublabel: 'Store film · Weekly arrivals',
    alt: 'Video pan across freshly arrived Buddha sculptures, blown glass birds, candleholders, and wall clocks',
    aspect: 'tall',
  },
  {
    id: 'gal-gold-glass',
    type: 'image',
    src: ASSETS.photos.wingedLeopardShelf,
    caption: 'Gold, glass and good light',
    sublabel: 'Sculptures & frames',
    alt: 'Mosaic gold winged leopard, green lily vases, blush cut-glass vessel, and antique frames on illuminated green shelves',
    aspect: 'portrait',
  },
  {
    id: 'gal-wall-reel',
    type: 'video',
    src: ASSETS.videos.wallHangingsReel,
    poster: ASSETS.photos.framesAndClocks,
    caption: 'Walls with memory',
    sublabel: 'Store film · Mirrors & reliefs',
    alt: 'Video glide across gallery wall of Roman-numeral clocks, brass candle sconces, ornate mirrors, and carved wall reliefs',
    aspect: 'tall',
  },
  {
    id: 'gal-lounge-quilts',
    type: 'image',
    src: ASSETS.photos.loungeAndQuilts,
    caption: 'Textiles & quiet corners',
    sublabel: 'Quilts, cushions & woven cane',
    alt: 'Boutique seating vignette with carved elephant wall sculpture, floral ceramic wall plates, embroidered cushions, and folded quilts',
    aspect: 'landscape',
  },
  {
    id: 'gal-founder-desk',
    type: 'image',
    src: ASSETS.photos.founderDesk,
    caption: 'The styling desk',
    sublabel: 'Where rooms come together',
    alt: 'Deepika’s dark-wood consultation desk with stitched cognac leather chair, carved elephant sculpture, and floral wall plates',
    aspect: 'portrait',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Do you take custom floral or home styling orders?',
    answer:
      'Yes. Bring a photo of your console, dining table, or corner — or share it over WhatsApp — and Deepika will compose custom floral arrangements, lamp pairings, and shelf edits tailored to your light and palette.',
  },
  {
    question: 'Do you deliver across Jalandhar and nearby cities?',
    answer:
      'We arrange local delivery within Jalandhar and careful protective packing for outstation pickups across Punjab. Message us on WhatsApp with the piece you have in mind so we can confirm safe transit options.',
  },
  {
    question: 'Can I order wedding, Diwali, or corporate gifts in bulk?',
    answer:
      'Yes. We curate bespoke hampers, candles, brass objects, porcelain pieces, and boxed textiles for weddings, housewarmings, Diwali, and corporate gifting. Reach out early during festive months so we can reserve matching quantities.',
  },
  {
    question: 'Do you help with festive and living room styling?',
    answer:
      'Yes. Beyond individual objects, Deepika helps homeowners style living rooms, foyers, and festive corners using lamps, mirrors, textiles, and florals so every piece belongs together.',
  },
  {
    question: 'What are your opening hours and where exactly is the store?',
    answer:
      'We are open daily from 11:00 AM to 8:00 PM at Near Mata Rani Chowk, Opp. Bread Basket, Model Town, Jalandhar 144001. Call or WhatsApp +91 98726 33611 before visiting if you are looking for a specific piece.',
  },
];
