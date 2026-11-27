// ============================================================
//  НАСТРОЙКИ МАГАЗИНА И ТОВАРЫ
//  Тексты страниц — в файле i18n.js
// ============================================================

const SHOP = {
  name: "MONACO KG ESSENTIALS",
  shortName: "MONACO KG",
  currency: "$",            // знак валюты перед ценой: $120

  // ID формы Formspree (см. README.md). Пример: "xyzabcd"
  formspreeId: "",

  email: "[hello@domain]",  // почта для покупателей (страница «Контакты»)
  whatsapp: "",             // номер в международном формате, например "+33612345678"
  instagram: "",            // ник без @, например "monacokg"
  tiktok: "",               // ник без @

  heroImage: "images/hero-cliff.jpg", // фото первого экрана
  aboutImage: "",           // большое фото первого экрана страницы «О бренде»
  aboutImages: [],          // 2 фото между блоками «О бренде»: после Our vision и после A universal language
  closingImage: "images/hero.jpg", // большое фото внизу главной, перед подвалом
  shopImage: "images/hero.jpg",    // фото верхнего экрана каталога (400px), одно для All / Men / Women
  howImage: "images/cat-men.jpg",  // фото первого экрана страницы «Как работает предзаказ»
  genderImages: {           // две большие картинки «Мужское / Женское» на главной
    men: "images/cat-men.jpg", women: "images/cat-women.jpg",
  },
};

// ============================================================
//  ТОВАРЫ
//  gender: men | women | unisex (unisex показывается и в «Мужском», и в «Женском»)
//  category: tops | hoodies | pants | swim | accessories
//  price: число, например 120 (будет $120), или null (будет $000)
//  images: первое фото — в каталоге, второе — при наведении; все — в карточке товара
//  model: фото на модели — идут в карточку товара после фото вещи и в блок New collection на главной
//  isNew: true — товар в блоке New collection на главной (по порядку) и первым в каталоге
//  status: "preorder" или "soon"
//  Фото лежат в images/products/
// ============================================================

const COLORS = {
  black:    { hex: "#111111", en: "Black" },
  grey:     { hex: "#BDBDBD", en: "Grey" },
  heather:  { hex: "#A7A7A7", en: "Heather grey" },
  white:    { hex: "#FFFFFF", en: "White" },
  olive:    { hex: "#6B6A3E", en: "Olive" },
  navy:     { hex: "#1F2A44", en: "Navy" },
  red:      { hex: "#C21F1F", en: "Red" },
  blue:     { hex: "#7FA3C7", en: "Light blue" },
  denim:    { hex: "#3E5F8C", en: "Blue denim" },
  indigo:   { hex: "#1B2A4A", en: "Indigo" },
  greyblue: { hex: "#9FB0BF", en: "Grey blue" },
  royal:    { hex: "#1F4FA8", en: "Royal blue" },
  teal:     { hex: "#1E9A9A", en: "Teal" },
  yellow:   { hex: "#F2D21B", en: "Yellow" },
  mustard:  { hex: "#E3B23C", en: "Yellow" },
  lime:     { hex: "#E3EBBA", en: "Pale lime" },
  sage:     { hex: "linear-gradient(#8FA88F 50%, #5A4636 50%)", en: "Green stripe" },
  pink:     { hex: "#F4B6C8", en: "Pink" },
  brown:    { hex: "#6B5A3A", en: "Brown" },
  khaki:    { hex: "#CDBFA6", en: "Khaki" },
  rose:     { hex: "#D0213A", en: "Rose red" },
  leopard:  { hex: "radial-gradient(circle at 30% 30%, #555 20%, #1a1a1a 22%)", en: "Leopard" },
  ombre:    { hex: "linear-gradient(#8a8a8a, #111)", en: "Ombré black" },
  multi:    { hex: "linear-gradient(90deg, #d33 0 25%, #f2c230 0 50%, #3a9a5a 0 75%, #5b8fd6 0)", en: "Multicolour" },
};

// фото: pFB("slug") = перед + зад; pONE("slug") = одно фото; pM("slug") = фото на модели
const pFB = (s) => [`images/products/${s}.jpg`];   // исходное фото целиком (перед и зад на одной картинке)
const pONE = (s) => `images/products/${s}.jpg`;
const pM = (s) => `images/products/m-${s}.jpg`;
const TOP = ["XS", "S", "M", "L", "XL"], WTOP = ["XS", "S", "M", "L"];

const PRODUCTS = [
  // ---- New collection (порядок = порядок на главной) ----
  { id: "striped-tee", gender: "unisex", category: "tops", isNew: true, name: { en: "Striped boxy tee" }, colors: ["sage"], sizes: TOP,
    images: pFB("striped-tee"), model: [pM("striped-tee")],
    short: { en: "Heavy 330 g cotton in wide sage and brown stripes. Striped rib collar, raw edges and a kraft woven label." } },
  { id: "drawn-trucker", gender: "unisex", category: "hoodies", isNew: true, name: { en: "Drawn trucker jacket" }, colors: ["black"], sizes: TOP,
    images: [pONE("drawn-trucker-front"), pONE("drawn-trucker-back")],
    short: { en: "Black denim with hand-drawn blue lines along every seam and a savannah photo print on the back." } },
  { id: "cropped-tee", gender: "women", category: "tops", isNew: true, name: { en: "Cropped active tee" }, colors: ["lime"], sizes: WTOP,
    images: [pONE("cropped-tee")], model: [pM("active-1"), pM("active-3"), pM("active-run")],
    short: { en: "Fitted cropped tee with curved seams and a 3D silicone MKG monogram." } },
  { id: "drawn-flare-jeans", gender: "unisex", category: "pants", isNew: true, name: { en: "Drawn flare jeans" }, colors: ["indigo"], sizes: TOP,
    images: pFB("drawn-flare-jeans"), model: [pM("flare-jeans")],
    short: { en: "Dark indigo flares with bright blue hand-drawn lines down the seams." } },
  { id: "half-zip-top", gender: "women", category: "tops", isNew: true, name: { en: "Half-zip running top" }, colors: ["grey"], sizes: WTOP,
    images: pFB("half-zip-top"), model: [pM("half-zip")],
    short: { en: "Fitted half-zip top with thumb-length cuffs, a logo zip puller and a 3D MKG monogram." } },
  { id: "crochet-beanie", gender: "unisex", category: "accessories", isNew: true, name: { en: "Crochet beanie" }, colors: ["multi"], sizes: ["One size"],
    images: [...pFB("crochet-beanie"), pONE("crochet-beanie-detail")], model: [pM("beanie")],
    short: { en: "Chunky hand-crocheted beanie in mixed yarns, with MONACO KG embroidered on the cuff." } },

  // ---- Tops ----
  { id: "layered-tee-blue", gender: "unisex", category: "tops", name: { en: "Layered tee — royal blue" }, colors: ["royal"], sizes: TOP,
    images: pFB("layered-tee-blue"), short: { en: "Black tee with long royal-blue sleeves underneath. Hand-painted Pray on the chest, Never Stop Grinding on the back." } },
  { id: "layered-tee-white", gender: "unisex", category: "tops", name: { en: "Layered tee — white" }, colors: ["white"], sizes: TOP,
    images: pFB("layered-tee-white"), short: { en: "Black tee with long white sleeves underneath. Hand-painted Pray on the chest, Never Stop Grinding on the back." } },
  { id: "layered-tee-yellow", gender: "unisex", category: "tops", name: { en: "Layered tee — yellow" }, colors: ["yellow"], sizes: TOP,
    images: pFB("layered-tee-yellow"), short: { en: "Black tee with long yellow sleeves underneath. Hand-painted Pray on the chest, Never Stop Grinding on the back." } },
  { id: "layered-tee-teal", gender: "unisex", category: "tops", name: { en: "Layered tee — teal" }, colors: ["teal"], sizes: TOP,
    images: pFB("layered-tee-teal"), short: { en: "Black tee with long teal sleeves underneath. Hand-painted Pray on the chest, Never Stop Grinding on the back." } },
  { id: "humble-tee", gender: "unisex", category: "tops", name: { en: "Humble and Dangerous tee" }, colors: ["pink"], sizes: TOP,
    images: pFB("humble-tee"), short: { en: "Oversized pink tee with a red graffiti print and a spray-painted logo patch on the back." } },
  { id: "ombre-tank", gender: "unisex", category: "tops", name: { en: "Ombré sleeveless tee" }, colors: ["ombre"], sizes: TOP,
    images: pFB("ombre-tank"), short: { en: "Boxy sleeveless tee fading from grey to black, with side slits and a small yellow text print." } },
  { id: "polo-white", gender: "unisex", category: "tops", name: { en: "Boxy polo" }, colors: ["white"], sizes: TOP,
    images: pFB("polo-white"), short: { en: "Oversized white polo with a contrast collar and cuffs, chest pocket and brand buttons." } },
  { id: "monogram-polo", gender: "unisex", category: "tops", name: { en: "MKG monogram polo" }, colors: ["white"], sizes: TOP,
    images: pFB("monogram-polo"), short: { en: "Boxy polo with a multicolour script logo on the chest and a big MKG monogram embroidered on the back." } },
  { id: "rugby-polo", gender: "unisex", category: "tops", name: { en: "Rugby polo" }, colors: ["greyblue"], sizes: TOP,
    images: pFB("rugby-polo"), short: { en: "Washed grey-blue long-sleeve polo with tonal stripes and an embroidered script logo." } },
  { id: "longsleeve-black", gender: "unisex", category: "tops", name: { en: "Longsleeve" }, colors: ["black"], sizes: TOP,
    images: pFB("longsleeve-black"), short: { en: "Oversized black long-sleeve with contrast stitching and a logo binding tape inside the neck." } },
  { id: "raglan-tee", gender: "unisex", category: "tops", name: { en: "Raglan training tee" }, colors: ["black"], sizes: TOP,
    images: [pONE("raglan-tee")], short: { en: "Relaxed raglan tee with flatlock stitching and a logo binding tape inside the neck." } },
  { id: "tank-red", gender: "unisex", category: "tops", name: { en: "Training tank" }, colors: ["red"], sizes: TOP,
    images: [pONE("tank-red")], short: { en: "Relaxed red tank with wide armholes and a logo binding tape inside the neck." } },
  { id: "denim-shirt", gender: "unisex", category: "tops", name: { en: "Monogram denim shirt" }, colors: ["denim"], sizes: TOP,
    images: pFB("denim-shirt"), short: { en: "Boxy denim shirt with an all-over monogram wash, two flap pockets and MONACO KG embroidery." } },
  { id: "sports-bra", gender: "women", category: "tops", name: { en: "Sports bra" }, colors: ["black"], sizes: WTOP,
    images: [pONE("sports-bra")], short: { en: "Scoop-neck sports bra with white contrast trims and MONACO KG in 3D silicone on the band." } },

  // ---- Hoodies & jackets ----
  { id: "hooded-bomber", gender: "unisex", category: "hoodies", name: { en: "Hooded bomber with mask" }, colors: ["heather"], sizes: TOP,
    images: pFB("hooded-bomber"), short: { en: "Cropped hooded bomber with an asymmetric zip, logo zip puller and a removable face mask." } },
  { id: "sweatshirt-yellow", gender: "unisex", category: "hoodies", name: { en: "Always Remember sweatshirt" }, colors: ["mustard"], sizes: TOP,
    images: pFB("sweatshirt-yellow"), short: { en: "Oversized V-notch sweatshirt with a layered white collar and burgundy script prints." } },
  { id: "half-zip-hoodie", gender: "unisex", category: "hoodies", name: { en: "Half-zip fleece hoodie" }, colors: ["olive"], sizes: TOP,
    images: pFB("half-zip-hoodie"), short: { en: "Oversized fleece hoodie with a logo zip puller, kangaroo pocket and thumbhole cuffs." } },
  { id: "fleece-half-zip", gender: "unisex", category: "hoodies", name: { en: "Half-zip fleece pullover" }, colors: ["red"], sizes: TOP,
    images: [pONE("fleece-half-zip-2"), pONE("fleece-half-zip")], short: { en: "Boxy red fleece with black piping, zip side pockets and a logo zip puller." } },
  { id: "windbreaker", gender: "unisex", category: "hoodies", name: { en: "Fleece track jacket" }, colors: ["black"], sizes: TOP,
    images: [pONE("windbreaker"), pONE("windbreaker-2")], short: { en: "Oversized zip jacket with balloon sleeves, logo zip pullers and a drawcord hem." } },
  { id: "zip-jacket-navy", gender: "women", category: "hoodies", name: { en: "Fitted zip jacket" }, colors: ["navy"], sizes: WTOP,
    images: [pONE("zip-jacket-navy")], short: { en: "Fitted athletic jacket with contrast stitching, thumbhole cuffs and a 3D MKG monogram." } },
  { id: "be-real-jacket", gender: "unisex", category: "hoodies", name: { en: "Be Real hooded trucker" }, colors: ["blue"], sizes: TOP,
    images: pFB("be-real-jacket"), short: { en: "Light-wash trucker with a jersey hood and a tropical beach photo print on the back." } },
  { id: "hooded-denim-jacket", gender: "unisex", category: "hoodies", name: { en: "Carousel hooded trucker" }, colors: ["denim"], sizes: TOP,
    images: pFB("hooded-denim-jacket"), short: { en: "Washed denim trucker with a brown hood, MKG monogram and a vintage carousel print on the back." } },
  { id: "denim-bomber", gender: "unisex", category: "hoodies", name: { en: "Monogram denim bomber" }, colors: ["blue"], sizes: TOP,
    images: pFB("denim-bomber"), short: { en: "Light-wash denim bomber with an all-over tonal MKG monogram and tan topstitching." } },
  { id: "denim-vest", gender: "unisex", category: "hoodies", name: { en: "Luxury denim vest" }, colors: ["brown"], sizes: TOP,
    images: pFB("denim-vest"), short: { en: "Boxy brown denim vest with patch pockets and a contrast LUXURY panel on the back." } },

  // ---- Pants & shorts ----
  { id: "patchwork-jeans", gender: "unisex", category: "pants", name: { en: "Patchwork fringe jeans" }, colors: ["blue"], sizes: TOP,
    images: pFB("patchwork-jeans"), short: { en: "Bleached straight jeans built from stacked patchwork bands with raw fringe edges." } },
  { id: "cargo-zip-jeans", gender: "unisex", category: "pants", name: { en: "Zip cargo jeans" }, colors: ["black"], sizes: TOP,
    images: pFB("cargo-zip-jeans"), short: { en: "Black cargo jeans with long leg zips and bellows workwear pockets." } },
  { id: "raw-hem-sweatpants", gender: "unisex", category: "pants", name: { en: "Raw-hem wide sweatpants" }, colors: ["black"], sizes: TOP,
    images: pFB("raw-hem-sweatpants"), short: { en: "Washed black wide sweatpants with a sprayed MONACO KG print and frayed hems." } },
  { id: "straight-sweatpants", gender: "unisex", category: "pants", name: { en: "Straight sweatpants" }, colors: ["heather"], sizes: TOP,
    images: pFB("straight-sweatpants"), short: { en: "Wide straight sweatpants with extra-deep pockets, zipped back pockets and a script logo." } },
  { id: "cargo-joggers", gender: "unisex", category: "pants", name: { en: "Cargo joggers" }, colors: ["grey"], sizes: TOP,
    images: pFB("cargo-joggers"), short: { en: "Grey joggers with flap cargo pockets, cuffed hems and a script logo." } },
  { id: "flared-trousers", gender: "unisex", category: "pants", name: { en: "Flared track trousers" }, colors: ["black"], sizes: TOP,
    images: [pONE("flared-trousers")], short: { en: "Black flared trousers with a white drawstring and a 3D MKG monogram." } },
  { id: "yoga-flares", gender: "women", category: "pants", name: { en: "Flared yoga pants" }, colors: ["black"], sizes: WTOP,
    images: [pONE("yoga-flares")], model: [pM("half-zip")], short: { en: "High-waist flared leggings with contrast stitching and a 3D MKG monogram." } },
  { id: "leggings-navy", gender: "women", category: "pants", name: { en: "Piped leggings" }, colors: ["navy"], sizes: WTOP,
    images: [pONE("leggings-navy")], short: { en: "Navy high-waist leggings with white piping along curved seams." } },
  { id: "biker-shorts", gender: "women", category: "pants", name: { en: "Biker shorts" }, colors: ["lime"], sizes: WTOP,
    images: [pONE("biker-shorts")], model: [pM("active-2"), pM("active-4"), pM("active-5")],
    short: { en: "High-waisted bike shorts with side pockets and a printed MKG monogram." } },
  { id: "training-shorts", gender: "unisex", category: "pants", name: { en: "Training shorts" }, colors: ["black"], sizes: TOP,
    images: [pONE("training-shorts")], short: { en: "Loose black shorts with red side panels, zip pockets and logo zip pullers." } },
  { id: "khaki-shorts", gender: "unisex", category: "pants", name: { en: "2-in-1 training shorts" }, colors: ["khaki"], sizes: TOP,
    images: pFB("khaki-shorts"), short: { en: "Khaki shorts with white liner shorts underneath and logo zip pullers." } },
  { id: "denim-shorts", gender: "unisex", category: "pants", name: { en: "Believe denim shorts" }, colors: ["blue"], sizes: TOP,
    images: pFB("denim-shorts"), short: { en: "Light-wash denim shorts with BELIEVE embroidered on the back pocket." } },

  // ---- Swim ----
  { id: "bikini-red-black", gender: "women", category: "swim", name: { en: "Bikini set — black & red" }, colors: ["black", "red"], sizes: WTOP,
    images: [pONE("bikini-red-black")], short: { en: "Halter bikini with red trims and gold rings, plus a matching sarong." } },
  { id: "bikini-leopard", gender: "women", category: "swim", name: { en: "Bikini set — leopard" }, colors: ["leopard"], sizes: WTOP,
    images: [pONE("bikini-leopard")], short: { en: "Dark leopard halter bikini with white trims, plus a white sarong." } },
  { id: "bikini-black", gender: "women", category: "swim", name: { en: "Bikini set — black shimmer" }, colors: ["black"], sizes: WTOP,
    images: [pONE("bikini-black")], short: { en: "Black glitter bralette bikini with a high-cut bottom, plus a matching sarong." } },
  { id: "bikini-rose", gender: "women", category: "swim", name: { en: "Bikini set — rose red" }, colors: ["rose"], sizes: WTOP,
    images: [pONE("bikini-rose")], short: { en: "Textured rose-red bikini with a high-cut bottom, plus a matching sarong." } },

  // ---- Accessories ----
  { id: "socks", gender: "unisex", category: "accessories", name: { en: "Logo ankle socks" }, colors: ["white", "pink", "black", "red"], sizes: ["One size"],
    images: [pONE("socks-white")], short: { en: "Ankle socks with a striped rib cuff, an embroidered MKG badge and knitted MONACO KG text." } },
  { id: "boxer-briefs", gender: "men", category: "accessories", name: { en: "Boxer briefs" }, colors: ["white", "red", "black"], sizes: ["M", "L", "XL", "XXL"],
    images: pFB("boxer-briefs"), short: { en: "Stretch microfibre trunks with a MONACO KG waistband." } },
].map((p) => ({ price: null, status: "preorder", isNew: false, model: [], description: p.short, composition: { en: "Composition and care: coming soon." }, ...p }));



// ============================================================
//  ТАБЛИЦА РАЗМЕРОВ (в сантиметрах; дюймы считаются сами)
//  [грудь, талия, бёдра, длина]; null = «—»
// ============================================================

const SIZE_CHART = {
  tops: {
    XS: [null, null, null, null], S: [null, null, null, null], M: [null, null, null, null],
    L: [null, null, null, null], XL: [null, null, null, null],
  },
  bottoms: {
    XS: [null, null, null, null], S: [null, null, null, null], M: [null, null, null, null],
    L: [null, null, null, null], XL: [null, null, null, null],
  },
};
