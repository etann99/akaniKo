export type Transaction = "vente" | "location";
export type PropertyType =
  | "appartement"
  | "maison"
  | "studio"
  | "villa"
  | "bungalow"
  | "terrain"
  | "terrain_agricole";

export type Listing = {
  id: string;
  title: string;
  city: string;
  neighborhood: string;
  type: PropertyType;
  transaction: Transaction;
  price: number; // en Ariary (MGA)
  surface: number; // m² ou ha selon landUnit
  landUnit?: "m2" | "ha";
  rooms: number;
  bedrooms: number;
  bathrooms: number;
  features: string[];
  premium: boolean;
  images: string[];
  description: string;
  contact: { agent: string; agency: string };
};

export const ALL_FEATURES = [
  "Vue mer",
  "Titre foncier",
  "Clôturé",
  "Puits",
  "Piscine",
  "Jardin",
  "Terrasse",
  "Parking",
  "Meublé",
  "Climatisation",
] as const;

export const isLand = (t: PropertyType) =>
  t === "terrain" || t === "terrain_agricole";

/**
 * Photos Unsplash curatées par contexte (immobilier Madagascar).
 * Hotlinking direct via images.unsplash.com.
 */
const U = (id: string) =>
  `https://images.unsplash.com/${id}?w=1600&q=80&auto=format&fit=crop`;

// Banques par catégorie — photos vérifiées
const VILLA_MODERN = [
  "photo-1613490493576-7fde63acd811",
  "photo-1564013799919-ab600027ffc6",
  "photo-1600585154340-be6161a56a0c",
  "photo-1600596542815-ffad4c1539a9",
  "photo-1600607687939-ce8a6c25118c",
  "photo-1600210492493-0946911123c7",
  "photo-1600566753190-17f0baa2a6c3",
];
const VILLA_TROPICAL = [
  "photo-1582268611958-ebfd161ef9cf",
  "photo-1540541338287-41700207dee6",
  "photo-1505228395891-9a51e7e86bf6",
  "photo-1499793983690-e29da59ef1c2",
  "photo-1571896349842-33c89424de2d",
  "photo-1602343168117-bb8ffe3e2e9f",
];
const VILLA_COLONIAL = [
  "photo-1583608205776-bfd35f0d9f83",
  "photo-1564540583246-934409427776",
  "photo-1576941089067-2de3c901e126",
  "photo-1600585154526-990dced4db0d",
  "photo-1605114930435-1e9bbe4cc25c",
];
const APARTMENT = [
  "photo-1502672260266-1c1ef2d93688",
  "photo-1522708323590-d24dbb6b0267",
  "photo-1493809842364-78817add7ffb",
  "photo-1560448204-e02f11c3d0e2",
  "photo-1556909114-f6e7ad7d3136",
  "photo-1545324418-cc1a3fa10c00",
];
const STUDIO = [
  "photo-1554995207-c18c203602cb",
  "photo-1505691938895-1758d7feb511",
  "photo-1560448204-603b3fc33ddc",
  "photo-1522771739844-6a9f6d5f14af",
  "photo-1631679706909-1844bbd07221",
];
const BUNGALOW_BEACH = [
  "photo-1540541338287-41700207dee6",
  "photo-1520250497591-112f2f40a3f4",
  "photo-1499793983690-e29da59ef1c2",
  "photo-1559339352-11d035aa65de",
  "photo-1571003123894-1f0594d2b5d9",
];
const HOUSE_FAMILY = [
  "photo-1568605114967-8130f3a36994",
  "photo-1570129477492-45c003edd2be",
  "photo-1576941089067-2de3c901e126",
  "photo-1583608205776-bfd35f0d9f83",
  "photo-1605276374104-dee2a0ed3cd6",
];
const LAND_PLOT = [
  "photo-1500382017468-9049fed747ef",
  "photo-1518709268805-4e9042af2176",
  "photo-1469474968028-56623f02e42e",
  "photo-1547036967-23d11aacaee0",
  "photo-1502082553048-f009c37129b9",
];
const LAND_COASTAL = [
  "photo-1473496169904-658ba7c44d8a",
  "photo-1507525428034-b723cf961d3e",
  "photo-1559339352-11d035aa65de",
  "photo-1506929562872-bb421503ef21",
  "photo-1518709268805-4e9042af2176",
];
const LAND_AGRICULTURE = [
  "photo-1559827260-dc66d52bef19",
  "photo-1464822759023-fed622ff2c3b",
  "photo-1500382017468-9049fed747ef",
  "photo-1574943320219-553eb213f72d",
  "photo-1530267981375-f0de937f5f13",
];

const pick = (bank: string[], n = 5): string[] =>
  Array.from({ length: n }, (_, i) => U(bank[i % bank.length]));

// Mapping id → bank d'images contextuelle
const IMAGE_BANKS: Record<string, string[]> = {
  "01": VILLA_MODERN,         // Villa contemporaine Ivandry
  "02": VILLA_TROPICAL,       // Villa pieds dans l'eau Nosy Be
  "03": LAND_PLOT,            // Terrain titré vue lac Ambatobe
  "04": APARTMENT,            // Appt haussmannien Antaninarenina
  "05": BUNGALOW_BEACH,       // Bungalow lagon Andilana
  "06": LAND_AGRICULTURE,     // Terrain agricole Antsirabe
  "07": HOUSE_FAMILY,         // Maison de ville Mahajanga
  "08": APARTMENT,            // Penthouse Toamasina
  "09": STUDIO,               // Studio meublé Tsaralalàna
  "10": LAND_COASTAL,         // Terrain bord de mer Foulpointe
  "11": VILLA_COLONIAL,       // Villa coloniale Diego-Suarez
  "12": HOUSE_FAMILY,         // Maison Ankadikely
  "13": APARTMENT,            // T3 Andrainarivo
  "14": LAND_PLOT,            // Terrain Talatamaty
  "15": BUNGALOW_BEACH,       // Bungalow Sainte-Marie
  "16": VILLA_MODERN,         // Villa locative Ambatobe
  "17": LAND_AGRICULTURE,     // Rizière Betafo
  "18": STUDIO,               // Studio Ambatoloaka
  "19": VILLA_COLONIAL,       // Maison Andohalo
  "20": APARTMENT,            // T2 Mahabibo
};

const mkImages = (id: string) => pick(IMAGE_BANKS[id] ?? VILLA_MODERN);

export const LISTINGS: Listing[] = [
  {
    id: "02",
    title: "Villa amoron-dranomasina",
    city: "Nosy Be",
    neighborhood: "Madirokely",
    type: "villa",
    transaction: "vente",
    price: 3_800_000_000,
    surface: 280,
    rooms: 7,
    bedrooms: 5,
    bathrooms: 4,
    features: ["Vue mer", "Piscine", "Jardin", "Terrasse", "Climatisation", "Titre foncier"],
    premium: true,
    images: mkImages("02"),
    description: "Villa mihaja eo amoron-dranomasina marivo. Terasy vita amin'ny hazo sarobidy, dobo filomanosana midadasika mitodika miankandrefana, mahazo ny tara-masoandro somambisamby.",
    contact: { agent: "Voahangy Randria", agency: "AKANY MASÖVA Nosy Be" },
  },
  {
    id: "03",
    title: "Tany manan-taratasy ara-dalàna, amorom-parihy",
    city: "Antananarivo",
    neighborhood: "Ambatobe",
    type: "terrain",
    transaction: "vente",
    price: 480_000_000,
    surface: 1500,
    landUnit: "m2",
    rooms: 0,
    bedrooms: 0,
    bathrooms: 0,
    features: ["Titre foncier", "Clôturé", "Vue mer"],
    premium: true,
    images: mkImages("03"),
    description: "Tany marina manana velarana 1 500 m², voafefy tanteraka. Ahatazanana ny farihin'Itasy. Manana taratasy ara-dalàna.",
    contact: { agent: "Andry Rabe", agency: "AKANY MASÖVA Antananarivo" },
  },
  {
    id: "07",
    title: "Trano an-tanan-dehibe misy zaridaina",
    city: "Mahajanga",
    neighborhood: "Aranta",
    type: "maison",
    transaction: "vente",
    price: 380_000_000,
    surface: 180,
    rooms: 6,
    bedrooms: 4,
    bathrooms: 2,
    features: ["Jardin", "Terrasse", "Parking", "Climatisation", "Titre foncier"],
    premium: false,
    images: mkImages("07"),
    description: "Tranom-pianakaviana tsara tarehy, manana zaridaina 600 m² novolena manga sy volotsara. Ahitana efitrano fatoriana efatra misy fandrindrana maripana, lavarangana ary garazy ho ana fiara roa.",
    contact: { agent: "Jaona Ranaivoson", agency: "AKANY MASÖVA Mahajanga" },
  },
  {
    id: "09",
    title: "Studio voafanaka afovoan-tanàna",
    city: "Antananarivo",
    neighborhood: "Tsaralalàna",
    type: "studio",
    transaction: "location",
    price: 1_200_000,
    surface: 28,
    rooms: 1,
    bedrooms: 0,
    bathrooms: 1,
    features: ["Meublé", "Climatisation"],
    premium: false,
    images: mkImages("09"),
    description: "Studio azo ampiasaina avy hatrany, feno fanaka sy fitaovana ary misy fandrindrana maripana. Mety ho an'ny tanora miasa na vahiny mandalo.",
    contact: { agent: "Mialy Rasoanaivo", agency: "AKANY MASÖVA Antananarivo" },
  },
  {
    id: "10",
    title: "Tany amoron-dranomasina azo anorenana",
    city: "Toamasina",
    neighborhood: "Foulpointe",
    type: "terrain",
    transaction: "vente",
    price: 320_000_000,
    surface: 2200,
    landUnit: "m2",
    rooms: 0,
    bedrooms: 0,
    bathrooms: 0,
    features: ["Vue mer", "Titre foncier"],
    premium: true,
    images: mkImages("10"),
    description: "Tany tsy manam-paharoa mirefy 2 200 m², mahazo morontsiraka 35 m. Tora-pasika fotsy manjopiaka sy hazo voanio maromaro, mety tsara hanaovana trano fandraisam-bahiny avo lenta na trano fonenana lehibe.",
    contact: { agent: "Tahiry Razafindrakoto", agency: "AKANY MASÖVA Toamasina" },
  },
  {
    id: "12",
    title: "Tranom-pianakaviana Ankadikely",
    city: "Antananarivo",
    neighborhood: "Ankadikely Ilafy",
    type: "maison",
    transaction: "vente",
    price: 540_000_000,
    surface: 195,
    rooms: 6,
    bedrooms: 4,
    bathrooms: 2,
    features: ["Jardin", "Terrasse", "Parking", "Clôturé", "Titre foncier"],
    premium: false,
    images: mkImages("12"),
    description: "Trano eo amina tany mirefy 800 m². Manana efitrano fatoriana efatra, efitrano fandraisam-bahiny lehibe, lakozia amerikanina ary garazy. Anaty fari-ponenana milamina sy voaaro.",
    contact: { agent: "Hery Rakotomalala", agency: "AKANY MASÖVA Antananarivo" },
  },
  {
    id: "14",
    title: "Tany fonenana Talatamaty",
    city: "Antananarivo",
    neighborhood: "Talatamaty",
    type: "terrain",
    transaction: "vente",
    price: 95_000_000,
    surface: 600,
    landUnit: "m2",
    rooms: 0,
    bedrooms: 0,
    bathrooms: 0,
    features: ["Titre foncier", "Clôturé"],
    premium: false,
    images: mkImages("14"),
    description: "Tany mirefy 600 m², 10 minitra miala ny seranam-piaramanidin'Ivato. Amoron'arabe, mora ampidirana rano sy herinaratra.",
    contact: { agent: "Andry Rabe", agency: "AKANY MASÖVA Antananarivo" },
  },
  {
    id: "15",
    title: "Bungalow Sainte-Marie",
    city: "Sainte-Marie",
    neighborhood: "Ambodifotatra",
    type: "bungalow",
    transaction: "vente",
    price: 290_000_000,
    surface: 85,
    rooms: 3,
    bedrooms: 2,
    bathrooms: 1,
    features: ["Vue mer", "Jardin", "Terrasse", "Titre foncier"],
    premium: false,
    images: mkImages("15"),
    description: "Bungalow hazo mahafinaritra eo amina tany 1 200 m² feno voanio, 80 m monja miala ny ranomasina. Mety tsara hatao trano fialan-tsasatra na fampiasam-bola amin'ny alalan'ny fampanofana voafetra ara-potoana.",
    contact: { agent: "Voahangy Randria", agency: "AKANY MASÖVA Nosy Be" },
  },
  {
    id: "20",
    title: "Apartementa T2 ao anaty fariponenana voaaro",
    city: "Mahajanga",
    neighborhood: "Mahabibo",
    type: "appartement",
    transaction: "location",
    price: 1_600_000,
    surface: 52,
    rooms: 2,
    bedrooms: 1,
    bathrooms: 1,
    features: ["Climatisation", "Parking", "Meublé", "Terrasse"],
    premium: false,
    images: mkImages("20"),
    description: "T2 misy fanaka sy fandrindrana maripana ao amina fariponenana vaovao misy mpiambina. Akaikin'ny toeram-pivarotana sy ny tora-pasika Boulevard. Rano sy herinaratra mandeha avy hatrany.",
    contact: { agent: "Jaona Ranaivoson", agency: "AKANY MASÖVA Mahajanga" },
  },
];

export const getListingById = (id: string) =>
  LISTINGS.find((l) => l.id === id);
