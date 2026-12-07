import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { supabase } from "../../config/SupabaseClient";
import ProductGrid from "./ProductGrid";

const FRUIT_SLUG = "fruits-veg-fruits";
const VEGETABLE_SLUG = "fruits-veg-vegetables";

async function fetchProducts(categoryIds, limit) {
  const { data, error } = await supabase
    .from("store_products")
    .select("*")
    .in("category_id", categoryIds)
    .order("name")
    .order("sku")
    .limit(limit);

  if (error) throw error;

  return data ?? [];
}

async function fetchFruitAndVegetableProducts() {
  const { data: categories, error } = await supabase
    .from("store_categories")
    .select("id, slug")
    .in("slug", [FRUIT_SLUG, VEGETABLE_SLUG])
    .eq("is_active", true);

  if (error) throw error;

  const fruitCategory = categories?.find(
    (category) => category.slug === FRUIT_SLUG
  );

  const vegetableCategory = categories?.find(
    (category) => category.slug === VEGETABLE_SLUG
  );

  if (!fruitCategory || !vegetableCategory) {
    throw new Error(
      "Could not find both active fruit and vegetable categories."
    );
  }

  const [fruits, vegetables] = await Promise.all([
    fetchProducts([fruitCategory.id], 2),
    fetchProducts([vegetableCategory.id], 2),
  ]);

  return [...fruits, ...vegetables];
}

async function fetchCollectionProducts(categorySlug, includeChildren) {
  const { data: category, error } = await supabase
    .from("store_categories")
    .select("id")
    .eq("slug", categorySlug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) throw error;
  if (!category) throw new Error("Collection unavailable.");

  const categoryIds = [category.id];

  if (includeChildren) {
    const { data: children, error: childrenError } = await supabase
      .from("store_categories")
      .select("id")
      .eq("parent_id", category.id)
      .eq("is_active", true);

    if (childrenError) throw childrenError;

    categoryIds.push(...(children ?? []).map((child) => child.id));
  }

  return fetchProducts(categoryIds, 4);
}

export default function ProductSections({
  title,
  categorySlug,
  parentSlug,
  bannerImage,
  theme = "green",
  includeChildren = false,
}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      setLoading(true);
      setError("");
      setProducts([]);

      try {
        const data =
          categorySlug === "fruits-veg"
            ? await fetchFruitAndVegetableProducts()
            : await fetchCollectionProducts(categorySlug, includeChildren);

        if (!cancelled) {
          setProducts(data);
        }
      } catch (error) {
        if (!cancelled) {
          setError(error.message || "Something went wrong.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, [categorySlug, includeChildren]);

  const params = new URLSearchParams({
    category: parentSlug || categorySlug,
  });

  if (parentSlug) {
    params.set("subcategory", categorySlug);
  }

  return (
    <section className={`home-product-section collection-${theme}`}>
      <div
        className="collection-banner"
        style={
          bannerImage
            ? { backgroundImage: `url("${bannerImage}")` }
            : undefined
        }
      >
        <h2>{title}</h2>

        <Link
          to={`/products?${params.toString()}`}
          className="collection-view-all"
        >
          View all →
        </Link>
      </div>

      <div className="collection-products">
        {loading && <p role="status">Loading products...</p>}

        {!loading && error && (
          <p role="alert">Could not load products: {error}</p>
        )}

        {!loading && !error && (
          products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <p>No products available.</p>
          )
        )}
      </div>
    </section>
  );
}