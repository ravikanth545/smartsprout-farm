// Sample agronomic knowledge base for RAITHU MITRA.
// Values are illustrative estimates and pending expert review (see Data.md DS-03).
export type L = { en: string; te: string };
export type Season = "kharif" | "rabi" | "zaid";
export type Soil = "black" | "red" | "alluvial" | "sandy" | "loamy" | "laterite";
export type WaterLevel = "low" | "medium" | "high";
export type Irrigation = "rainfed" | "flood" | "furrow" | "drip" | "sprinkler";
export type WaterSource = "rain" | "borewell" | "canal" | "tank" | "river";

export interface District { id: string; name: L; state: L; lat: number; lon: number; rainfallMm: number; zone: "coastal" | "rayalaseema" | "telangana" }

export const DISTRICTS: District[] = [
  { id: "guntur", name: { en: "Guntur", te: "గుంటూరు" }, state: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్" }, lat: 16.31, lon: 80.44, rainfallMm: 880, zone: "coastal" },
  { id: "krishna", name: { en: "Krishna", te: "కృష్ణా" }, state: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్" }, lat: 16.17, lon: 81.13, rainfallMm: 1030, zone: "coastal" },
  { id: "west_godavari", name: { en: "West Godavari", te: "పశ్చిమ గోదావరి" }, state: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్" }, lat: 16.71, lon: 81.1, rainfallMm: 1100, zone: "coastal" },
  { id: "east_godavari", name: { en: "East Godavari", te: "తూర్పు గోదావరి" }, state: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్" }, lat: 17.0, lon: 81.8, rainfallMm: 1150, zone: "coastal" },
  { id: "prakasam", name: { en: "Prakasam", te: "ప్రకాశం" }, state: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్" }, lat: 15.5, lon: 80.05, rainfallMm: 820, zone: "coastal" },
  { id: "nellore", name: { en: "Nellore", te: "నెల్లూరు" }, state: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్" }, lat: 14.44, lon: 79.99, rainfallMm: 1080, zone: "coastal" },
  { id: "srikakulam", name: { en: "Srikakulam", te: "శ్రీకాకుళం" }, state: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్" }, lat: 18.3, lon: 83.9, rainfallMm: 1160, zone: "coastal" },
  { id: "visakhapatnam", name: { en: "Visakhapatnam", te: "విశాఖపట్నం" }, state: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్" }, lat: 17.69, lon: 83.22, rainfallMm: 1120, zone: "coastal" },
  { id: "kurnool", name: { en: "Kurnool", te: "కర్నూలు" }, state: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్" }, lat: 15.83, lon: 78.04, rainfallMm: 670, zone: "rayalaseema" },
  { id: "anantapur", name: { en: "Anantapur", te: "అనంతపురం" }, state: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్" }, lat: 14.68, lon: 77.6, rainfallMm: 550, zone: "rayalaseema" },
  { id: "kadapa", name: { en: "YSR Kadapa", te: "వైఎస్ఆర్ కడప" }, state: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్" }, lat: 14.47, lon: 78.82, rainfallMm: 700, zone: "rayalaseema" },
  { id: "chittoor", name: { en: "Chittoor", te: "చిత్తూరు" }, state: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్" }, lat: 13.22, lon: 79.1, rainfallMm: 930, zone: "rayalaseema" },
  { id: "warangal", name: { en: "Warangal", te: "వరంగల్" }, state: { en: "Telangana", te: "తెలంగాణ" }, lat: 17.97, lon: 79.6, rainfallMm: 980, zone: "telangana" },
  { id: "karimnagar", name: { en: "Karimnagar", te: "కరీంనగర్" }, state: { en: "Telangana", te: "తెలంగాణ" }, lat: 18.44, lon: 79.13, rainfallMm: 950, zone: "telangana" },
  { id: "nalgonda", name: { en: "Nalgonda", te: "నల్గొండ" }, state: { en: "Telangana", te: "తెలంగాణ" }, lat: 17.05, lon: 79.27, rainfallMm: 750, zone: "telangana" },
  { id: "khammam", name: { en: "Khammam", te: "ఖమ్మం" }, state: { en: "Telangana", te: "తెలంగాణ" }, lat: 17.25, lon: 80.15, rainfallMm: 1120, zone: "telangana" },
  { id: "nizamabad", name: { en: "Nizamabad", te: "నిజామాబాద్" }, state: { en: "Telangana", te: "తెలంగాణ" }, lat: 18.67, lon: 78.1, rainfallMm: 1030, zone: "telangana" },
  { id: "mahabubnagar", name: { en: "Mahabubnagar", te: "మహబూబ్‌నగర్" }, state: { en: "Telangana", te: "తెలంగాణ" }, lat: 16.74, lon: 78.0, rainfallMm: 640, zone: "telangana" },
  { id: "adilabad", name: { en: "Adilabad", te: "ఆదిలాబాద్" }, state: { en: "Telangana", te: "తెలంగాణ" }, lat: 19.67, lon: 78.53, rainfallMm: 1150, zone: "telangana" },
  { id: "medak", name: { en: "Medak", te: "మెదక్" }, state: { en: "Telangana", te: "తెలంగాణ" }, lat: 18.05, lon: 78.26, rainfallMm: 870, zone: "telangana" },
];

export const SOILS: { id: Soil; name: L }[] = [
  { id: "black", name: { en: "Black (cotton) soil", te: "నల్ల రేగడి నేల" } },
  { id: "red", name: { en: "Red soil", te: "ఎర్ర నేల" } },
  { id: "alluvial", name: { en: "Alluvial (delta) soil", te: "ఒండ్రు నేల" } },
  { id: "sandy", name: { en: "Sandy soil", te: "ఇసుక నేల" } },
  { id: "loamy", name: { en: "Loamy soil", te: "గరప నేల" } },
  { id: "laterite", name: { en: "Laterite soil", te: "లేటరైట్ నేల" } },
];
export const SEASONS: { id: Season; name: L }[] = [
  { id: "kharif", name: { en: "Kharif (Jun–Oct)", te: "ఖరీఫ్ (జూన్–అక్టో)" } },
  { id: "rabi", name: { en: "Rabi (Nov–Mar)", te: "రబీ (నవం–మార్చి)" } },
  { id: "zaid", name: { en: "Summer (Mar–Jun)", te: "వేసవి (మార్చి–జూన్)" } },
];
export const WATER_SOURCES: { id: WaterSource; name: L }[] = [
  { id: "rain", name: { en: "Rain only", te: "వర్షం మాత్రమే" } },
  { id: "borewell", name: { en: "Borewell", te: "బోరుబావి" } },
  { id: "canal", name: { en: "Canal", te: "కాలువ" } },
  { id: "tank", name: { en: "Tank / pond", te: "చెరువు" } },
  { id: "river", name: { en: "River", te: "నది" } },
];
export const WATER_LEVELS: { id: WaterLevel; name: L }[] = [
  { id: "low", name: { en: "Low", te: "తక్కువ" } },
  { id: "medium", name: { en: "Medium", te: "మధ్యస్థం" } },
  { id: "high", name: { en: "High", te: "ఎక్కువ" } },
];
export const IRRIGATIONS: { id: Irrigation; name: L }[] = [
  { id: "rainfed", name: { en: "Rainfed (none)", te: "వర్షాధారం" } },
  { id: "flood", name: { en: "Flood", te: "వరద పారుదల" } },
  { id: "furrow", name: { en: "Furrow", te: "బోదెల పారుదల" } },
  { id: "drip", name: { en: "Drip", te: "బిందు సేద్యం" } },
  { id: "sprinkler", name: { en: "Sprinkler", te: "తుంపర సేద్యం" } },
];

export interface Input { item: L; kind: "seed" | "fertilizer" | "water" | "other"; perAcre: number; unit: L; rateInr: number }
export interface Stage { fromWeek: number; name: L; work: L }
export interface Crop {
  id: string; name: L; emoji: string; seasons: Season[]; soils: Soil[]; water: WaterLevel; waterMm: number;
  weeks: number; maxHeightCm: number; yieldQtlPerAcre: number; priceInrPerQtl: number;
  zones: District["zone"][]; rootDepthCm: number; inputs: Input[]; stages: Stage[]; diseases: string[];
  why: L;
}

const kg = { en: "kg", te: "కిలో" }, bag = { en: "bag (50 kg)", te: "బస్తా (50 కి)" }, lit = { en: "litre", te: "లీటర్" }, mm = { en: "mm", te: "మి.మీ" }, job = { en: "days of labour", te: "కూలీ రోజులు" }, ton = { en: "tonne", te: "టన్ను" };

const fym = (t: number): Input => ({ item: { en: "Farmyard manure", te: "పశువుల ఎరువు" }, kind: "fertilizer", perAcre: t, unit: ton, rateInr: 1200 });
const labour = (d: number): Input => ({ item: { en: "Labour", te: "కూలీలు" }, kind: "other", perAcre: d, unit: job, rateInr: 500 });

export const CROPS: Crop[] = [
  {
    id: "paddy", name: { en: "Paddy (Rice)", te: "వరి" }, emoji: "🌾", seasons: ["kharif", "rabi"], soils: ["alluvial", "black", "loamy"], water: "high", waterMm: 1200,
    weeks: 18, maxHeightCm: 110, yieldQtlPerAcre: 24, priceInrPerQtl: 2300, zones: ["coastal", "telangana"], rootDepthCm: 30,
    why: { en: "Grows well in delta and clay soils with assured water.", te: "నీటి వసతి ఉన్న ఒండ్రు, బంక నేలల్లో బాగా పండుతుంది." },
    inputs: [
      { item: { en: "Seed (BPT 5204)", te: "విత్తనం (BPT 5204)" }, kind: "seed", perAcre: 25, unit: kg, rateInr: 45 },
      fym(4),
      { item: { en: "Urea", te: "యూరియా" }, kind: "fertilizer", perAcre: 2, unit: bag, rateInr: 270 },
      { item: { en: "DAP", te: "డీఏపీ" }, kind: "fertilizer", perAcre: 1, unit: bag, rateInr: 1350 },
      { item: { en: "Muriate of potash", te: "పొటాష్" }, kind: "fertilizer", perAcre: 0.6, unit: bag, rateInr: 900 },
      { item: { en: "Irrigation water", te: "సాగు నీరు" }, kind: "water", perAcre: 1200, unit: mm, rateInr: 2 },
      { item: { en: "Plant protection", te: "సస్యరక్షణ మందులు" }, kind: "other", perAcre: 1.5, unit: lit, rateInr: 900 },
      labour(30),
    ],
    stages: [
      { fromWeek: 1, name: { en: "Nursery", te: "నారుమడి" }, work: { en: "Prepare nursery, treat seed, sow.", te: "నారుమడి సిద్ధం చేసి, విత్తన శుద్ధి చేసి విత్తండి." } },
      { fromWeek: 4, name: { en: "Transplanting", te: "నాట్లు" }, work: { en: "Puddle field, transplant 2–3 seedlings per hill.", te: "దమ్ము చేసి, కుదురుకు 2–3 మొక్కలు నాటండి." } },
      { fromWeek: 6, name: { en: "Tillering", te: "పిలకలు" }, work: { en: "Top-dress urea, keep 2–5 cm water.", te: "యూరియా పై పాటు వేయండి, 2–5 సెం.మీ నీరు ఉంచండి." } },
      { fromWeek: 10, name: { en: "Panicle initiation", te: "అంకురం" }, work: { en: "Second urea dose, watch for blast.", te: "రెండో యూరియా మోతాదు, అగ్గి తెగులు గమనించండి." } },
      { fromWeek: 13, name: { en: "Flowering", te: "పూత" }, work: { en: "Keep field wet, avoid spraying at noon.", te: "పొలం తడిగా ఉంచండి." } },
      { fromWeek: 15, name: { en: "Grain filling", te: "గింజ నిండటం" }, work: { en: "Watch for brown planthopper at base.", te: "దోమపోటు కోసం మొదళ్ళు పరిశీలించండి." } },
      { fromWeek: 17, name: { en: "Maturity & harvest", te: "కోత" }, work: { en: "Drain field 10 days before harvest.", te: "కోతకు 10 రోజుల ముందు నీరు తీసేయండి." } },
    ],
    diseases: ["rice_blast", "bacterial_blight", "sheath_blight"],
  },
  {
    id: "cotton", name: { en: "Cotton", te: "పత్తి" }, emoji: "☁️", seasons: ["kharif"], soils: ["black", "red", "loamy"], water: "medium", waterMm: 700,
    weeks: 24, maxHeightCm: 140, yieldQtlPerAcre: 10, priceInrPerQtl: 7100, zones: ["coastal", "telangana", "rayalaseema"], rootDepthCm: 60,
    why: { en: "Suited to deep black soils; high market value.", te: "లోతైన నల్ల రేగడి నేలలకు అనుకూలం; మంచి ధర." },
    inputs: [
      { item: { en: "Bt cotton seed", te: "బీటీ పత్తి విత్తనం" }, kind: "seed", perAcre: 2, unit: { en: "packet (450 g)", te: "ప్యాకెట్ (450 గ్రా)" }, rateInr: 864 },
      fym(4),
      { item: { en: "Urea", te: "యూరియా" }, kind: "fertilizer", perAcre: 2, unit: bag, rateInr: 270 },
      { item: { en: "DAP", te: "డీఏపీ" }, kind: "fertilizer", perAcre: 1, unit: bag, rateInr: 1350 },
      { item: { en: "Muriate of potash", te: "పొటాష్" }, kind: "fertilizer", perAcre: 1, unit: bag, rateInr: 900 },
      { item: { en: "Irrigation water", te: "సాగు నీరు" }, kind: "water", perAcre: 700, unit: mm, rateInr: 2 },
      { item: { en: "Plant protection", te: "సస్యరక్షణ మందులు" }, kind: "other", perAcre: 3, unit: lit, rateInr: 1100 },
      labour(40),
    ],
    stages: [
      { fromWeek: 1, name: { en: "Sowing & emergence", te: "విత్తనం & మొలక" }, work: { en: "Dibble seed at 90×60 cm, gap-fill.", te: "90×60 సెం.మీ దూరంలో విత్తండి." } },
      { fromWeek: 4, name: { en: "Vegetative", te: "శాఖీయ దశ" }, work: { en: "Weed and first urea top-dress.", te: "కలుపు తీసి యూరియా వేయండి." } },
      { fromWeek: 8, name: { en: "Squaring", te: "మొగ్గ దశ" }, work: { en: "Monitor sucking pests, use yellow traps.", te: "రసం పీల్చే పురుగులు గమనించండి." } },
      { fromWeek: 11, name: { en: "Flowering", te: "పూత" }, work: { en: "Install pheromone traps for pink bollworm.", te: "గులాబీ రంగు పురుగుకు లింగాకర్షక బుట్టలు." } },
      { fromWeek: 15, name: { en: "Boll development", te: "కాయ దశ" }, work: { en: "Potash spray, light irrigation if dry.", te: "పొటాష్ పిచికారీ, అవసరమైతే తేలిక తడి." } },
      { fromWeek: 20, name: { en: "Boll opening & picking", te: "కాయ పగలటం & ఏరటం" }, work: { en: "Pick in dry hours, store clean.", te: "పొడి వేళల్లో పత్తి ఏరండి." } },
    ],
    diseases: ["cotton_leaf_curl", "grey_mildew", "boll_rot"],
  },
  {
    id: "maize", name: { en: "Maize", te: "మొక్కజొన్న" }, emoji: "🌽", seasons: ["kharif", "rabi"], soils: ["red", "loamy", "alluvial", "black"], water: "medium", waterMm: 550,
    weeks: 16, maxHeightCm: 220, yieldQtlPerAcre: 28, priceInrPerQtl: 2090, zones: ["coastal", "telangana", "rayalaseema"], rootDepthCm: 50,
    why: { en: "Moderate water, fast cycle, strong demand from feed industry.", te: "మధ్యస్థ నీరు, త్వరగా పండుతుంది, దాణాకు మంచి డిమాండ్." },
    inputs: [
      { item: { en: "Hybrid seed", te: "హైబ్రిడ్ విత్తనం" }, kind: "seed", perAcre: 8, unit: kg, rateInr: 350 },
      fym(3),
      { item: { en: "Urea", te: "యూరియా" }, kind: "fertilizer", perAcre: 3, unit: bag, rateInr: 270 },
      { item: { en: "DAP", te: "డీఏపీ" }, kind: "fertilizer", perAcre: 1, unit: bag, rateInr: 1350 },
      { item: { en: "Muriate of potash", te: "పొటాష్" }, kind: "fertilizer", perAcre: 0.6, unit: bag, rateInr: 900 },
      { item: { en: "Irrigation water", te: "సాగు నీరు" }, kind: "water", perAcre: 550, unit: mm, rateInr: 2 },
      { item: { en: "Plant protection", te: "సస్యరక్షణ మందులు" }, kind: "other", perAcre: 1, unit: lit, rateInr: 1200 },
      labour(22),
    ],
    stages: [
      { fromWeek: 1, name: { en: "Sowing & emergence", te: "విత్తనం & మొలక" }, work: { en: "Sow at 60×20 cm, apply basal DAP.", te: "60×20 సెం.మీ దూరంలో విత్తండి." } },
      { fromWeek: 3, name: { en: "Knee-high", te: "మోకాలి ఎత్తు" }, work: { en: "Weed, top-dress urea, check fall armyworm.", te: "కత్తెర పురుగు కోసం సుడులు చూడండి." } },
      { fromWeek: 8, name: { en: "Tasseling", te: "జల్లు దశ" }, work: { en: "Critical irrigation — do not let soil dry.", te: "కీలక తడి — నేల ఆరనీయకండి." } },
      { fromWeek: 10, name: { en: "Silking & grain fill", te: "పీచు & గింజ" }, work: { en: "Last urea dose, irrigate every 8–10 days.", te: "చివరి యూరియా, 8–10 రోజులకు తడి." } },
      { fromWeek: 15, name: { en: "Maturity & harvest", te: "కోత" }, work: { en: "Harvest when husk dries, dry cobs.", te: "పొట్టు ఎండినప్పుడు కోయండి." } },
    ],
    diseases: ["maize_turcicum", "maize_downy_mildew"],
  },
  {
    id: "groundnut", name: { en: "Groundnut", te: "వేరుశనగ" }, emoji: "🥜", seasons: ["kharif", "rabi", "zaid"], soils: ["red", "sandy", "loamy"], water: "low", waterMm: 450,
    weeks: 16, maxHeightCm: 45, yieldQtlPerAcre: 9, priceInrPerQtl: 6780, zones: ["rayalaseema", "coastal", "telangana"], rootDepthCm: 35,
    why: { en: "Tolerates low water and light red/sandy soils.", te: "తక్కువ నీటితో ఎర్ర, ఇసుక నేలల్లో పండుతుంది." },
    inputs: [
      { item: { en: "Kernel seed (K-6)", te: "విత్తన గింజ (K-6)" }, kind: "seed", perAcre: 60, unit: kg, rateInr: 110 },
      fym(2),
      { item: { en: "SSP", te: "సింగిల్ సూపర్ ఫాస్ఫేట్" }, kind: "fertilizer", perAcre: 2, unit: bag, rateInr: 480 },
      { item: { en: "Gypsum", te: "జిప్సం" }, kind: "fertilizer", perAcre: 4, unit: bag, rateInr: 200 },
      { item: { en: "Urea", te: "యూరియా" }, kind: "fertilizer", perAcre: 0.4, unit: bag, rateInr: 270 },
      { item: { en: "Irrigation water", te: "సాగు నీరు" }, kind: "water", perAcre: 450, unit: mm, rateInr: 2 },
      { item: { en: "Plant protection", te: "సస్యరక్షణ మందులు" }, kind: "other", perAcre: 1, unit: lit, rateInr: 900 },
      labour(25),
    ],
    stages: [
      { fromWeek: 1, name: { en: "Sowing & emergence", te: "విత్తనం & మొలక" }, work: { en: "Treat seed with Trichoderma, sow 30×10 cm.", te: "ట్రైకోడెర్మాతో విత్తన శుద్ధి." } },
      { fromWeek: 3, name: { en: "Vegetative", te: "శాఖీయ దశ" }, work: { en: "Two weedings by week 6.", te: "6వ వారం లోపు రెండు సార్లు కలుపు." } },
      { fromWeek: 5, name: { en: "Flowering & pegging", te: "పూత & ఊడలు" }, work: { en: "Apply gypsum, earth-up, do not disturb pegs.", te: "జిప్సం వేసి, మట్టి ఎగదోయండి." } },
      { fromWeek: 9, name: { en: "Pod development", te: "కాయ దశ" }, work: { en: "Critical irrigation, watch tikka spots.", te: "కీలక తడి, టిక్కా మచ్చలు గమనించండి." } },
      { fromWeek: 15, name: { en: "Maturity & harvest", te: "కోత" }, work: { en: "Harvest when inner shell darkens.", te: "కాయ లోపల నల్లబడినప్పుడు పీకండి." } },
    ],
    diseases: ["groundnut_tikka", "groundnut_stem_rot"],
  },
  {
    id: "redgram", name: { en: "Red gram (Pigeon pea)", te: "కంది" }, emoji: "🫘", seasons: ["kharif"], soils: ["red", "black", "loamy", "laterite"], water: "low", waterMm: 400,
    weeks: 24, maxHeightCm: 180, yieldQtlPerAcre: 6, priceInrPerQtl: 7550, zones: ["telangana", "rayalaseema", "coastal"], rootDepthCm: 90,
    why: { en: "Deep-rooted, drought hardy, improves soil nitrogen.", te: "లోతైన వేర్లు, కరువును తట్టుకుంటుంది, నేలకు నత్రజని." },
    inputs: [
      { item: { en: "Seed (LRG 52)", te: "విత్తనం (LRG 52)" }, kind: "seed", perAcre: 5, unit: kg, rateInr: 140 },
      fym(2),
      { item: { en: "DAP", te: "డీఏపీ" }, kind: "fertilizer", perAcre: 1, unit: bag, rateInr: 1350 },
      { item: { en: "Rhizobium culture", te: "రైజోబియం కల్చర్" }, kind: "fertilizer", perAcre: 1, unit: { en: "packet", te: "ప్యాకెట్" }, rateInr: 60 },
      { item: { en: "Irrigation water", te: "సాగు నీరు" }, kind: "water", perAcre: 400, unit: mm, rateInr: 2 },
      { item: { en: "Plant protection", te: "సస్యరక్షణ మందులు" }, kind: "other", perAcre: 1.5, unit: lit, rateInr: 1000 },
      labour(18),
    ],
    stages: [
      { fromWeek: 1, name: { en: "Sowing & emergence", te: "విత్తనం & మొలక" }, work: { en: "Sow with rhizobium-treated seed.", te: "రైజోబియం శుద్ధి చేసిన విత్తనం." } },
      { fromWeek: 4, name: { en: "Vegetative", te: "శాఖీయ దశ" }, work: { en: "Weed, nip terminal buds at 45 days.", te: "45 రోజులకు తలలు తుంచండి." } },
      { fromWeek: 12, name: { en: "Flowering", te: "పూత" }, work: { en: "Watch Maruca pod borer webs.", te: "మారుకా గూడు పురుగు గమనించండి." } },
      { fromWeek: 16, name: { en: "Pod filling", te: "కాయ నిండటం" }, work: { en: "Protective irrigation if dry spell.", te: "ఎండ కాలంలో రక్షణ తడి." } },
      { fromWeek: 22, name: { en: "Maturity & harvest", te: "కోత" }, work: { en: "Harvest when 80% pods turn brown.", te: "80% కాయలు గోధుమ రంగులో కోయండి." } },
    ],
    diseases: ["redgram_wilt", "redgram_sterility"],
  },
  {
    id: "chilli", name: { en: "Chilli", te: "మిరప" }, emoji: "🌶️", seasons: ["kharif", "rabi"], soils: ["black", "red", "loamy", "alluvial"], water: "medium", waterMm: 650,
    weeks: 26, maxHeightCm: 90, yieldQtlPerAcre: 20, priceInrPerQtl: 14000, zones: ["coastal", "telangana"], rootDepthCm: 40,
    why: { en: "High-value crop; needs higher budget and careful pest control.", te: "అధిక విలువ పంట; ఎక్కువ పెట్టుబడి, జాగ్రత్తగా సస్యరక్షణ." },
    inputs: [
      { item: { en: "Hybrid seed", te: "హైబ్రిడ్ విత్తనం" }, kind: "seed", perAcre: 0.1, unit: kg, rateInr: 60000 },
      fym(6),
      { item: { en: "Urea", te: "యూరియా" }, kind: "fertilizer", perAcre: 3, unit: bag, rateInr: 270 },
      { item: { en: "DAP", te: "డీఏపీ" }, kind: "fertilizer", perAcre: 2, unit: bag, rateInr: 1350 },
      { item: { en: "Muriate of potash", te: "పొటాష్" }, kind: "fertilizer", perAcre: 1.5, unit: bag, rateInr: 900 },
      { item: { en: "Irrigation water", te: "సాగు నీరు" }, kind: "water", perAcre: 650, unit: mm, rateInr: 2 },
      { item: { en: "Plant protection", te: "సస్యరక్షణ మందులు" }, kind: "other", perAcre: 6, unit: lit, rateInr: 1500 },
      labour(70),
    ],
    stages: [
      { fromWeek: 1, name: { en: "Nursery", te: "నారుమడి" }, work: { en: "Raised beds, cover with net.", te: "ఎత్తు మడులు, నెట్‌తో కప్పండి." } },
      { fromWeek: 6, name: { en: "Transplanting", te: "నాట్లు" }, work: { en: "Transplant 6-week seedlings at 60×45 cm.", te: "6 వారాల మొక్కలను నాటండి." } },
      { fromWeek: 9, name: { en: "Vegetative", te: "శాఖీయ దశ" }, work: { en: "Watch thrips and mites; yellow/blue traps.", te: "తామర పురుగు, నల్లి గమనించండి." } },
      { fromWeek: 13, name: { en: "Flowering", te: "పూత" }, work: { en: "Avoid water stress; boron spray.", te: "నీటి ఎద్దడి లేకుండా చూడండి." } },
      { fromWeek: 17, name: { en: "Fruiting & picking", te: "కాయ & కోత" }, work: { en: "Pick red ripe fruit every 10–15 days.", te: "ప్రతి 10–15 రోజులకు పండు కాయలు కోయండి." } },
    ],
    diseases: ["chilli_anthracnose", "chilli_leaf_curl"],
  },
  {
    id: "bengalgram", name: { en: "Bengal gram (Chickpea)", te: "శనగ" }, emoji: "🟤", seasons: ["rabi"], soils: ["black", "loamy"], water: "low", waterMm: 300,
    weeks: 15, maxHeightCm: 50, yieldQtlPerAcre: 8, priceInrPerQtl: 5650, zones: ["rayalaseema", "telangana", "coastal"], rootDepthCm: 60,
    why: { en: "Grows on stored soil moisture in black soils during rabi.", te: "రబీలో నల్ల నేలలోని తేమతో పండుతుంది." },
    inputs: [
      { item: { en: "Seed (JG 11)", te: "విత్తనం (JG 11)" }, kind: "seed", perAcre: 30, unit: kg, rateInr: 95 },
      { item: { en: "DAP", te: "డీఏపీ" }, kind: "fertilizer", perAcre: 1, unit: bag, rateInr: 1350 },
      { item: { en: "Rhizobium culture", te: "రైజోబియం కల్చర్" }, kind: "fertilizer", perAcre: 1, unit: { en: "packet", te: "ప్యాకెట్" }, rateInr: 60 },
      { item: { en: "Irrigation water", te: "సాగు నీరు" }, kind: "water", perAcre: 300, unit: mm, rateInr: 2 },
      { item: { en: "Plant protection", te: "సస్యరక్షణ మందులు" }, kind: "other", perAcre: 1, unit: lit, rateInr: 900 },
      labour(15),
    ],
    stages: [
      { fromWeek: 1, name: { en: "Sowing & emergence", te: "విత్తనం & మొలక" }, work: { en: "Sow in moist soil at 30×10 cm.", te: "తేమ నేలలో విత్తండి." } },
      { fromWeek: 4, name: { en: "Branching", te: "కొమ్మల దశ" }, work: { en: "Nip tips at 30 days, weed.", te: "30 రోజులకు చిగుళ్ళు తుంచండి." } },
      { fromWeek: 7, name: { en: "Flowering", te: "పూత" }, work: { en: "Bird perches, watch Helicoverpa.", te: "పక్షి స్థావరాలు ఏర్పాటు చేయండి." } },
      { fromWeek: 10, name: { en: "Pod filling", te: "కాయ నిండటం" }, work: { en: "One light irrigation if available.", te: "వీలైతే ఒక తేలిక తడి." } },
      { fromWeek: 14, name: { en: "Maturity & harvest", te: "కోత" }, work: { en: "Harvest when leaves turn reddish brown.", te: "ఆకులు ఎరుపు గోధుమగా మారినప్పుడు." } },
    ],
    diseases: ["chickpea_wilt"],
  },
  {
    id: "jowar", name: { en: "Jowar (Sorghum)", te: "జొన్న" }, emoji: "🌿", seasons: ["kharif", "rabi"], soils: ["black", "red", "loamy", "sandy"], water: "low", waterMm: 400,
    weeks: 16, maxHeightCm: 250, yieldQtlPerAcre: 12, priceInrPerQtl: 3370, zones: ["rayalaseema", "telangana"], rootDepthCm: 80,
    why: { en: "Very drought tolerant; gives grain and fodder at low cost.", te: "కరువును బాగా తట్టుకుంటుంది; తక్కువ ఖర్చుతో గింజ, పశుగ్రాసం." },
    inputs: [
      { item: { en: "Seed", te: "విత్తనం" }, kind: "seed", perAcre: 4, unit: kg, rateInr: 120 },
      fym(2),
      { item: { en: "Urea", te: "యూరియా" }, kind: "fertilizer", perAcre: 1.5, unit: bag, rateInr: 270 },
      { item: { en: "DAP", te: "డీఏపీ" }, kind: "fertilizer", perAcre: 0.8, unit: bag, rateInr: 1350 },
      { item: { en: "Irrigation water", te: "సాగు నీరు" }, kind: "water", perAcre: 400, unit: mm, rateInr: 2 },
      { item: { en: "Plant protection", te: "సస్యరక్షణ మందులు" }, kind: "other", perAcre: 0.5, unit: lit, rateInr: 900 },
      labour(15),
    ],
    stages: [
      { fromWeek: 1, name: { en: "Sowing & emergence", te: "విత్తనం & మొలక" }, work: { en: "Sow 45×15 cm; check shoot fly.", te: "మొవ్వ ఈగ గమనించండి." } },
      { fromWeek: 4, name: { en: "Vegetative", te: "శాఖీయ దశ" }, work: { en: "Thin, weed, top-dress urea.", te: "పలచన చేసి యూరియా వేయండి." } },
      { fromWeek: 9, name: { en: "Flowering", te: "పూత" }, work: { en: "Irrigate if dry, watch head bugs.", te: "కంకి నల్లి గమనించండి." } },
      { fromWeek: 12, name: { en: "Grain filling", te: "గింజ నిండటం" }, work: { en: "Protect from birds.", te: "పక్షుల నుండి కాపాడండి." } },
      { fromWeek: 15, name: { en: "Maturity & harvest", te: "కోత" }, work: { en: "Harvest at hard dough stage.", te: "గింజ గట్టిపడినప్పుడు కోయండి." } },
    ],
    diseases: ["sorghum_grain_mold"],
  },
];

export interface Disease {
  id: string; cropId: string; name: L; symptoms: L; prevention: L; treatment: L; look: "spots" | "curl" | "wilt" | "yellow" | "rot";
  // Weather and stage window in which risk rises
  humidityMin: number; tempMin: number; tempMax: number; rainSensitive: boolean; fromWeek: number; toWeek: number;
}
const reviewed = "";
void reviewed;
export const DISEASES: Disease[] = [
  { id: "rice_blast", cropId: "paddy", name: { en: "Blast", te: "అగ్గి తెగులు" }, look: "spots", humidityMin: 85, tempMin: 20, tempMax: 30, rainSensitive: true, fromWeek: 5, toWeek: 16,
    symptoms: { en: "Spindle-shaped grey spots with brown edges on leaves; neck turns black.", te: "ఆకులపై నూలు కండె ఆకారపు బూడిద మచ్చలు; మెడ నల్లబడుతుంది." },
    prevention: { en: "Use resistant variety, avoid excess nitrogen, treat seed with carbendazim.", te: "నిరోధక రకాలు, అధిక నత్రజని వద్దు, విత్తన శుద్ధి." },
    treatment: { en: "Tricyclazole 75 WP @ 0.6 g/litre water.", te: "ట్రైసైక్లజోల్ 75 WP లీటరు నీటికి 0.6 గ్రా." } },
  { id: "bacterial_blight", cropId: "paddy", name: { en: "Bacterial leaf blight", te: "ఎండు తెగులు" }, look: "yellow", humidityMin: 80, tempMin: 25, tempMax: 34, rainSensitive: true, fromWeek: 6, toWeek: 15,
    symptoms: { en: "Yellow wavy streaks from leaf tips that dry up.", te: "ఆకు చివర్ల నుండి పసుపు అలల చారలు ఎండిపోతాయి." },
    prevention: { en: "Balanced nitrogen, drain field, avoid clipping seedling tips.", te: "సమతుల్య నత్రజని, నీరు తీసివేయండి." },
    treatment: { en: "Stop urea; spray copper oxychloride 3 g/litre + streptocycline 0.2 g/litre.", te: "యూరియా ఆపి, కాపర్ ఆక్సీక్లోరైడ్ 3 గ్రా + స్ట్రెప్టోసైక్లిన్ 0.2 గ్రా/లీ." } },
  { id: "sheath_blight", cropId: "paddy", name: { en: "Sheath blight", te: "పొట్టకుళ్ళు" }, look: "rot", humidityMin: 85, tempMin: 26, tempMax: 33, rainSensitive: false, fromWeek: 8, toWeek: 16,
    symptoms: { en: "Oval greenish-grey lesions on sheath near water line.", te: "నీటి మట్టం వద్ద కాండం పొరపై బూడిద మచ్చలు." },
    prevention: { en: "Wider spacing, remove weeds on bunds.", te: "ఎక్కువ దూరం నాటండి, గట్లపై కలుపు తీయండి." },
    treatment: { en: "Hexaconazole 2 ml/litre or validamycin 2 ml/litre.", te: "హెక్సాకొనజోల్ 2 మి.లీ/లీ." } },
  { id: "cotton_leaf_curl", cropId: "cotton", name: { en: "Leaf curl virus", te: "ఆకు ముడత వైరస్" }, look: "curl", humidityMin: 50, tempMin: 28, tempMax: 40, rainSensitive: false, fromWeek: 3, toWeek: 14,
    symptoms: { en: "Upward curling and thick veins; spread by whitefly.", te: "ఆకులు పైకి ముడుచుకుంటాయి; తెల్లదోమ ద్వారా వ్యాపిస్తుంది." },
    prevention: { en: "Remove weed hosts, yellow sticky traps, avoid late sowing.", te: "కలుపు మొక్కలు తీసేయండి, పసుపు జిగురు అట్టలు." },
    treatment: { en: "No cure; control whitefly with neem oil 5 ml/litre; uproot infected plants.", te: "నివారణ లేదు; వేప నూనె 5 మి.లీ/లీ తో తెల్లదోమ నియంత్రణ." } },
  { id: "grey_mildew", cropId: "cotton", name: { en: "Grey mildew", te: "బూజు తెగులు" }, look: "spots", humidityMin: 80, tempMin: 20, tempMax: 30, rainSensitive: true, fromWeek: 10, toWeek: 20,
    symptoms: { en: "Angular pale spots with white powdery growth underneath.", te: "ఆకు అడుగున తెల్లని బూజుతో కోణాకార మచ్చలు." },
    prevention: { en: "Proper spacing, avoid excess nitrogen.", te: "సరైన దూరం, అధిక నత్రజని వద్దు." },
    treatment: { en: "Wettable sulphur 3 g/litre or carbendazim 1 g/litre.", te: "నీటిలో కరిగే గంధకం 3 గ్రా/లీ." } },
  { id: "boll_rot", cropId: "cotton", name: { en: "Boll rot", te: "కాయ కుళ్ళు" }, look: "rot", humidityMin: 85, tempMin: 22, tempMax: 32, rainSensitive: true, fromWeek: 15, toWeek: 22,
    symptoms: { en: "Bolls turn dark and rot during continuous rain.", te: "వర్షాల సమయంలో కాయలు నల్లబడి కుళ్ళుతాయి." },
    prevention: { en: "Improve drainage, control bollworms.", te: "నీటి పారుదల మెరుగుపరచండి." },
    treatment: { en: "Copper oxychloride 3 g/litre.", te: "కాపర్ ఆక్సీక్లోరైడ్ 3 గ్రా/లీ." } },
  { id: "maize_turcicum", cropId: "maize", name: { en: "Turcicum leaf blight", te: "ఆకు ఎండు తెగులు" }, look: "spots", humidityMin: 80, tempMin: 18, tempMax: 27, rainSensitive: true, fromWeek: 4, toWeek: 12,
    symptoms: { en: "Long cigar-shaped grey-green lesions on leaves.", te: "ఆకులపై పొడవైన సిగార్ ఆకారపు మచ్చలు." },
    prevention: { en: "Resistant hybrids, crop rotation.", te: "నిరోధక హైబ్రిడ్లు, పంట మార్పిడి." },
    treatment: { en: "Mancozeb 2.5 g/litre at first symptoms.", te: "మాంకోజెబ్ 2.5 గ్రా/లీ." } },
  { id: "maize_downy_mildew", cropId: "maize", name: { en: "Downy mildew", te: "బూజు తెగులు" }, look: "yellow", humidityMin: 85, tempMin: 20, tempMax: 30, rainSensitive: true, fromWeek: 1, toWeek: 6,
    symptoms: { en: "Pale yellow stripes with white downy growth; stunting.", te: "పసుపు చారలు, తెల్లని బూజు; మొక్క ఎదగదు." },
    prevention: { en: "Seed treatment with metalaxyl, remove infected plants.", te: "మెటలాక్సిల్ విత్తన శుద్ధి." },
    treatment: { en: "Metalaxyl-M + mancozeb 2.5 g/litre.", te: "మెటలాక్సిల్ + మాంకోజెబ్ 2.5 గ్రా/లీ." } },
  { id: "groundnut_tikka", cropId: "groundnut", name: { en: "Tikka leaf spot", te: "టిక్కా ఆకు మచ్చ" }, look: "spots", humidityMin: 80, tempMin: 22, tempMax: 30, rainSensitive: true, fromWeek: 5, toWeek: 14,
    symptoms: { en: "Round dark brown spots with yellow halo on leaves.", te: "పసుపు అంచుతో గుండ్రని గోధుమ మచ్చలు." },
    prevention: { en: "Crop rotation, remove volunteer plants.", te: "పంట మార్పిడి." },
    treatment: { en: "Chlorothalonil 2 g/litre or hexaconazole 2 ml/litre.", te: "క్లోరోథలోనిల్ 2 గ్రా/లీ." } },
  { id: "groundnut_stem_rot", cropId: "groundnut", name: { en: "Stem rot", te: "కాండం కుళ్ళు" }, look: "wilt", humidityMin: 75, tempMin: 28, tempMax: 36, rainSensitive: false, fromWeek: 6, toWeek: 14,
    symptoms: { en: "White fungal threads at stem base; plant wilts.", te: "కాండం మొదట తెల్లని దారాలు; మొక్క వాడిపోతుంది." },
    prevention: { en: "Deep summer ploughing, Trichoderma in soil.", te: "వేసవి లోతు దుక్కి, ట్రైకోడెర్మా." },
    treatment: { en: "Soil drench with tebuconazole 1 ml/litre near base.", te: "టెబుకొనజోల్ 1 మి.లీ/లీ మొదళ్ళకు." } },
  { id: "redgram_wilt", cropId: "redgram", name: { en: "Fusarium wilt", te: "ఎండు తెగులు" }, look: "wilt", humidityMin: 60, tempMin: 25, tempMax: 35, rainSensitive: false, fromWeek: 6, toWeek: 20,
    symptoms: { en: "Plants dry up in patches; brown streaks inside stem.", te: "మొక్కలు గుంపులుగా ఎండిపోతాయి." },
    prevention: { en: "Resistant varieties, 3-year rotation, Trichoderma seed treatment.", te: "నిరోధక రకాలు, పంట మార్పిడి." },
    treatment: { en: "No chemical cure; uproot and destroy affected plants.", te: "రసాయన నివారణ లేదు; తెగులు మొక్కలు తీసేయండి." } },
  { id: "redgram_sterility", cropId: "redgram", name: { en: "Sterility mosaic", te: "వెర్రి తెగులు" }, look: "yellow", humidityMin: 60, tempMin: 20, tempMax: 32, rainSensitive: false, fromWeek: 4, toWeek: 16,
    symptoms: { en: "Light green mosaic leaves, bushy plants, no flowers.", te: "లేత ఆకుపచ్చ మొజాయిక్, పూత రాదు." },
    prevention: { en: "Remove infected plants early, control mites.", te: "నల్లిని నియంత్రించండి." },
    treatment: { en: "Wettable sulphur 3 g/litre or dicofol for mites.", te: "గంధకం 3 గ్రా/లీ." } },
  { id: "chilli_anthracnose", cropId: "chilli", name: { en: "Anthracnose (die-back)", te: "కాయ కుళ్ళు" }, look: "rot", humidityMin: 80, tempMin: 24, tempMax: 32, rainSensitive: true, fromWeek: 14, toWeek: 26,
    symptoms: { en: "Sunken dark spots on ripe fruit; twigs dry from tip.", te: "పండు కాయలపై గుంత మచ్చలు; కొమ్మలు చివర నుండి ఎండుతాయి." },
    prevention: { en: "Healthy seed, remove infected fruit.", te: "ఆరోగ్యకర విత్తనం." },
    treatment: { en: "Propiconazole 1 ml/litre or difenoconazole 0.5 ml/litre.", te: "ప్రోపికొనజోల్ 1 మి.లీ/లీ." } },
  { id: "chilli_leaf_curl", cropId: "chilli", name: { en: "Leaf curl (thrips/virus)", te: "ఆకు ముడత" }, look: "curl", humidityMin: 40, tempMin: 26, tempMax: 38, rainSensitive: false, fromWeek: 7, toWeek: 20,
    symptoms: { en: "Leaves curl upward or downward, plants stunted.", te: "ఆకులు ముడుచుకుంటాయి, మొక్క గిడసబారుతుంది." },
    prevention: { en: "Border crop of maize, blue sticky traps.", te: "చుట్టూ మొక్కజొన్న, నీలి జిగురు అట్టలు." },
    treatment: { en: "Fipronil 2 ml/litre for thrips; neem oil 5 ml/litre.", te: "ఫిప్రోనిల్ 2 మి.లీ/లీ." } },
  { id: "chickpea_wilt", cropId: "bengalgram", name: { en: "Fusarium wilt", te: "ఎండు తెగులు" }, look: "wilt", humidityMin: 40, tempMin: 22, tempMax: 32, rainSensitive: false, fromWeek: 3, toWeek: 12,
    symptoms: { en: "Drooping, yellowing and drying of plants.", te: "మొక్కలు వాలి, పసుపుగా మారి ఎండిపోతాయి." },
    prevention: { en: "Resistant variety (JG 11), seed treatment with Trichoderma.", te: "నిరోధక రకం, ట్రైకోడెర్మా." },
    treatment: { en: "No chemical cure; rotate crops.", te: "రసాయన నివారణ లేదు; పంట మార్పిడి." } },
  { id: "sorghum_grain_mold", cropId: "jowar", name: { en: "Grain mold", te: "గింజ బూజు" }, look: "spots", humidityMin: 85, tempMin: 25, tempMax: 35, rainSensitive: true, fromWeek: 10, toWeek: 16,
    symptoms: { en: "Pink, black or white mold on grains after rain at flowering.", te: "పూత దశలో వర్షం తర్వాత గింజలపై బూజు." },
    prevention: { en: "Adjust sowing to avoid rain at maturity.", te: "కోత సమయంలో వర్షం రాకుండా విత్తే సమయం." },
    treatment: { en: "Mancozeb 2 g/litre at flowering.", te: "మాంకోజెబ్ 2 గ్రా/లీ." } },
];

export const cropById = (id: string | null | undefined) => CROPS.find((c) => c.id === id);
export const districtById = (id: string | null | undefined) => DISTRICTS.find((d) => d.id === id);
