// src/services/api.js
const API_URL = "https://api.hisandhers-scrubs.com";

export const getProducts = async (category = null) => {
  try {
    const url = category
      ? `${API_URL}/Product.php?category=${category}`
      : `${API_URL}/Product.php`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch products");
    const data = await res.json();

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