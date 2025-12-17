// src/data/productsData.js

import Img1 from "../assets/men/men1.jpg";
import Img2 from "../assets/men/men2.jpg";
import Img3 from "../assets/men/men3.jpg";
import Img4 from "../assets/men/men4.jpg";
import Img5 from "../assets/men/men5.jpg";
import Img6 from "../assets/men/men6.jpg";
import Img7 from "../assets/men/men7.jpg";
import Img8 from "../assets/men/men8.jpg";
import Img9 from "../assets/men/men9.jpg";
import Img10 from "../assets/men/men10.jpg";
import Img11 from "../assets/men/men11.jpg";
import Img12 from "../assets/men/men12.jpg";
import Img13 from "../assets/men/men13.jpg";
import Img14 from "../assets/men/men14.jpg";
import Img15 from "../assets/men/men15.jpg";
import Img16 from "../assets/men/men16.jpg";
import Img17 from "../assets/men/men17.jpg";
import Img18 from "../assets/men/men18.jpg";
import Img19 from "../assets/men/men19.jpg";
import Img20 from "../assets/men/men20.jpg";

import WImg1 from "../assets/women/women.jpg";
import WImg12 from "../assets/women/women1.jpg";
import WImg11 from "../assets/women/women2.jpg";
import WImg13 from "../assets/women/women3.jpg";
import WImg14 from "../assets/women/women4.jpg";
import WImg15 from "../assets/women/women5.jpg";
import WImg16 from "../assets/women/women7.jpg";
// import WImg17 from "../assets/women/women8.jpg";
import WImg3 from "../assets/women/women9.jpg";
import WImg4 from "../assets/women/women10.jpg";
import WImg5 from "../assets/women/women11.jpg";
import WImg6 from "../assets/women/women6.jpg";
import WImg7 from "../assets/women/women12.jpg";
import WImg8 from "../assets/women/women13.jpg";
import WImg9 from "../assets/women/women14.jpg";
import WImg10 from "../assets/women/women15.jpg";


import TImg1 from "../assets/extras/outfit10.png";
import TImg2 from "../assets/extras/outfit11.png";
import TImg3 from "../assets/extras/outfit13.png";

// --- MEN'S SCRUBS (IDs 1 - 9) ---
export const MEN_SCRUBS = [
  { id: 1, img: Img1, hoverImg:Img2, title: "Men Scrub 1", category: "men", rating: 5.0, price: 9.99, color: "Plain black", aosDelay: "0" },
  { id: 2, img: Img2, title: "Men Scrub 2", category: "men", rating: 4.5, price: 7.0, color: "Blue", aosDelay: "200" },
  { id: 3, img: Img3, title: "Men Scrub 3", category: "men", rating: 4.7, price: 11.5, color: "Sky blue", aosDelay: "400" },
  { id: 4, img: Img4, title: "Men Scrub 4", category: "men", rating: 4.4, price: 13.99, color: "Empress teal", aosDelay: "600" },
  { id: 5, img: Img5, title: "Men Scrub 5", category: "men", rating: 4.3, price: 8.25, color: "Designer's black", aosDelay: "800" },
  { id: 6, img: Img6, title: "Men Scrub 6", category: "men", rating: 4.2, price: 15.0, color: "Purple", aosDelay: "1000" },
  { id: 7, img: Img7, title: "Men Scrub 7", category: "men", rating: 4.5, price: 15.0, color: "Coffee brown", aosDelay: "1200" },
  { id: 8, img: Img8, title: "Men Scrub 8", category: "men", rating: 4.6, price: 23.75, color: "Aqua", aosDelay: "1400" },
  { id: 9, img: Img9, title: "Men Scrub 9", category: "men", rating: 4.3, price: 19.5, color: "Pure White", aosDelay: "1600" },
  { id: 10, img: Img10, title: "Men Scrub 10", category: "men", rating: 4.4, price: 17.0, color: "Navy Blue", aosDelay: "1800" },
  { id: 11, img: Img11, title: "Men Scrub 11", category: "men", rating: 4.5, price: 213.0, color: "Olive Green", aosDelay: "2000" },
  { id: 12, img: Img12, title: "Men Scrub 12", category: "men", rating: 4.7, price: 15.5, color: "Charcoal Gray", aosDelay: "2200" },
  { id: 13, img: Img13, title: "Men Scrub 13", category: "men", rating: 4.6, price: 17.0, color: "Teal", aosDelay: "2400" },
  { id: 14, img: Img14, title: "Men Scrub 14", category: "men", rating: 4.4, price: 20.25, color: "Maroon", aosDelay: "2600" },
  { id: 15, img: Img15, title: "Men Scrub 15", category: "men", rating: 4.2, price: 18.0, color: "Forest Green", aosDelay: "2800" },
  { id: 16, img: Img16, title: "Men Scrub 16", category: "men", rating: 4.5, price: 17.0, color: "Steel Blue", aosDelay: "2000" },
  { id: 17, img: Img17, title: "Men Scrub 17", category: "men", rating: 4.3, price: 13.5, color: "Cranberry", aosDelay: "3200" },
  { id: 18, img: Img18, title: "Men Scrub 18", category: "men", rating: 4.4, price: 20.0, color: "Sunset Orange", aosDelay: "3400" },
  { id: 19, img: Img19, title: "Men Scrub 19", category: "men", rating: 4.5, price: 24.0, color: "Cobalt Blue", aosDelay: "3600" },
  { id: 20, img: Img20, title: "Men Scrub 20", category: "men", rating: 4.6, price: 29.5, color: "Graphite Gray", aosDelay: "3800" },
];

// --- WOMEN'S SCRUBS (IDs 101 - 110) ---
export const WOMEN_SCRUBS = [
  { id: 101, img: WImg1, title: "Women Scrub 1", category: "women", rating: 5.0, price: 18.00, color: "Blu scuro", aosDelay: "0" },
  { id: 102, img: WImg12, title: "Women Scrub 2", category: "women",rating: 4.5, price: 23.50, color: "Pink", aosDelay: "200" },
  { id: 103, img: WImg3, title: "Women Scrub 3", category: "women", rating: 4.7, price: 19.25, color: "Grey", aosDelay: "400" },
  { id: 104, img: WImg4, title: "Women Scrub 4", category: "women", rating: 4.4, price: 27.99, color: "Purple", aosDelay: "600" },
  { id: 105, img: WImg5, title: "Women Scrub 5", category: "women", rating: 4.3, price: 22.75, color: "Sky Blue", aosDelay: "800" },
  { id: 106, img: WImg6, title: "Women Scrub 6", category: "women", rating: 4.2, price: 28.99, color: "Lilac", aosDelay: "1000" },
  { id: 107, img: WImg7, title: "Women Scrub 7", category: "women", rating: 4.5, price: 25.00, color: "Navy Blue", aosDelay: "1200" },
  { id: 108, img: WImg8, title: "Women Scrub 8", category: "women", rating: 4.6, price: 20.25, color: "Pink", aosDelay: "1400" },
  { id: 109, img: WImg9, title: "Women Scrub 9", category: "women", rating: 4.4, price: 24.00, color: "Teal", aosDelay: "1600" },
  { id: 110, img: WImg10, title: "Women Scrub 10", category: "women", rating: 4.3, price: 29.50, color: "Peach", aosDelay: "1800" },
  { id: 111, img: WImg11, title: "Women Scrub 11", category: "women", rating: 4.5, price: 19.75, color: "dark blue", aosDelay: "2000" },
  { id: 112, img: WImg12, title: "Women Scrub 12", category: "women", rating: 4.7, price: 21.00, color: "lavender", aosDelay: "2200" },
  { id: 113, img: WImg13, title: "Women Scrub 13", category: "women", rating: 4.6, price: 23.99, color: "brown", aosDelay: "2400" },
  { id: 114, img: WImg14, title: "Women Scrub 14", category: "women", rating: 4.4, price: 26.50, color: "pitch", aosDelay: "2600" },
  { id: 115, img: WImg15, title: "Women Scrub 15", category: "women", rating: 4.2, price: 24.75, color: "ocean blue", aosDelay: "2800" },
  { id: 116, img: WImg16, title: "Women Scrub 16", category: "women", rating: 4.5, price: 25.00, color: "mint green", aosDelay: "3000" },
//   { id: 117, img: WImg17, title: "Women Scrub 17", rating: 4.3, price: 47.25, color: "coral", aosDelay: "3200" },
];

// --- TOP TRENDING STYLES (New IDs: 201 - 203 to avoid collision) ---
export const TOP_TRENDING_STYLES = [
  {
    id: 201, // ⚠️ Changed from 1
    img: TImg1,
    title: "Jogger Scrub Pants",
    category: "trend",
    description:
      "These are the most popular silhouette, loved for their athletic cuff, comfort, and modern look.",
  },
  {
    id: 202, // ⚠️ Changed from 2
    img: TImg2,
    title: "Utility & Pockets",
    category: "trend",
    description:
      "Scrubs with smart, multi-functional pocket placement are a major selling point.",
  },
  {
    id: 203, // ⚠️ Changed from 3
    img: TImg3,
    title: "V-Neck Tops",
    category: "trend",
    description:
      "A classic and flattering design that remains the top-selling style.",
  },
];

export const ALL_PRODUCTS = [...MEN_SCRUBS, ...WOMEN_SCRUBS, ...TOP_TRENDING_STYLES];