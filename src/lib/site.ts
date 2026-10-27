import heroPulao from "@/assets/hero-pulao.jpg";
import natuKodi from "@/assets/natu-kodi.jpg";
import muttonPulao from "@/assets/mutton-pulao.jpg";
import biryani from "@/assets/biryani.jpg";
import lollipop from "@/assets/lollipop.jpg";
import fishTikka from "@/assets/fish-tikka.jpg";
import spices from "@/assets/spices.jpg";
import table from "@/assets/table.jpg";

export const SITE = {
  name: "Gottipati Military Hotel",
  telugu: "గొట్టిపాటి మిలిటరీ హోటల్",
  address: "Shop No. 1, Beside Karachi Bakery, Phase 2, HITEC City, Hyderabad, Telangana 500081, India",
  phoneDisplay: "+91 88862 32328",
  phoneHref: "tel:+918886232328",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Gottipati Military Hotel, Beside Karachi Bakery, Phase 2, HITEC City, Hyderabad 500081"),
  mapsEmbed:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("Gottipati Military Hotel HITEC City Hyderabad") +
    "&output=embed",
  rating: "4.2",
  reviews: "3,145",
  // Set a verified ordering URL to show "Order online" buttons.
  orderUrl: null as string | null,
  // Opening hours: only the opening time is known. Fill in once confirmed.
  hours: null as null | { day: string; time: string }[],
  openingNote: "Opens 11:30 AM · Call to confirm daily hours",
};

export const IMAGES = { heroPulao, natuKodi, muttonPulao, biryani, lollipop, fishTikka, spices, table };

export type Dish = { name: string; category: string; description: string; image?: string; price?: string };

export const SIGNATURES: Dish[] = [
  { name: "Chitti Muthyalu Kodi Pulav", category: "Signature Pulao", description: "Small-grain chitti muthyalu rice cooked with chicken and whole spices.", image: heroPulao },
  { name: "Natu Kodi Specialities", category: "Country Chicken", description: "Country chicken preparations with deep, fiery Andhra masala.", image: natuKodi },
  { name: "Mutton Pulao", category: "Pulao", description: "Fragrant rice layered with tender mutton.", image: muttonPulao },
  { name: "Chicken Biryani", category: "Biryani", description: "A Hyderabad table essential.", image: biryani },
  { name: "Chicken Lollipop", category: "Starters", description: "Crisp, glazed and made for sharing.", image: lollipop },
  { name: "Fish Tikka", category: "Seafood", description: "Char-kissed fish from the grill.", image: fishTikka },
];

// Only dishes referenced by the restaurant. Descriptions and prices are left out until confirmed.
export const MENU: { category: string; items: string[] }[] = [
  { category: "Signature Pulao", items: ["Chitti Muthyalu Natu Kodi Fry Piece Pulao", "Chitti Muthyalu Kodi Pulav", "Mutton Pulao"] },
  { category: "Biryani", items: ["Chicken Biryani"] },
  { category: "Chicken Specialities", items: ["Natu Kodi dishes"] },
  { category: "Starters & Appetizers", items: ["Chicken Lollipop", "Appetizer Platters"] },
  { category: "Seafood & Fish", items: ["Fish Tikka"] },
  { category: "Breads & Accompaniments", items: ["Butter Naan", "Ragi Sankati"] },
  { category: "Desserts", items: ["Apricot Delight"] },
];
