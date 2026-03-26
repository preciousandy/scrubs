// src/services/api.js
const API_URL = "https://api.hisandhers-scrubs.com/projects/scrubs_updated/api.js";

export const getProducts = async (category = null) => {
  try {
    const url = category ? `${API_URL}?category=${category}` : API_URL;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch products");
    const data = await res.json();

    // Transform to match your frontend
    return data.map(p => ({
      id: p.id,
      title: p.title,
      category: p.category,
      variants: p.variants.map(v => ({
        variantId: v.variant_id,
        productId: p.id,
        color: v.color_name,
        color_hex: v.color_hex,
        price: v.price || 49.99,
        image: v.image
      }))
    }));
  } catch (err) {
    console.error(err);
    return [];
  }
};

export const getProductById = async (id) => {
  const all = await getProducts();
  return all.find(p => p.id == id) || null;
};