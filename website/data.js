// KISSA catalogue (from approved collection files). Prices hidden until launch.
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
      fabricText: "Thin, matte organic cotton jersey: 90% organic cotton, 10% elastane. No polyester. Light, soft and opaque.",
      photo: null },
    lina: { name: "Lina", fabric: "Striped cotton jersey",
      fabricText: "The Mila jersey (90% organic cotton, 10% elastane, no polyester) with two thin contrast stripes.",
      photo: null },
  };
  const g = (c, ...f) => f.map((x) => P + c + "/" + x);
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
      summary: "Fitted, cropped zip hoodie in thin, light, matte cotton jersey, like a thin long-sleeve t-shirt, not a sweatshirt. It hugs the body and ends at or just above the waist. Small, close-fitting hood, one full-length zip dyed in the fabric colour, long fitted sleeves to the base of the thumb." },
    { id: "mila-bra-vneck", name: "Mila V-Neck Bra", line: "mila", piece: "top-short", colours: ["burgundy", "ballet-slipper", "black", "white"],
      summary: "Sports bra for light training in thin, matte cotton jersey, lined with cotton, with thin removable pads. A moderate V neckline, a smooth under-band, thin adjustable straps crossing at the back." },
    { id: "mila-bra-crossback", name: "Mila Crossback Bra", line: "mila", piece: "top-short", colours: ["burgundy", "ballet-slipper", "black", "white"],
      summary: "Small, narrow sports bra for light training in thin, matte cotton jersey, lined with cotton, with thin removable pads. A low square neckline, thin straps that cross once in the middle of the back. Open back." },
    { id: "mila-pants", name: "Mila Pants", line: "mila", piece: "bottom-long", colours: ["burgundy", "ballet-slipper", "black"],
      summary: "Long, fitted flared pants in thin, matte cotton jersey, in the early-2000s fold-over style. Low-mid rise with a thin, light fold-over waistband. Fitted through the hips, thighs and knee down to the mid-calf, then a gentle, narrow flare to a floor-length hem. Pull-on, no hardware." },
    { id: "mila-leggings", name: "Mila Knee Leggings", line: "mila", piece: "bottom-medium", colours: ["burgundy", "ballet-slipper", "black"],
      summary: "Knee-length leggings in smooth, matte cotton jersey, slightly heavier so they stay opaque in a squat. Softly ruched fold-over waistband, fitted to the knee with a slight flare and a small slit on the outer side of each leg." },
    { id: "mila-shorts", name: "Mila Shorts", line: "mila", piece: "bottom-shorts", colours: ["burgundy", "ballet-slipper", "black"],
      summary: "Short, fitted shorts in thin, matte cotton jersey with a softly ruched fold-over waistband. Short, but fully covering the seat. Pull-on, no hardware." },
    { id: "lina-strapless", name: "Lina Strapless Top", line: "lina", piece: "top-short", colours: ["burgundy", "ballet-slipper"],
      summary: "Short, fitted strapless top in thin, matte cotton jersey, made in a double layer. Cropped just below the bust, with two thin vertical stripes down each side and a grip line inside the top edge." },
    { id: "lina-pants", name: "Lina Pants", line: "lina", piece: "bottom-long", colours: ["burgundy", "ballet-slipper"],
      summary: "Cropped, fitted flare pants in thin, matte cotton jersey, in early-2000s style. Low-mid rise, fitted to the knee, then a gentle flare to a cropped hem at about mid-calf. Two thin parallel stripes down the outer side of each leg." },
  ];
  const PIECES = {
    "top-short": "Short", "top-long": "Long",
    "bottom-long": "Long", "bottom-medium": "Medium", "bottom-shorts": "Shorts",
  };
  // model in the photos of each colour, and her height and size (from the model cards)
  const MODELS = { anna: { height: 174, size: "S" }, mary: { height: 170, size: "XS" } };
  ITEMS.filter((i) => i.line === "gabriela").forEach((i) => {
    Object.keys(i.photos).forEach((c) => i.photos[c].push(P + c + "/details/" + i.id.replace("gabriela-", "") + "-closeup.jpg"));
    i.model = { burgundy: "anna", "powder-pink": "mary", black: "mary" };
  });
  return { COLOURS, LINES, ITEMS, PIECES, MODELS };
})();
