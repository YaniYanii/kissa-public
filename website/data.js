// KISSA catalogue (from approved collection files). Prices in USD (Yana 12-22).
window.KISSA = (() => {
  const P = "../assets-public/shoots/gabriela/";
  const COLOURS = {
    burgundy: { name: "Burgundy", hex: "#64313E" },
    "powder-pink": { name: "Powder Pink", hex: "#ECB2B3" },
    "ballet-slipper": { name: "Ballet Slipper", hex: "#F3D6D7" },
    black: { name: "Black", hex: "#292A2D" },
    white: { name: "White", hex: "#F0EEE9" },
  };
  const LINES = {
    gabriela: { name: "Gabriela", fabric: "Cotton velour",
      fabricText: "Organic cotton velour, 100% cotton including the backing. No polyester, no elastane. About 260 g/m², with a soft sheen.",
      photo: P + "burgundy/on-models/anna-sitting-v2.jpg" },
    mila: { name: "Mila", fabric: "Cotton jersey",
      fabricText: "Thin, matte organic cotton jersey: 90% organic cotton, 10% elastane. Polyester-free fabric. Light, soft and opaque.",
      photo: null },
    lina: { name: "Lina", fabric: "Striped cotton jersey",
      fabricText: "The Mila jersey (90% organic cotton, 10% elastane, no polyester) with two thin contrast stripes.",
      photo: null },
  };
  const g = (c, ...f) => f.map((x) => P + c + "/" + x);
  const S = "../assets-public/shoots/";
  const m = (c, ...f) => f.map((x) => S + "mila/" + c + "/" + x);
  const l = (c, ...f) => f.map((x) => S + "lina/" + c + "/" + x);
  const ITEMS = [
    { id: "gabriela-jacket", name: "Gabriela Jacket", line: "gabriela", piece: "top-long",
      colours: ["burgundy", "powder-pink", "black"],
      photos: { burgundy: g("burgundy", "on-models/anna-back-v1.jpg", "on-models/anna-front-v2.jpg", "on-models/anna-sitting-v2.jpg", "details/mood-burgundy-v2.jpg"),
        "powder-pink": g("powder-pink", "on-models/mary-back-v2.jpg", "on-models/mary-walk-sunglasses-v2.jpg", "details/mood-powder-pink-v2.jpg"),
        black: g("black", "on-models/mary-front-v2.jpg", "on-models/mary-back-walk-v2.jpg", "details/mood-black-v6.jpg") },
      summary: "A short, fitted, cropped velour zip jacket in the early-2000s tracksuit style. High stand-up collar that zips up to the neck, long fitted sleeves reaching the base of the thumb with smooth velour cuffs, two small slanted front pockets, and a wide smooth velour hem band. Worn as a set with the Gabriela Pants or the Gabriela Shorts in the same colour." },
    { id: "gabriela-pants", name: "Gabriela Pants", line: "gabriela", piece: "bottom-long",
      colours: ["burgundy", "powder-pink", "black"],
      photos: { burgundy: g("burgundy", "on-models/anna-side-walk-v2.jpg", "on-models/anna-front-v2.jpg", "on-models/anna-sitting-v2.jpg"),
        "powder-pink": g("powder-pink", "on-models/mary-suitcase-lying-v2.jpg", "on-models/mary-walk-sunglasses-v2.jpg"),
        black: g("black", "on-models/mary-sitting-suitcase-v2.jpg", "on-models/mary-front-v2.jpg", "details/mood-black-shoe-v1.jpg") },
      summary: "Long, flared velour pants in the early-2000s tracksuit style. High rise at the navel with a smooth 6 cm velour waistband that can be folded down once for a lower rise, a thin flat drawstring tied in a small natural bow with two engraved champagne-gold aglets, two slanted front side pockets, a close, body-skimming fit through the hips, seat and thighs, and a clear, loose flare from the knee to a wide, floor-length hem. Worn as a set with the Gabriela Jacket in the same colour." },
    { id: "gabriela-shorts", name: "Gabriela Shorts", line: "gabriela", piece: "bottom-shorts",
      colours: ["burgundy", "powder-pink", "black"],
      photos: { burgundy: g("burgundy", "on-models/anna-shorts-front-v1.jpg", "on-models/anna-shorts-back-v1.jpg"),
        "powder-pink": g("powder-pink", "on-models/mary-shorts-front-v1.jpg", "on-models/mary-shorts-back-v1.jpg"),
        black: g("black", "on-models/mary-shorts-front-v1.jpg", "on-models/mary-shorts-back-v1.jpg") },
      summary: "Very short, very flared A-line velour shorts in the early-2000s tracksuit style. Fitted at the waist and hips, then opening wide like a little skirt. Rise just below the navel, a smooth 6 cm velour waistband, a thin flat drawstring tied in a small natural bow with two engraved champagne-gold aglets, and a hem that curves up toward the outer side of each leg. Worn as a set with the Gabriela Jacket in the same colour." },
    { id: "mila-hoodie", name: "Mila Hoodie", line: "mila", piece: "top-long", colours: ["burgundy", "ballet-slipper", "black"],
      photos: { burgundy: m("burgundy", "details/hoodie-back-closeup.jpg", "details/still-hoodie-chair-v1.jpg", "details/hoodie-front-closeup.jpg", "details/hoodie-front-knees-closeup.jpg", "on-models/sara-shorts-hoodie-front-v1.jpg"),
        "ballet-slipper": m("ballet-slipper", "details/hoodie-front-closeup.jpg", "on-models/sara-pants-hoodie-cat-back-v1.jpg", "details/hoodie-back-closeup.jpg", "on-models/sara-pants-openhoodie-front-v1.jpg"),
        black: m("black", "details/hoodie-front-closeup.jpg", "details/hoodie-28-closeup.jpg", "on-models/mary-hoodie-pants-back-v1.jpg", "details/hoodie-back-closeup.jpg") },
      summary: "Fitted, cropped zip hoodie in thin, light, matte cotton jersey, like a thin long-sleeve t-shirt, not a sweatshirt. It hugs the body and ends at or just above the waist. Small, close-fitting hood, one full-length zip dyed in the fabric colour, long fitted sleeves to the base of the thumb." },
    { id: "mila-bra-vneck", name: "Mila V-Neck Bra", line: "mila", piece: "top-short", colours: ["burgundy", "ballet-slipper", "black", "white"],
      photos: { burgundy: m("burgundy", "details/vbra-back-closeup.jpg", "details/vbra-front-closeup.jpg"),
        "ballet-slipper": m("ballet-slipper", "details/vbra-back-closeup.jpg", "on-models/sara-leggings-vbra-front-v1.jpg"),
        black: m("black", "details/vbra-back-closeup.jpg", "details/vbra-front-closeup.jpg", "on-models/mary-shorts-vbra-front-v1.jpg"),
        white: [S + "mila/white/details/still-vbra-hanger-v1.jpg"].concat(m("burgundy", "on-models/sara-shorts-white-vbra-front-v1.jpg", "details/white-vbra-front-closeup.jpg", "on-models/sara-shorts-white-vbra-back-v1.jpg")) },
      summary: "Sports bra for light training in thin, matte cotton jersey, lined with cotton, with thin removable pads. A moderate V neckline, a smooth under-band, thin adjustable straps crossing at the back." },
    { id: "mila-bra-crossback", name: "Mila Crossback Bra", line: "mila", piece: "top-short", colours: ["burgundy", "ballet-slipper", "black", "white"],
      photos: { burgundy: m("burgundy", "on-models/sara-leggings-crossback-back-v1.jpg", "details/crossback-front-closeup.jpg", "details/crossback-kneel-closeup.jpg"),
        "ballet-slipper": m("ballet-slipper", "on-models/sara-pants-openhoodie-back-v1.jpg", "details/crossback-front-closeup.jpg"),
        black: m("black", "details/crossback-front-closeup.jpg", "on-models/mary-pants-crossback-back-v1.jpg", "details/crossback-standing-closeup.jpg"),
        white: m("ballet-slipper", "details/white-crossback-front-closeup.jpg", "on-models/sara-leggings-white-crossback-back-v1.jpg", "details/white-crossback-back-closeup.jpg") },
      summary: "Small, narrow sports bra for light training in thin, matte cotton jersey, lined with cotton, with thin removable pads. A low square neckline, thin straps that cross once in the middle of the back. Open back." },
    { id: "mila-pants", name: "Mila Pants", line: "mila", piece: "bottom-long", colours: ["burgundy", "ballet-slipper", "black"],
      photos: { burgundy: m("burgundy", "on-models/sara-pants-hoodie-front-v1.jpg", "details/pants-closeup.jpg", "on-models/sara-pants-openhoodie-front-v1.jpg", "on-models/sara-pants-vbra-back-v1.jpg"),
        "ballet-slipper": m("ballet-slipper", "on-models/sara-pants-openhoodie-front-v1.jpg", "on-models/sara-pants-vbra-back-v1.jpg", "details/sara-pants-front-detail-v1.jpg"),
        black: m("black", "on-models/mary-pants-crossback-standing-v1.jpg", "on-models/mary-hoodie-pants-back-v1.jpg", "on-models/mary-pants-crossback-front-v1.jpg", "details/pants-closeup.jpg") },
      summary: "Long, fitted flared pants in thin, matte cotton jersey, in the early-2000s fold-over style. Low-mid rise with a thin, light fold-over waistband. Fitted through the hips, thighs and knee down to the mid-calf, then a gentle, narrow flare to a floor-length hem. Pull-on, no hardware." },
    { id: "mila-leggings", name: "Mila Knee Leggings", line: "mila", piece: "bottom-medium", colours: ["burgundy", "ballet-slipper", "black"],
      photos: { burgundy: m("burgundy", "on-models/sara-leggings-crossback-front-v1.jpg", "on-models/sara-leggings-crossback-standing-v1.jpg", "details/leggings-closeup.jpg"),
        "ballet-slipper": m("ballet-slipper", "on-models/sara-leggings-vbra-front-v1.jpg", "details/sara-leggings-back-detail.jpg", "details/leggings-back-sitting-closeup.jpg", "on-models/sara-leggings-white-crossback-back-v1.jpg"),
        black: m("black", "details/mary-leggings-back-detail.jpg", "on-models/mary-leggings-hoodie-front-v1.jpg", "on-models/mary-leggings-openhoodie-front-v1.jpg") },
      summary: "Knee-length leggings in smooth, matte cotton jersey, slightly heavier so they stay opaque in a squat. Softly ruched fold-over waistband, fitted to the knee with a slight flare and a small slit on the outer side of each leg." },
    { id: "mila-shorts", name: "Mila Shorts", line: "mila", piece: "bottom-shorts", colours: ["burgundy", "ballet-slipper", "black"],
      photos: { burgundy: m("burgundy", "on-models/sara-shorts-hoodie-front-v1.jpg", "details/shorts-white-vbra-closeup.jpg", "on-models/sara-shorts-hoodie-back-v1.jpg"),
        "ballet-slipper": m("ballet-slipper", "details/sara-shorts-back-detail.jpg", "on-models/sara-shorts-hoodie-back-v1.jpg", "on-models/sara-shorts-crossback-front-v1.jpg", "on-models/sara-shorts-hoodie-front-v1.jpg"),
        black: m("black", "on-models/mary-shorts-vbra-front-v1.jpg", "details/shorts-closeup.jpg", "on-models/mary-shorts-vbra-back-v1.jpg", "on-models/mary-shorts-hoodie-front-v1.jpg") },
      summary: "Short, fitted shorts in thin, matte cotton jersey with a softly ruched fold-over waistband. Short, but fully covering the seat. Pull-on, no hardware." },
    { id: "lina-strapless", name: "Lina Strapless Top", line: "lina", piece: "top-short", colours: ["burgundy", "ballet-slipper"],
      photos: { burgundy: l("burgundy", "on-models/sara-sandals-side-v1.jpg", "details/strapless-front-closeup.jpg", "details/strapless-back-closeup.jpg"),
        "ballet-slipper": [...l("ballet-slipper", "on-models/anna-lying-side-v1.jpg"), S + "mixed/details/anna-sara-lina-earphones-crop.jpg", ...l("ballet-slipper", "details/strapless-back-closeup.jpg")] },
      summary: "Short, fitted strapless top in thin, matte cotton jersey, made in a double layer. Cropped just below the bust, with two thin vertical stripes down each side and a grip line inside the top edge." },
    { id: "lina-pants", name: "Lina Pants", line: "lina", piece: "bottom-long", colours: ["burgundy", "ballet-slipper"],
      photos: { burgundy: l("burgundy", "details/still-pants-rail-v1.jpg", "details/pants-back-closeup.jpg", "on-models/sara-stretch-front-v1.jpg", "on-models/sara-sandals-side-v1.jpg").concat(S + "mixed/details/lina-pants-still-bench-v1.jpg"),
        "ballet-slipper": [S + "lina/ballet-slipper/on-models/anna-cat-front-v1.jpg", S + "mixed/details/lina-stripes-detail-v1.jpg"].concat(l("ballet-slipper", "on-models/anna-back-claw-clip-v1.jpg", "details/pants-back-closeup.jpg"), S + "mixed/details/lina-pants-still-bench-v1.jpg") },
      summary: "Cropped, fitted flare pants in thin, matte cotton jersey, in early-2000s style. Low-mid rise, fitted to the knee, then a gentle flare to a cropped hem at about mid-calf. Two thin parallel stripes down the outer side of each leg." },
  ];
  const PIECES = {
    "top-short": "Short", "top-long": "Long",
    "bottom-long": "Long", "bottom-medium": "Medium", "bottom-shorts": "Shorts",
  };
  // model in the photos of each colour, and her height and size (from the model cards)
  const MODELS = { anna: { height: 172, size: "S" }, mary: { height: 170, size: "XS" }, sara: { height: 172, size: "S" } };
  ITEMS.filter((i) => i.line === "mila").forEach((i) => { i.model = { burgundy: "sara", "ballet-slipper": "sara", black: "mary", white: "sara" }; });
  ITEMS.filter((i) => i.line === "lina").forEach((i) => { i.model = { burgundy: "sara", "ballet-slipper": "anna" }; });
  ITEMS.filter((i) => i.line === "gabriela").forEach((i) => {
    Object.keys(i.photos).forEach((c) => i.photos[c].push(P + c + "/details/" + i.id.replace("gabriela-", "") + "-closeup.jpg"));
    i.model = { burgundy: "anna", "powder-pink": "mary", black: "mary" };
  });
  // composition per piece: [icon, part, what it is]. Trim values are typical industry values until the supplier confirms them.
  const MAIN_G = ["fabric", "Main fabric", "100% organic cotton velour, including the backing"];
  const MAIN_J = ["fabric", "Main fabric", "90% organic cotton, 10% elastane jersey"];
  const ELASTIC = ["band", "Inner elastic", "about 70% polyester, 30% elastane. A thin strip hidden inside the waistband, under the fabric"];
  const COMP = {
    "gabriela-jacket": [MAIN_G, ["zip", "Zip", "metal, champagne gold"]],
    "gabriela-pants": [MAIN_G, ELASTIC, ["cord", "Drawstring", "thin flat cord, metal tips"]],
    "gabriela-shorts": [MAIN_G, ELASTIC, ["cord", "Drawstring", "thin flat cord, metal tips"]],
    "mila-hoodie": [MAIN_J, ["zip", "Zip", "fine coil zip in the fabric colour"]],
    "mila-bra-vneck": [MAIN_J, ["fabric", "Lining", "cotton"], ["bandbra", "Inner elastic", "about 70% polyester, 30% elastane. A thin strip hidden inside the under-band, under the fabric"], ["pad", "Pads", "thin, removable"]],
    "mila-bra-crossback": [MAIN_J, ["fabric", "Lining", "cotton"], ["bandbra", "Inner elastic", "about 70% polyester, 30% elastane. A thin strip hidden inside the under-band, under the fabric"], ["pad", "Pads", "thin, removable"]],
    "mila-pants": [MAIN_J, ["fold", "Waistband", "fold-over band in the same jersey"]],
    "mila-leggings": [MAIN_J, ["fold", "Waistband", "fold-over band in the same jersey"]],
    "mila-shorts": [MAIN_J, ["fold", "Waistband", "fold-over band in the same jersey"]],
    "lina-pants": [MAIN_J, ELASTIC],
    "lina-strapless": [MAIN_J, ["grip", "Grip line", "thin clear silicone line, only inside the top edge"]],
  };
  ITEMS.forEach((i) => { i.comp = COMP[i.id] || [MAIN_J]; });
  // care per line: [icon, text]. Common practice for these fabrics; the sewn-in label is final.
  const WASH = ["wash", "30°C, gentle cycle, inside out. No fabric softener."];
  const DRY = ["nodry", "No tumble dryer. Dry flat or on a hanger."];
  const CARE = {
    gabriela: [WASH, DRY, ["noiron", "Don't iron the velour."]],
    mila: [WASH, DRY, ["iron", "Iron on low, inside out, if needed."]],
  };
  CARE.lina = CARE.mila;
  const PADS = ["pad", "Take out the pads. Wash in a laundry bag."];
  const CARE_ITEM = {
    "mila-bra-vneck": [WASH, DRY, PADS],
    "mila-bra-crossback": [WASH, DRY, PADS],
    "lina-strapless": [WASH, DRY, ["iron", "Iron on low, inside out. Not on the silicone line."]],
  };
  ITEMS.forEach((i) => { i.care = CARE_ITEM[i.id] || CARE[i.line]; });
  /* prices in USD at Skims level or a little above (Yana 12-22 02:34: "like Skims prices"; Skims checked 12-22: jersey foldover pant 68, foldover capri 64, rib legging 64, cami 48, fleece zip hoodie 98, fleece pant 88) */
  const PRICES = { "gabriela-jacket": 98, "gabriela-pants": 88, "gabriela-shorts": 52, "mila-hoodie": 88, "mila-pants": 68, "mila-leggings": 62, "mila-shorts": 44, "mila-bra-vneck": 42, "mila-bra-crossback": 42, "lina-pants": 72, "lina-strapless": 46 };
  ITEMS.forEach((i) => { i.price = PRICES[i.id]; });
  const money = (n) => "$" + n;
  return { COLOURS, LINES, ITEMS, PIECES, MODELS, money };
})();
