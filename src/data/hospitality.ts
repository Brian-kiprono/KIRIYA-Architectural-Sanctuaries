export type SeasonTag = 'Spring' | 'Summer' | 'Autumn' | 'Winter' | 'All Seasons';
export type LandscapeType = 'Valley' | 'Coastal' | 'Caldera' | 'Rainforest';
export type AccommodationCategory = 'Pavilion' | 'Suite' | 'Residence';
export type JournalCategory = 'Architecture' | 'Craft' | 'Seasonality' | 'Gastronomy';

export const IMAGES = {
  kyotoHero: '/src/assets/images/hero_kyoto_sanctuary_1796101760988.jpg',
  hinokiSuite: '/src/assets/images/suite_hinoki_interior_1796101761574.jpg',
  naoshimaCoast: '/src/assets/images/naoshima_coastal_pavilion_1796101762926.jpg',
  hakoneOnsen: '/src/assets/images/onsen_volcanic_bath_1796101763486.jpg',
  kaisekiDining: '/src/assets/images/kaiseki_culinary_craft_1796101764742.jpg',
  yakushimaForest: '/src/assets/images/yakushima_cedar_forest_1796101764960.jpg',
} as const;

export interface Destination {
  id: string;
  slug: string;
  name: string;
  prefecture: string;
  regionLabel: string;
  coordinates: string;
  elevation: string;
  landscape: LandscapeType;
  image: string;
  imageAlt: string;
  summary: string;
  editorialIntro: string;
  climateNote: string;
  accessNote: string;
  localCraft: string;
  seasons: {
    season: 'Spring' | 'Summer' | 'Autumn' | 'Winter';
    months: string;
    atmosphere: string;
    temperatureC: string;
  }[];
}

export interface Property {
  id: string;
  slug: string;
  destinationId: string;
  name: string;
  japaneseName: string;
  locationLine: string;
  landscape: LandscapeType;
  architect: string;
  yearOpened: number;
  suiteCount: number;
  acreage: string;
  heroImage: string;
  heroImageAlt: string;
  galleryImages: { src: string; alt: string; caption: string }[];
  tagline: string;
  description: string;
  architecturalThesis: string;
  materialsUsed: string[];
  arrivalProtocol: string;
  checkInTime: string;
  checkOutTime: string;
  highlights: { label: string; value: string }[];
}

export interface Accommodation {
  id: string;
  propertyId: string;
  name: string;
  category: AccommodationCategory;
  areaSqm: number;
  terraceSqm: number;
  maxGuests: number;
  bedding: string;
  view: string;
  privateBath: string;
  indicativeNightlyJpy: number;
  image: string;
  imageAlt: string;
  summary: string;
  spatialNotes: string;
  inclusions: string[];
  floorplanLayout: 'courtyard-l' | 'linear-sea' | 'onsen-split' | 'forest-loft';
}

export interface Experience {
  id: string;
  destinationId: string;
  propertyId: string;
  title: string;
  season: SeasonTag;
  duration: string;
  groupLimit: string;
  indicativeFeeJpy: number;
  image: string;
  imageAlt: string;
  summary: string;
  narrative: string;
}

export interface DiningVenue {
  id: string;
  propertyId: string;
  name: string;
  cuisineStyle: string;
  seatCount: number;
  hours: string;
  chefName: string;
  image: string;
  imageAlt: string;
  philosophy: string;
  seasonalMenus: {
    season: 'Spring' | 'Summer' | 'Autumn' | 'Winter';
    courses: { courseName: string; dishTitle: string; provenance: string }[];
  }[];
}

export interface WellnessTreatment {
  id: string;
  propertyId: string;
  title: string;
  modality: 'Thermal' | 'Bodywork' | 'Sound & Breath' | 'Botanical';
  durationMinutes: number;
  indicativeFeeJpy: number;
  description: string;
}

export interface ThermalSpringProfile {
  propertyId: string;
  sourceName: string;
  temperatureC: string;
  phValue: string;
  mineralComposition: string;
  bathArchitecture: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: JournalCategory;
  publishedDate: string;
  readTime: string;
  author: string;
  photographer: string;
  image: string;
  imageAlt: string;
  pullQuote: string;
  paragraphs: string[];
  relatedPropertyId: string;
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'dest-kyoto',
    slug: 'kyoto-takagamine',
    name: 'Kyoto Northern Hills',
    prefecture: 'Kyoto Prefecture',
    regionLabel: 'Takagamine Basin',
    coordinates: '35.0604° N, 135.7289° E',
    elevation: '195 m above sea level',
    landscape: 'Valley',
    image: IMAGES.kyotoHero,
    imageAlt: 'Charred cedar pavilion beside still basalt reflecting pool and moss garden in Kyoto',
    summary: 'Sheltered beneath the three peaks of Takagamine, where cedar groves filter morning light and stone water channels follow centuries-old temple boundaries.',
    editorialIntro:
      'Away from the busy riverbanks of central Kyoto, the northern foothills rise into a quiet fold of red pine, bamboo, and deep moss gardens. Historically a retreat for artisans and tea masters, Takagamine preserves a slower cadence governed by mountain shadow and soft valley mist.',
    climateNote: 'Cooler by 3°C than the city floor; morning mist lingers over moss courtyards from October through May.',
    accessNote: '25 minutes by private electric saloon from Kyoto Station; discreet garden gate arrival.',
    localCraft: 'Kitayama cedar joinery, Kurotani handmade washi paper, and natural Raku stoneware.',
    seasons: [
      { season: 'Spring', months: 'March – May', atmosphere: 'Wild mountain cherry and pale fern shoots along stone footpaths.', temperatureC: '11°C – 20°C' },
      { season: 'Summer', months: 'June – August', atmosphere: 'Deep emerald moss, cicada dusk, and chilled spring water basins.', temperatureC: '22°C – 31°C' },
      { season: 'Autumn', months: 'September – November', atmosphere: 'Crimson nomura maple canopy mirrored in black basalt ponds.', temperatureC: '12°C – 22°C' },
      { season: 'Winter', months: 'December – February', atmosphere: 'Crisp stillness, woodsmoke from tea hearths, occasional snow dust on roof tiles.', temperatureC: '2°C – 9°C' },
    ],
  },
  {
    id: 'dest-naoshima',
    slug: 'seto-inland-sea',
    name: 'Seto Inland Sea',
    prefecture: 'Kagawa Prefecture',
    regionLabel: 'Naoshima Headland',
    coordinates: '34.4593° N, 133.9956° E',
    elevation: '28 m coastal bluff',
    landscape: 'Coastal',
    image: IMAGES.naoshimaCoast,
    imageAlt: 'Minimalist concrete and timber coastal pavilion overlooking the Seto Inland Sea at dusk',
    summary: 'An archipelago of calm salt tides, granite coves, and open-air architectural pavilions suspended between silver water and pine ridges.',
    editorialIntro:
      'The Seto Inland Sea behaves less like an open ocean and more like an expansive alpine lake—shielded from heavy swells by three surrounding mainlands. On the eastern headland of Naoshima, bleached driftwood, Aji granite, and board-formed concrete frame shifting tidal light.',
    climateNote: 'Mild maritime Mediterranean-like microclimate with over 240 dry days annually and gentle sea breezes.',
    accessNote: '40 minutes by Kiriya private wooden launch from Uno Port, or direct helipad transfer from Kansai.',
    localCraft: 'Aji grey granite carving, Setouchi sea salt harvesting, and indigo Kurashiki textiles.',
    seasons: [
      { season: 'Spring', months: 'March – May', atmosphere: 'Clear horizon lines and flowering coastal citrus groves.', temperatureC: '13°C – 21°C' },
      { season: 'Summer', months: 'June – August', atmosphere: 'Glassy evening calms, warm sea swims, and late amber sunsets.', temperatureC: '24°C – 32°C' },
      { season: 'Autumn', months: 'September – November', atmosphere: 'Crisp maritime visibility across dozens of terraced islands.', temperatureC: '15°C – 23°C' },
      { season: 'Winter', months: 'December – February', atmosphere: 'Solitary beaches, crisp north wind, and vibrant winter sea bream.', temperatureC: '5°C – 12°C' },
    ],
  },
  {
    id: 'dest-hakone',
    slug: 'hakone-caldera',
    name: 'Hakone Caldera',
    prefecture: 'Kanagawa Prefecture',
    regionLabel: 'Sengokuhara Ridge',
    coordinates: '35.2662° N, 139.0085° E',
    elevation: '740 m volcanic plateau',
    landscape: 'Caldera',
    image: IMAGES.hakoneOnsen,
    imageAlt: 'Carved volcanic stone geothermal bath overlooking misty mountain forest in Hakone',
    summary: 'High volcanic ridge shaped by mineral steam vents, silver susuki grass plains, and quiet cedar-framed thermal springs.',
    editorialIntro:
      'Set high inside an ancient caldera rim west of Tokyo, Sengokuhara opens into a wide bowl of tall pampas grass and beech forest. Beneath the basalt crust, mineral-rich geothermal waters rise naturally at 68°C, cooled exclusively with mountain snowmelt.',
    climateNote: 'Brisk mountain air with dramatic cloud inversions filling the valley at sunrise.',
    accessNote: '75 minutes from Tokyo via private car or 35 minutes from Odawara Shinkansen platform.',
    localCraft: 'Hakone yosegi-zaiku wood marquetry and hand-hammered copper kettles.',
    seasons: [
      { season: 'Spring', months: 'March – May', atmosphere: 'Late-blooming mountain azaleas and bright green beech canopy.', temperatureC: '8°C – 17°C' },
      { season: 'Summer', months: 'June – August', atmosphere: 'Cool high-altitude refuge from lowland humidity; mist-draped mornings.', temperatureC: '18°C – 25°C' },
      { season: 'Autumn', months: 'September – November', atmosphere: 'Golden susuki plumes rippling across the plateau under clear skies.', temperatureC: '9°C – 18°C' },
      { season: 'Winter', months: 'December – February', atmosphere: 'Sub-zero nights ideal for steaming outdoor basalt onsen under bright stars.', temperatureC: '-2°C – 6°C' },
    ],
  },
  {
    id: 'dest-yakushima',
    slug: 'yakushima-cloud-forest',
    name: 'Yakushima Forest',
    prefecture: 'Kagoshima Prefecture',
    regionLabel: 'Anbo Granite Gorge',
    coordinates: '30.3358° N, 130.5567° E',
    elevation: '410 m sub-montane canopy',
    landscape: 'Rainforest',
    image: IMAGES.yakushimaForest,
    imageAlt: 'Ancient moss-covered cedar trail and quiet wooden tea pavilion in Yakushima forest',
    summary: 'A UNESCO-listed granite island off southern Kyushu where thousand-year cedars drink from constant coastal rain and granite streams.',
    editorialIntro:
      'Rising abruptly nearly two thousand meters out of the East China Sea, Yakushima traps warm maritime clouds against its granite core. The result is an extraordinary primeval rainforest where every boulder and cedar root wears thick velvet moss.',
    climateNote: 'Frequent lyrical rain showers that deepen forest aromatics; warm subtropical foothills.',
    accessNote: 'Short regional flight from Kagoshima or Fukuoka followed by a 25-minute forest road ascent.',
    localCraft: 'Fallen yakusugi cedar woodturning and wild mountain camellia oil pressing.',
    seasons: [
      { season: 'Spring', months: 'March – May', atmosphere: 'New cedar needles, roaring snowmelt granite waterfalls, blooming wild orchids.', temperatureC: '14°C – 22°C' },
      { season: 'Summer', months: 'June – August', atmosphere: 'Lush canopy shelter, cool emerald river swimming holes, warm sea breezes.', temperatureC: '23°C – 29°C' },
      { season: 'Autumn', months: 'September – November', atmosphere: 'Clear blue ridge mornings and rich resin scent along quiet mossy trails.', temperatureC: '16°C – 24°C' },
      { season: 'Winter', months: 'December – February', atmosphere: 'Mild forest trails with occasional snow dusting the high granite peaks above.', temperatureC: '9°C – 15°C' },
    ],
  },
];

export const PROPERTIES: Property[] = [
  {
    id: 'prop-kyoto',
    slug: 'kiriya-kyoto',
    destinationId: 'dest-kyoto',
    name: 'Kiriya Kyoto',
    japaneseName: '桐屋 京都',
    locationLine: 'Takagamine Valley · Kyoto',
    landscape: 'Valley',
    architect: 'Kenji Takahashi Studio',
    yearOpened: 2023,
    suiteCount: 14,
    acreage: '4.2 Hectares',
    heroImage: IMAGES.kyotoHero,
    heroImageAlt: 'Kiriya Kyoto main charred cedar pavilion overlooking still basalt water',
    galleryImages: [
      { src: IMAGES.kyotoHero, alt: 'Cantilevered verandah and reflecting pool at Kiriya Kyoto', caption: 'East Tea Verandah at first light' },
      { src: IMAGES.hinokiSuite, alt: 'Hinoki wood and tatami interior suite at Kiriya Kyoto', caption: 'Garden Pavilion sleeping platform and shoji screen' },
      { src: IMAGES.kaisekiDining, alt: 'Monolithic keyaki wood kaiseki counter at Kiriya Kyoto', caption: 'Eight-seat Keyaki Counter, Shizen Dining Room' },
    ],
    tagline: 'Fourteen timber pavilions arranged around a silent basalt water mirror.',
    description:
      'Built without nails using traditional *tsugite* joinery, Kiriya Kyoto sits low along a natural spring line at the foot of Mount Washigamine. Each pavilion is separated by rammed-earth garden walls and bamboo groves so guests encounter only landscape, light, and water.',
    architecturalThesis:
      'Every sightline terminates in either a framed maple bough or unbroken water surface, honoring the classical *shakkei* principle of borrowed scenery.',
    materialsUsed: ['Charred Kitayama Cedar (Yakisugi)', 'Hand-Troweled Shikkui Lime Plaster', 'Kurama Basalt', 'Unbleached Kyoto Linen'],
    arrivalProtocol: 'Guests enter beneath an unmarked cedar lintel and step across shallow water stones into a quiet reception tearoom—no check-in desk exists.',
    checkInTime: '15:00',
    checkOutTime: '12:00',
    highlights: [
      { label: 'Pavilions', value: '14 Private Units' },
      { label: 'Estate Grounds', value: '4.2 Hectares' },
      { label: 'Dining Room', value: '8-Seat Kaiseki' },
      { label: 'Water Source', value: 'Private Well & Spring' },
    ],
  },
  {
    id: 'prop-naoshima',
    slug: 'kiriya-naoshima',
    destinationId: 'dest-naoshima',
    name: 'Kiriya Naoshima',
    japaneseName: '桐屋 直島',
    locationLine: 'Honmura Bluff · Seto Inland Sea',
    landscape: 'Coastal',
    architect: 'Atelier Noriaki Sato',
    yearOpened: 2024,
    suiteCount: 12,
    acreage: '2.8 Hectares',
    heroImage: IMAGES.naoshimaCoast,
    heroImageAlt: 'Kiriya Naoshima minimalist concrete and cedar terrace overlooking the Seto Inland Sea',
    galleryImages: [
      { src: IMAGES.naoshimaCoast, alt: 'Infinity tidal deck at Kiriya Naoshima', caption: 'West Horizon Deck above the Seto Inland Sea' },
      { src: IMAGES.hinokiSuite, alt: 'Minimalist limestone and timber suite interior', caption: 'Bluff Suite interior looking inward to private court' },
      { src: IMAGES.kaisekiDining, alt: 'Sea-harvest dining counter', caption: 'Evening charcoal hearth service' },
    ],
    tagline: 'Monolithic concrete and weathered cypress poised above calm salt tides.',
    description:
      'Tucked into a pine-shaded cove on Naoshima’s eastern rim, twelve coastal suites follow the natural contour of the bluff. Deep cantilevered eaves shield floor-to-ceiling low-iron glazing, turning the calm Seto Inland Sea into an ever-changing ink painting.',
    architecturalThesis:
      'Board-formed concrete walls cast with local cedar planks preserve the wood grain in mineral permanence against coastal salt air.',
    materialsUsed: ['Cedar-Imprinted Concrete', 'Aji Grey Granite', 'Weathered Japanese Cypress', 'Raw Brass Hardware'],
    arrivalProtocol: 'Arrival via private launch to our stone jetty, followed by a quiet three-minute ascent through coastal black pines.',
    checkInTime: '15:00',
    checkOutTime: '11:30',
    highlights: [
      { label: 'Suites', value: '12 Sea-Facing' },
      { label: 'Coastline', value: '320 m Private Cove' },
      { label: 'Vessel', value: 'Private Wooden Launch' },
      { label: 'Gallery Access', value: 'Curated After-Hours' },
    ],
  },
  {
    id: 'prop-hakone',
    slug: 'kiriya-hakone',
    destinationId: 'dest-hakone',
    name: 'Kiriya Hakone',
    japaneseName: '桐屋 箱根',
    locationLine: 'Sengokuhara Caldera · Kanagawa',
    landscape: 'Caldera',
    architect: 'Haruka Mori & Associates',
    yearOpened: 2022,
    suiteCount: 10,
    acreage: '6.0 Hectares',
    heroImage: IMAGES.hakoneOnsen,
    heroImageAlt: 'Private volcanic stone thermal bath overlooking misty forest at Kiriya Hakone',
    galleryImages: [
      { src: IMAGES.hakoneOnsen, alt: 'Open-air volcanic stone bathhouse at Kiriya Hakone', caption: 'Private basalt onsen fed by Sengokuhara spring' },
      { src: IMAGES.kyotoHero, alt: 'Timber pavilion surrounded by mountain forest', caption: 'North Caldera Lodge' },
      { src: IMAGES.hinokiSuite, alt: 'Warm cedar bedroom suite', caption: 'Thermal Residence sleeping sanctuary' },
    ],
    tagline: 'Ten geothermal residences carved into a misty volcanic ridge.',
    description:
      'Every villa at Kiriya Hakone is anchored by a monolithic basalt soaking basin fed continuously by a private mineral spring. Floor-level tatami galleries open completely onto mossy beech ravines, blurring the boundary between steam and mountain cloud.',
    architecturalThesis:
      'Built to age gracefully under heavy mountain moisture, pairing deep copper-flashed overhangs with hand-split volcanic stone.',
    materialsUsed: ['Honed Odawara Basalt', 'Hinoki Heartwood', 'Oxide-Patina Copper', 'Oya Volcanic Tuff'],
    arrivalProtocol: 'Heated stone courtyard welcome with roasted soba tea and private villa orientation.',
    checkInTime: '14:30',
    checkOutTime: '12:00',
    highlights: [
      { label: 'Villas', value: '10 Thermal Residences' },
      { label: 'Spring Source', value: '68°C Natural Mineral' },
      { label: 'Elevation', value: '740 m Caldera Rim' },
      { label: 'Bathhouses', value: 'Indoor & Forest Baths' },
    ],
  },
  {
    id: 'prop-yakushima',
    slug: 'kiriya-yakushima',
    destinationId: 'dest-yakushima',
    name: 'Kiriya Yakushima',
    japaneseName: '桐屋 屋久島',
    locationLine: 'Anbo Gorge · Kagoshima',
    landscape: 'Rainforest',
    architect: 'Tadao & Mizuki Studio',
    yearOpened: 2025,
    suiteCount: 8,
    acreage: '11.5 Hectares',
    heroImage: IMAGES.yakushimaForest,
    heroImageAlt: 'Mossy cedar forest sanctuary cabin in Yakushima',
    galleryImages: [
      { src: IMAGES.yakushimaForest, alt: 'Forest path to Kiriya Yakushima tea cabin', caption: 'Moss stone approach through Anbo cedar canopy' },
      { src: IMAGES.hakoneOnsen, alt: 'Rainwater-sheltered timber bath terrace', caption: 'Canopy soaking terrace' },
      { src: IMAGES.hinokiSuite, alt: 'Quiet timber cabin interior', caption: 'Rainforest Cabin sleeping alcove' },
    ],
    tagline: 'Eight elevated cedar cabins suspended gently above moss and granite streams.',
    description:
      'Constructed on minimal steel piers to leave ancient tree roots undisturbed, Kiriya Yakushima consists of only eight forest cabins and a communal hearth library. Rainwater cascades off pitched cedar-shingle eaves into fern gullies below.',
    architecturalThesis:
      'Zero-excavation architecture that touches the forest floor lightly, allowing moss and ferns to reclaim every footing.',
    materialsUsed: ['Salvaged Yakusugi Cedar', 'Hand-Split Granite', 'Beeswax-Treated Pine', 'Natural Charcoal Dye'],
    arrivalProtocol: 'Guided forest path walk under oiled paper umbrellas with warm ginger broth upon arrival.',
    checkInTime: '15:00',
    checkOutTime: '11:00',
    highlights: [
      { label: 'Cabins', value: '8 Forest Cabins' },
      { label: 'Reserve', value: '11.5 Hectares Private' },
      { label: 'Footprint', value: 'Zero-Excavation Piers' },
      { label: 'Guides', value: 'Resident Botanists' },
    ],
  },
];

export const ACCOMMODATIONS: Accommodation[] = [
  {
    id: 'acc-kyoto-moss-pavilion',
    propertyId: 'prop-kyoto',
    name: 'Moss Courtyard Pavilion',
    category: 'Pavilion',
    areaSqm: 88,
    terraceSqm: 26,
    maxGuests: 2,
    bedding: 'Low King Platform (or Twin Futon on Tatami)',
    view: 'Private moss courtyard & bamboo wall',
    privateBath: 'Deep Hinoki Cypress Soaking Tub',
    indicativeNightlyJpy: 185000,
    image: IMAGES.hinokiSuite,
    imageAlt: 'Hinoki wood pavilion interior with shoji screens and tatami',
    summary: 'An intimate single-level pavilion wrapped around a private enclosed moss garden, centered on a serene tatami tea alcove.',
    spatialNotes: 'Sliding shoji panels retract fully into cedar wall pockets, opening the sleeping platform directly to morning garden breezes.',
    inclusions: ['Seasonal breakfast in-pavilion or dining room', 'Evening matcha & wagashi service', 'Private tea garden access'],
    floorplanLayout: 'courtyard-l',
  },
  {
    id: 'acc-kyoto-water-residence',
    propertyId: 'prop-kyoto',
    name: 'Takagamine Water Residence',
    category: 'Residence',
    areaSqm: 164,
    terraceSqm: 48,
    maxGuests: 4,
    bedding: 'Two King Bedrooms + Separate Study',
    view: 'Cantilevered over central basalt reflecting pool',
    privateBath: 'Indoor Granite & Outdoor Cedar Bath',
    indicativeNightlyJpy: 340000,
    image: IMAGES.kyotoHero,
    imageAlt: 'Cantilevered water residence overlooking Kyoto reflecting pool',
    summary: 'Our flagship two-bedroom architectural residence projecting over the northern reflecting basin with an unobstructed mountain horizon.',
    spatialNotes: 'Features a dedicated hearth room, private pantry, and two independent sleeping wings separated by a central timber gallery.',
    inclusions: ['Private Kyoto station saloon transfers', 'Seasonal breakfast & in-residence kaiseki option', 'Dedicated butler service'],
    floorplanLayout: 'courtyard-l',
  },
  {
    id: 'acc-naoshima-horizon-suite',
    propertyId: 'prop-naoshima',
    name: 'Seto Horizon Suite',
    category: 'Suite',
    areaSqm: 96,
    terraceSqm: 34,
    maxGuests: 2,
    bedding: 'King Platform Facing Sea Horizon',
    view: 'Uninterrupted Seto Inland Sea & Island Archipelago',
    privateBath: 'Honed Aji Stone Rain Shower & Deep Soak',
    indicativeNightlyJpy: 195000,
    image: IMAGES.naoshimaCoast,
    imageAlt: 'Coastal horizon suite terrace overlooking Seto Inland Sea',
    summary: 'Positioned along the western bluff with a wide cantilevered timber deck calibrated to twilight reflections across the sea.',
    spatialNotes: 'Acoustic cedar slats soften ocean echoes while low-slung linen seating frames an eighteen-meter glass expanse.',
    inclusions: ['Daily coastal breakfast', 'Private port launch transfers', 'Bicycles for island exploration'],
    floorplanLayout: 'linear-sea',
  },
  {
    id: 'acc-naoshima-bluff-residence',
    propertyId: 'prop-naoshima',
    name: 'Honmura Bluff Residence',
    category: 'Residence',
    areaSqm: 178,
    terraceSqm: 62,
    maxGuests: 4,
    bedding: 'Two Sea-Facing King Pavilions',
    view: 'Panoramic headland & private infinity water court',
    privateBath: 'Dual Stone Baths & Sea-Facing Sauna',
    indicativeNightlyJpy: 365000,
    image: IMAGES.naoshimaCoast,
    imageAlt: 'Honmura Bluff Residence infinity basin at twilight',
    summary: 'A sculptural concrete-and-cypress compound with an integrated infinity water court and private cedar Finnish sauna.',
    spatialNotes: 'Designed for extended creative stays with a quiet sea-view library desk and private dining terrace.',
    inclusions: ['Private wooden boat charter (2 hours)', 'After-hours gallery curator briefing', 'Full seasonal breakfast'],
    floorplanLayout: 'linear-sea',
  },
  {
    id: 'acc-hakone-caldera-suite',
    propertyId: 'prop-hakone',
    name: 'Caldera Mineral Suite',
    category: 'Suite',
    areaSqm: 104,
    terraceSqm: 28,
    maxGuests: 2,
    bedding: 'King Platform + Heated Limestone Floor',
    view: 'Sengokuhara beech forest & mist ravine',
    privateBath: 'Private Open-Air Basalt Geothermal Onsen',
    indicativeNightlyJpy: 220000,
    image: IMAGES.hakoneOnsen,
    imageAlt: 'Caldera Mineral Suite private open-air volcanic stone onsen',
    summary: 'Built around an open-air carved basalt onsen continuously replenished by natural volcanic mineral water.',
    spatialNotes: 'A sunken hearth alcove and heated limestone thresholds keep winter evenings effortless between bath rituals.',
    inclusions: ['24-hour private geothermal spring flow', 'Evening mountain kaiseki & morning breakfast', 'Guided caldera walk'],
    floorplanLayout: 'onsen-split',
  },
  {
    id: 'acc-hakone-ridge-villa',
    propertyId: 'prop-hakone',
    name: 'Volcanic Ridge Villa',
    category: 'Residence',
    areaSqm: 192,
    terraceSqm: 54,
    maxGuests: 4,
    bedding: 'Two Master Suites + Tatami Lounge',
    view: 'Elevated caldera rim & private cedar grove',
    privateBath: 'Indoor Hinoki Bath + Outdoor Dual Basalt Onsen',
    indicativeNightlyJpy: 390000,
    image: IMAGES.hakoneOnsen,
    imageAlt: 'Volcanic Ridge Villa open-air geothermal bath in mist',
    summary: 'Our largest mountain residence with dual geothermal pools, an indoor cypress steam room, and panoramic sliding timber walls.',
    spatialNotes: 'Secluded at the highest contour of the estate for complete acoustic isolation.',
    inclusions: ['Private Odawara station chauffeur', 'In-villa kaiseki dinner & breakfast', '60-minute thermal bodywork session'],
    floorplanLayout: 'onsen-split',
  },
  {
    id: 'acc-yakushima-canopy-cabin',
    propertyId: 'prop-yakushima',
    name: 'Anbo Canopy Cabin',
    category: 'Pavilion',
    areaSqm: 82,
    terraceSqm: 24,
    maxGuests: 2,
    bedding: 'Raised Yakusugi Timber King Bed',
    view: 'Ancient moss forest & granite boulder stream',
    privateBath: 'Covered Forest Verandah Cedar Tub',
    indicativeNightlyJpy: 175000,
    image: IMAGES.yakushimaForest,
    imageAlt: 'Anbo Canopy Cabin tucked inside mossy Yakushima cedar forest',
    summary: 'Suspended gently among giant cedar trunks on steel piers, featuring a wood-burning hearth and rain-sheltered verandah bath.',
    spatialNotes: 'Unfinished yakusugi interior wall panels release subtle resinous warmth when rain dampens the forest outside.',
    inclusions: ['Half-day botanist-guided cedar trail', 'Breakfast & forest hearth dinner', 'Technical rain gear & cedar walking staff'],
    floorplanLayout: 'forest-loft',
  },
  {
    id: 'acc-yakushima-river-house',
    propertyId: 'prop-yakushima',
    name: 'Granite River House',
    category: 'Residence',
    areaSqm: 148,
    terraceSqm: 44,
    maxGuests: 4,
    bedding: 'Two Timber Loft Bedrooms',
    view: 'Private emerald gorge & waterfall cascade',
    privateBath: 'Dual Cedar Baths overlooking River Stones',
    indicativeNightlyJpy: 310000,
    image: IMAGES.yakushimaForest,
    imageAlt: 'Granite River House path through old-growth forest',
    summary: 'Positioned directly above an untouched granite cascade, combining two sleeping cabins linked by a covered cedar bridge.',
    spatialNotes: 'Includes a private tea & botanical drying room overlooking the rushing mountain current.',
    inclusions: ['Full-day private summit or ancient cedar excursion', 'Airport transfers', 'All meals & cellar tea pairings'],
    floorplanLayout: 'forest-loft',
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-kyoto-dawn-moss',
    destinationId: 'dest-kyoto',
    propertyId: 'prop-kyoto',
    title: 'Dawn Temple Garden & Whisked Tea',
    season: 'All Seasons',
    duration: '2.5 Hours · 06:30 Start',
    groupLimit: 'Private (Max 4 Guests)',
    indicativeFeeJpy: 38000,
    image: IMAGES.kyotoHero,
    imageAlt: 'Early morning mist over moss garden and cedar pavilion in Kyoto',
    summary: 'Silent early-morning entry to a neighboring 15th-century sub-temple before public hours, followed by stone-milled Uji matcha.',
    narrative: 'Walk across dew-soaked stepping stones in the company of the resident priest, observing raked gravel and moss stillness before returning for warm breakfast.',
  },
  {
    id: 'exp-naoshima-sea-crossing',
    destinationId: 'dest-naoshima',
    propertyId: 'prop-naoshima',
    title: 'Private Wooden Launch & Teshima Crossing',
    season: 'Spring',
    duration: '4 Hours · Tide-Timed',
    groupLimit: 'Private Charter (Max 6 Guests)',
    indicativeFeeJpy: 85000,
    image: IMAGES.naoshimaCoast,
    imageAlt: 'Seto Inland Sea calm waters from coastal terrace',
    summary: 'Cross the calm Seto channels aboard Kiriya’s cedar motor launch with an architectural docent to remote island art installations.',
    narrative: 'Drop anchor in sheltered granite coves for coastal bento prepared by our chef, returning as twilight settles across the inland islands.',
  },
  {
    id: 'exp-hakone-geothermal-ritual',
    destinationId: 'dest-hakone',
    propertyId: 'prop-hakone',
    title: 'Thermal Hydrotherapy & Caldera Ridge Walk',
    season: 'Autumn',
    duration: '3 Hours',
    groupLimit: 'Private (Max 2 Guests)',
    indicativeFeeJpy: 44000,
    image: IMAGES.hakoneOnsen,
    imageAlt: 'Volcanic basalt geothermal bath overlooking misty ridge',
    summary: 'Guided ridge hike through golden susuki grasslands followed by contrast mineral immersion and hinoki oil compression.',
    narrative: 'Learn traditional Japanese *toji* therapeutic bathing cadence calibrated to volcanic mineral temperature gradients.',
  },
  {
    id: 'exp-yakushima-ancient-cedar',
    destinationId: 'dest-yakushima',
    propertyId: 'prop-yakushima',
    title: 'Old-Growth Yakusugi Canopy Expedition',
    season: 'All Seasons',
    duration: '6 Hours',
    groupLimit: 'Private Botanist Guide (Max 4 Guests)',
    indicativeFeeJpy: 62000,
    image: IMAGES.yakushimaForest,
    imageAlt: 'Ancient moss cedar forest trail in Yakushima',
    summary: 'Ascend beyond tourist boardwalks with our resident forest ecologist to meet two-thousand-year-old cedars in quiet cloud cover.',
    narrative: 'Includes warm miso soup brewed beside a granite stream with boiled mountain spring water and seasonal rice balls wrapped in bamboo leaves.',
  },
  {
    id: 'exp-kyoto-kiln-atelier',
    destinationId: 'dest-kyoto',
    propertyId: 'prop-kyoto',
    title: 'Wood-Fired Stoneware Atelier Session',
    season: 'Winter',
    duration: '3 Hours',
    groupLimit: 'Private (Max 2 Guests)',
    indicativeFeeJpy: 48000,
    image: IMAGES.kaisekiDining,
    imageAlt: 'Handmade matte stoneware vessels on timber counter',
    summary: 'Spend an afternoon in the northern hills studio of ceramicist Daiki Harada, shaping vessels used in Kiriya dining rooms.',
    narrative: 'Work local Shigaraki clay mixed with mountain ash glaze; finished pieces are fired in the next seasonal anagama kiln cycle and shipped worldwide.',
  },
  {
    id: 'exp-naoshima-salt-forage',
    destinationId: 'dest-naoshima',
    propertyId: 'prop-naoshima',
    title: 'Low-Tide Seaweed & Citrus Harvest',
    season: 'Summer',
    duration: '3 Hours',
    groupLimit: 'Small Group (Max 4 Guests)',
    indicativeFeeJpy: 36000,
    image: IMAGES.kaisekiDining,
    imageAlt: 'Seasonal Japanese coastal culinary counter preparation',
    summary: 'Forage sea fennel and wild wakame along coastal rocks with our chef before preparing an intimate charcoal lunch.',
    narrative: 'Trace Setouchi’s maritime pantry from intertidal stone pools straight to the kitchen counter.',
  },
];

export const DINING_VENUES: DiningVenue[] = [
  {
    id: 'din-kyoto-shizen',
    propertyId: 'prop-kyoto',
    name: 'Shizen Counter',
    cuisineStyle: 'Seasonal Kyoto Kaiseki',
    seatCount: 8,
    hours: 'Dinner 18:00 & 20:30 · Breakfast 07:30–10:00',
    chefName: 'Chef Kenjiro Morita',
    image: IMAGES.kaisekiDining,
    imageAlt: 'Chef plating seasonal kaiseki course at monolithic timber counter',
    philosophy:
      'Eight seats carved along a single 300-year-old keyaki slab. Our menu changes every fifteen days according to the twenty-four traditional solar micro-seasons (*sekki*), centering on soft Kyoto well-water dashi and wild mountain greens.',
    seasonalMenus: [
      {
        season: 'Spring',
        courses: [
          { courseName: 'Sakizuke', dishTitle: 'Chilled Bamboo Shoot & Kinome Leaf Broth', provenance: 'Oharano bamboo grove, harvested at dawn' },
          { courseName: 'Owan', dishTitle: 'Clear Kelp Dashi with Tilefish & Rape Blossom', provenance: 'Wakasa Bay line-caught amadai, Rishiri kelp' },
          { courseName: 'Yakimono', dishTitle: 'Charcoal-Kissed Sweetfish with Young Ginger', provenance: 'Katsura River upper weir' },
        ],
      },
      {
        season: 'Summer',
        courses: [
          { courseName: 'Sakizuke', dishTitle: 'Silk Tofu with Sea Urchin & Mountain Wasabi', provenance: 'Northern Kyoto spring water, Izu wasabi' },
          { courseName: 'Owan', dishTitle: 'Pike Conger & Winter Melon in Clear Ginger Broth', provenance: 'Awaji Island hamo, Kamigamo heirloom melon' },
          { courseName: 'Shokuji', dishTitle: 'Claypot Sea Bream Rice with Pickled Plum', provenance: 'Ohara farm koshihikari, three-year aged ume' },
        ],
      },
      {
        season: 'Autumn',
        courses: [
          { courseName: 'Sakizuke', dishTitle: 'Steamed Matsutake & Ginkgo Custard', provenance: 'Tamba pine ridge, roasted ginkgo' },
          { courseName: 'Hassun', dishTitle: 'Smoked Duck, Persimmon & Chestnut Leaf Platter', provenance: 'Tambasasayama mountain harvest' },
          { courseName: 'Yakimono', dishTitle: 'Charred Nodoguro over Cedar Needles', provenance: 'Kanazawa deep-water blackthroat seaperch' },
        ],
      },
      {
        season: 'Winter',
        courses: [
          { courseName: 'Sakizuke', dishTitle: 'Snow Crab & Roasted Turnip Emulsion', provenance: 'Maizuru winter snow crab, Shogoin turnip' },
          { courseName: 'Owan', dishTitle: 'Fugu Milt & Yuzu Peel in White Miso Broth', provenance: 'Shimono-seki pufferfish, Kyoto white miso' },
          { courseName: 'Shokuji', dishTitle: 'Smoked Radish & Aged Wagyu Claypot Rice', provenance: 'Omi valley pasture, binchotan hearth' },
        ],
      },
    ],
  },
  {
    id: 'din-naoshima-shio',
    propertyId: 'prop-naoshima',
    name: 'Shio Coastal Hearth',
    cuisineStyle: 'Setouchi Maritime & Binchotan',
    seatCount: 14,
    hours: 'Dinner 18:00–21:30 · Lunch 12:00–14:00',
    chefName: 'Chef Aya Nishimura',
    image: IMAGES.naoshimaCoast,
    imageAlt: 'Coastal pavilion overlooking Seto Inland Sea',
    philosophy:
      'Set directly above the tidal rocks, Shio cooks exclusively with morning boat landings from small-vessel Setouchi fishermen, island-pressed olive oil, and sun-dried sea salt.',
    seasonalMenus: [
      {
        season: 'Spring',
        courses: [
          { courseName: 'Crudo', dishTitle: 'Seto Sea Bream with Green Mandarin Salt', provenance: 'Honmura morning tide auction' },
          { courseName: 'Hearth', dishTitle: 'Grilled Octopus & Fennel Flower', provenance: 'Shodoshima rocky shelf' },
        ],
      },
      {
        season: 'Summer',
        courses: [
          { courseName: 'Crudo', dishTitle: 'Spanish Mackerel Tataki over Fig Leaf', provenance: 'Seto central strait' },
          { courseName: 'Hearth', dishTitle: 'Salt-Crusted Sea Bass & Charred Tomato', provenance: 'Teshima terraced farms' },
        ],
      },
      {
        season: 'Autumn',
        courses: [
          { courseName: 'Crudo', dishTitle: 'Striped Jack & Smoked Soy Pear', provenance: 'Awaji channel' },
          { courseName: 'Hearth', dishTitle: 'Charcoal Cuttlefish & Squid Ink Rice', provenance: 'Naoshima south cove' },
        ],
      },
      {
        season: 'Winter',
        courses: [
          { courseName: 'Crudo', dishTitle: 'Oyster & Ponzu Jelly on Aji Stone', provenance: 'Hinase winter beds' },
          { courseName: 'Hearth', dishTitle: 'Braised Amberjack Collar & Daikon', provenance: 'Naruto Strait current' },
        ],
      },
    ],
  },
  {
    id: 'din-hakone-kemuri',
    propertyId: 'prop-hakone',
    name: 'Kemuri Hearth & Cellar',
    cuisineStyle: 'Mountain Irori & Sake Pairing',
    seatCount: 12,
    hours: 'Dinner 18:00–21:30',
    chefName: 'Chef Daichi Fujimoto',
    image: IMAGES.hakoneOnsen,
    imageAlt: 'Hakone mountain dining and mist atmosphere',
    philosophy:
      'Centered on a sunken volcanic-stone hearth (*irori*), Kemuri pairs wild mountain root vegetables, Sagami Bay shellfish, and aged junmai sake warmed in tin chirori vessels.',
    seasonalMenus: [
      {
        season: 'Spring',
        courses: [
          { courseName: 'Irori', dishTitle: 'Skewered Mountain Trout & Wild Sansho', provenance: 'Ashinoko upper stream' },
          { courseName: 'Pot', dishTitle: 'Foraged Mountain Herb & Duck Nabe', provenance: 'Hakone north ridge' },
        ],
      },
      {
        season: 'Summer',
        courses: [
          { courseName: 'Cold', dishTitle: 'Hand-Cut Buckwheat Soba & Cold Mountain Broth', provenance: 'Sengokuhara buckwheat harvest' },
          { courseName: 'Irori', dishTitle: 'Charred Abalone & Seaweed Butter', provenance: 'Manazuru peninsula' },
        ],
      },
      {
        season: 'Autumn',
        courses: [
          { courseName: 'Irori', dishTitle: 'Roasted Venison Loin & Black Garlic Miso', provenance: 'Izu highland forest' },
          { courseName: 'Pot', dishTitle: 'Wild Mushroom & Chestnut Rice', provenance: 'Hakone beech forest' },
        ],
      },
      {
        season: 'Winter',
        courses: [
          { courseName: 'Irori', dishTitle: 'Slow-Roasted Kuroge Beef over Cedar Charcoal', provenance: 'Ashigara pasture' },
          { courseName: 'Pot', dishTitle: 'Spiny Lobster & White Miso Hearth Broth', provenance: 'Sagami Bay deep reef' },
        ],
      },
    ],
  },
  {
    id: 'din-yakushima-mizu',
    propertyId: 'prop-yakushima',
    name: 'Mizu Forest Table',
    cuisineStyle: 'Botanical Roots & Island Catch',
    seatCount: 10,
    hours: 'Dinner 18:30 · Breakfast 08:00',
    chefName: 'Chef Saki Takahashi',
    image: IMAGES.yakushimaForest,
    imageAlt: 'Yakushima forest cabin sanctuary',
    philosophy:
      'Every dish is built on Yakushima’s remarkably soft granite-filtered water, flying fish caught off Anbo port, wild mountain camellia oil, and fermented island citrus.',
    seasonalMenus: [
      {
        season: 'Spring',
        courses: [
          { courseName: 'Root', dishTitle: 'Braised Mountain Taro & Flying Fish Dashi', provenance: 'Anbo terrace gardens' },
          { courseName: 'Grill', dishTitle: 'Charred Tankan Citrus-Glazed Amberjack', provenance: 'Yakushima south orchard' },
        ],
      },
      {
        season: 'Summer',
        courses: [
          { courseName: 'Cold', dishTitle: 'Chilled Somen with Wild Ginger & Smoked Bonito', provenance: 'Kagoshima artisanal drying shed' },
          { courseName: 'Grill', dishTitle: 'Whole Grilled Flying Fish & Sea Salt', provenance: 'Anbo dayboat' },
        ],
      },
      {
        season: 'Autumn',
        courses: [
          { courseName: 'Root', dishTitle: 'Smoked Sweet Potato & Fermented Rice Broth', provenance: 'Tanegashima neighbor harvest' },
          { courseName: 'Grill', dishTitle: 'Charred Island Pork & Wild Herb Paste', provenance: 'Kagoshima highland farm' },
        ],
      },
      {
        season: 'Winter',
        courses: [
          { courseName: 'Pot', dishTitle: 'Granite Spring Hotpot with Red Snapper', provenance: 'East China Sea reef' },
          { courseName: 'Sweet', dishTitle: 'Warm Roasted Tea & Brown Sugar Tart', provenance: 'Yakushima organic tea slope' },
        ],
      },
    ],
  },
];

export const THERMAL_PROFILES: ThermalSpringProfile[] = [
  {
    propertyId: 'prop-hakone',
    sourceName: 'Sengokuhara Deep Caldera Bore No. 4',
    temperatureC: '68.4°C at source (41.5°C bath)',
    phValue: 'pH 7.4 (Neutral Sulfate-Chloride)',
    mineralComposition: 'Calcium Sulfate · Metasilicic Acid (142 mg/kg) · Magnesium',
    bathArchitecture: 'Open-air carved Odawara basalt basins shaded by hinoki eaves overlooking beech ravines.',
  },
  {
    propertyId: 'prop-kyoto',
    sourceName: 'Takagamine Sub-Granite Spring & Hinoki Steam',
    temperatureC: '40.5°C heated mineral spring',
    phValue: 'pH 7.1 (Soft Low-Mineral Well)',
    mineralComposition: 'Soft Silicate · Hinoki Essential Phytoncides · Low Hardness (28 mg/L)',
    bathArchitecture: 'Private hinoki wood tubs and a misty slate steam chamber infused with Kyoto cedar boughs.',
  },
  {
    propertyId: 'prop-naoshima',
    sourceName: 'Filtered Setouchi Thalasso Bath & Cedar Sauna',
    temperatureC: '39.5°C warm salt immersion',
    phValue: 'pH 7.8 (Maritime Mineral)',
    mineralComposition: 'Natural Sea Magnesium · Trace Iodine · Setouchi Sea Salt',
    bathArchitecture: 'Monolithic Aji granite saltwater soaking pools paired with an 85°C sea-view dry cedar sauna.',
  },
  {
    propertyId: 'prop-yakushima',
    sourceName: 'Anbo Soft Rainwater & Cedar Soak',
    temperatureC: '41.0°C wood-heated soft spring',
    phValue: 'pH 6.8 (Ultra-Soft Granite Filtrate)',
    mineralComposition: 'Ultra-Low TDS (14 mg/L) · Yakusugi Cedar Essence',
    bathArchitecture: 'Deep covered cedar tubs perched directly above granite boulders and natural forest waterfalls.',
  },
];

export const WELLNESS_TREATMENTS: WellnessTreatment[] = [
  {
    id: 'well-basalt-compress',
    propertyId: 'prop-hakone',
    title: 'Volcanic Basalt & Hinoki Compression',
    modality: 'Thermal',
    durationMinutes: 90,
    indicativeFeeJpy: 42000,
    description: 'Heated river basalt stones placed along meridian lines following thirty minutes of geothermal mineral soaking, concluding with warm cypress oil.',
  },
  {
    id: 'well-seitai-bodywork',
    propertyId: 'prop-kyoto',
    title: 'Kyoto Seitai Structural Release',
    modality: 'Bodywork',
    durationMinutes: 75,
    indicativeFeeJpy: 36000,
    description: 'Oil-free acupressure and slow breath-synchronized joint mobilization performed on floor-level tatami mats to restore natural posture.',
  },
  {
    id: 'well-singing-bowl',
    propertyId: 'prop-naoshima',
    title: 'Tidal Resonance & Breath Immersion',
    modality: 'Sound & Breath',
    durationMinutes: 60,
    indicativeFeeJpy: 28000,
    description: 'Evening acoustic resonance session inside our concrete sea pavilion using hand-hammered Sahari bronze bowls timed to slack tide.',
  },
  {
    id: 'well-camellia-ritual',
    propertyId: 'prop-yakushima',
    title: 'Wild Camellia & Cedar Forest Wrap',
    modality: 'Botanical',
    durationMinutes: 90,
    indicativeFeeJpy: 39000,
    description: 'Cold-pressed Yakushima camellia seed oil and steamed cedar leaf poultices following a guided forest immersion walk.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-ma-architecture',
    slug: 'architecture-of-interval-ma',
    title: 'On Ma: Designing What Remains Unbuilt',
    subtitle: 'Why emptiness between timber columns carries more emotional weight than ornament.',
    category: 'Architecture',
    publishedDate: 'November 2026',
    readTime: '6 min read',
    author: 'Kenji Takahashi',
    photographer: 'Haruka Ota',
    image: IMAGES.hinokiSuite,
    imageAlt: 'Shoji paper screens diffusing soft daylight onto hinoki wood and tatami',
    pullQuote: 'A room does not begin at its four walls; it begins in the pause between the garden stone and the threshold.',
    relatedPropertyId: 'prop-kyoto',
    paragraphs: [
      'When visitors first enter a Kiriya pavilion in Takagamine, they often comment on what is missing before noticing what is present. There are no gilded headboards, no chandeliers competing with the evening sky, and no television screens interrupting the quiet plane of hand-troweled lime plaster.',
      'In Japanese spatial thought, the character Ma (間) denotes an interval—not a void of neglect, but a deliberate pause that gives shape to sound, light, and movement. Between two charred cedar columns, an open verandah becomes an instrument for measuring morning mist as it drifts off the Kurama ridge.',
      'Every joinery detail in our Kyoto sanctuary was milled without visible steel fasteners. When wood expands in July humidity and contracts in January frost, the building breathes with an audible, barely perceptible creak. Architecture, treated honestly, stops performing for photographs and starts keeping time with the hillside.',
      'Our restraint extends to lighting. Rather than flooding suites with overhead illumination, low-wattage paper lanterns sit near the tatami level, preserving deep evening shadow in the upper timber rafters so the eye adjusts gently toward sleep.',
    ],
  },
  {
    id: 'art-setouchi-stone',
    slug: 'salt-and-aji-granite',
    title: 'Salt Wind and Aji Granite on the Seto Sea',
    subtitle: 'Selecting stone that weathers gracefully beside tidal channels.',
    category: 'Craft',
    publishedDate: 'October 2026',
    readTime: '5 min read',
    author: 'Noriaki Sato',
    photographer: 'Takumi Hasegawa',
    image: IMAGES.naoshimaCoast,
    imageAlt: 'Seto Inland Sea coastal terrace at dusk',
    pullQuote: 'Coastal buildings rarely fail from dramatic storms; they surrender quietly to daily salt crystal and wind.',
    relatedPropertyId: 'prop-naoshima',
    paragraphs: [
      'Just across the strait from Naoshima lies the quarry town of Aji, home to one of the densest fine-grained granites in East Asia. Known historically as the stone of temple lanterns and precision mortar blocks, Aji granite resists salt pitting with a quiet silver sheen.',
      'During construction of Kiriya Naoshima, master stonemasons hand-split boulders along natural cleavage lines for retaining terraces while honing interior bathroom slabs to a matte, non-slip finish that feels unexpectedly warm beneath bare feet.',
      'Paired with board-formed concrete imprinted by local cedar grain, the property asks very little maintenance from chemical sealants. Over decades, salt air will deepen the silver tone of the timber decks until the bluff house reads as an extension of the shoreline itself.',
    ],
  },
  {
    id: 'art-twenty-four-seasons',
    slug: 'table-governed-by-sekki',
    title: 'A Table Governed by Twenty-Four Micro-Seasons',
    subtitle: 'How Chef Kenjiro Morita writes a new menu every fifteen days.',
    category: 'Gastronomy',
    publishedDate: 'September 2026',
    readTime: '7 min read',
    author: 'Eriko Watanabe',
    photographer: 'Haruka Ota',
    image: IMAGES.kaisekiDining,
    imageAlt: 'Kaiseki chef placing seasonal garnish at timber counter',
    pullQuote: 'True luxury at the table is not rarity flown across continents—it is a bamboo shoot dug two hours before dinner.',
    relatedPropertyId: 'prop-kyoto',
    paragraphs: [
      'In conventional fine dining, menus stabilize around four broad quarters. Yet in Kyoto’s northern valleys, wild mountain vegetables peak for ten days and vanish; river sweetfish shift texture week by week as summer water warms.',
      'At Shizen Counter, our eight-seat kitchen follows the traditional *nijushisekki*—twenty-four micro-seasons spanning roughly fifteen days each. Each morning begins not with spreadsheets, but with farmers and foragers arriving at the stone kitchen door.',
      'Our dashi water is drawn daily from a deep subterranean vein shared with neighboring temple wells. Soft and low in iron, it allows kelp and shaved bonito to speak with crystalline clarity.',
    ],
  },
  {
    id: 'art-geothermal-silence',
    slug: 'geothermal-silence-hakone',
    title: 'The Quiet Physics of Volcanic Water',
    subtitle: 'Cooling 68°C mineral springs without diluting their geological character.',
    category: 'Seasonality',
    publishedDate: 'August 2026',
    readTime: '5 min read',
    author: 'Haruka Mori',
    photographer: 'Takumi Hasegawa',
    image: IMAGES.hakoneOnsen,
    imageAlt: 'Basalt volcanic onsen overlooking misty valley in Hakone',
    pullQuote: 'Water that travels centuries through volcanic basalt carries stillness before it ever reaches the cedar spout.',
    relatedPropertyId: 'prop-hakone',
    paragraphs: [
      'Many mountain resorts cool scalding spring water simply by blending it with cold tap water—stripping away mineral density in the process. At Kiriya Hakone, we route our 68°C source through an elevated cascade of grooved cedar channels (*yumomi*), allowing alpine air to cool the stream naturally before it enters guest basins.',
      'Sitting in 41.5°C water while cold mist drifts through beech branches creates a physiological calm that cannot be replicated indoors. Guests often find their sense of time dissolving within twenty minutes.',
    ],
  },
  {
    id: 'art-yakushima-rain',
    slug: 'listening-to-rain-yakushima',
    title: 'In Praise of Rain on Cedar Shingles',
    subtitle: 'Why Yakushima teaches travelers to welcome the days when umbrellas open.',
    category: 'Seasonality',
    publishedDate: 'July 2026',
    readTime: '4 min read',
    author: 'Mizuki Aoyama',
    photographer: 'Haruka Ota',
    image: IMAGES.yakushimaForest,
    imageAlt: 'Mossy ancient cedar path leading to timber cabin in Yakushima',
    pullQuote: 'Without thirty-five days of rain a month in the highlands, the velvet moss around Anbo would vanish in a single summer.',
    relatedPropertyId: 'prop-yakushima',
    paragraphs: [
      'Most coastal resorts apologize when rain arrives. In Yakushima, rain is the architect of everything guests come to witness. Moisture feeds three-thousand-year-old cedars, awakens deep forest resins, and turns granite cliff faces into silver ribbons.',
      'Our cabins feature wide pitched eaves and covered soaking decks designed expressly for watching storms pass through the gorge while sheltered beside a cedar fire.',
    ],
  },
];

export interface MaterialSpec {
  id: string;
  name: string;
  japanese: string;
  origin: string;
  finish: string;
  role: string;
  swatchHex: string;
  grainNote: string;
}

export const MATERIALS_LIBRARY: MaterialSpec[] = [
  {
    id: 'mat-yakisugi',
    name: 'Yakisugi Cedar',
    japanese: '焼杉',
    origin: 'Kitayama & Yoshino Forestry Cooperatives',
    finish: 'Kiln-charred & wire-brushed with camellia oil',
    role: 'Exterior rain-screen cladding resistant to rot, insects, and mountain moisture for eighty years.',
    swatchHex: '#252422',
    grainNote: 'Deep carbon sheen with tactile silver grain ridges.',
  },
  {
    id: 'mat-shikkui',
    name: 'Shikkui Lime Plaster',
    japanese: '漆喰',
    origin: 'Ehime Slaked Limestone & Seaweed Binder',
    finish: 'Hand-troweled matte mineral surface',
    role: 'Naturally regulates indoor humidity and absorbs odors across tatami suites without synthetic VOCs.',
    swatchHex: '#E8E5DC',
    grainNote: 'Subtle trowel undulations catching low raking daylight.',
  },
  {
    id: 'mat-hinoki',
    name: 'Hon-Hinoki Cypress',
    japanese: '本檜',
    origin: 'Kiso Valley Sustainable Harvest',
    finish: 'Unvarnished hand-planed (*kanna*) surface',
    role: 'Used for soaking tubs, door frames, and sleeping platforms—releasing calming natural phytoncides.',
    swatchHex: '#D8C29D',
    grainNote: 'Silky pale honey grain that mellows to warm amber.',
  },
  {
    id: 'mat-basalt',
    name: 'Honed Kurama & Odawara Basalt',
    japanese: '玄武岩',
    origin: 'Kyoto & Hakone Quarry Beds',
    finish: 'Thermal-flamed exterior / water-honed bath interiors',
    role: 'Anchors reflecting pools, hearth thresholds, and carved volcanic soaking basins.',
    swatchHex: '#3B3D3B',
    grainNote: 'Dense volcanic charcoal tone that deepens to jet black when wet.',
  },
];

export function formatJpy(amount: number): string {
  return `¥${amount.toLocaleString('en-US')}`;
}

export function getPropertyById(id: string): Property | undefined {
  return PROPERTIES.find((p) => p.id === id);
}

export function getDestinationById(id: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.id === id);
}

export function getAccommodationsByProperty(propertyId: string): Accommodation[] {
  return ACCOMMODATIONS.filter((a) => a.propertyId === propertyId);
}
