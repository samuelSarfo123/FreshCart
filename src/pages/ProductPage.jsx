import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { supabase } from "../config/SupabaseClient";
import ProductGrid from "../components/products/ProductGrid";
import waterImage from "../assets/images/water-filter.png";
import sodaImage from "../assets/images/soft-drink-filter.png";
import juiceImage from "../assets/images/juice-filter.png";
import beveragesImage from "../assets/images/beverages.png"
import fruitImage from "../assets/images/fruits.png";
import vegetablesImage from "../assets/images/vegetables.jpg";
import fruitsvegsImage from "../assets/images/fruits-vegs.png"
// Homepage slugs mapped to store category slugs.
const categorySlugMap = {
  "apple-icon": "apple",
  "fruit-vegetables": "fruits-veg",
  "tea-coffee": "coffee-tea-creamer",
};

// Images for the individual filters.
const subcategoryImages = {
  "beverages-water": waterImage,
  "beverages-soft-drinks": sodaImage,
  "beverages-juice": juiceImage,
  "fruits-veg-fruits": fruitImage,
  "fruits-veg-vegetables": vegetablesImage,  
};

// Images for each category's All filter.
const categoryImages = {
  beverages: beveragesImage,
  "fruits-veg": fruitsvegsImage,
};

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();
  const searchQuery = (searchParams.get("q") ?? "").trim();
  const categorySlug = searchParams.get("category");
  const subcategorySlug = searchParams.get("subcategory");

  const storeSlug = categorySlugMap[categorySlug] ?? categorySlug;
  const categoryImage = categoryImages[storeSlug];

  // All keeps the category but clears the subcategory selection.
  const allParams = new URLSearchParams(searchParams);
  allParams.delete("subcategory");

  useEffect(() => {
    let cancelled = false;

    async function fetchProducts() {
      setLoading(true);
      setError("");
      setProducts([]);
      setSubcategories([]);
      setCategoryName("");

      try {
        let query = supabase.from("store_products").select("*");

        // Search by product name, ignoring capitalization.
        if (searchQuery) {
          // Treat %, _ and backslashes as literal search characters.
          const escapedSearch = searchQuery.replace(
            /[\\%_]/g,
            "\\$&"
          );

          query = query.ilike("name", `%${escapedSearch}%`);
        }

        if (!storeSlug && subcategorySlug) {
          throw new Error("Choose a category first.");
        }

        if (storeSlug) {
          const { data: category, error: categoryError } = await supabase
            .from("store_categories")
            .select("id, name")
            .eq("slug", storeSlug)
            .eq("is_active", true)
            .maybeSingle();

          if (categoryError) throw categoryError;
          if (cancelled) return;

          if (!category) {
            throw new Error("Category not found or unavailable.");
          }

          const { data: children, error: childrenError } = await supabase
            .from("store_categories")
            .select("id, name, slug")
            .eq("parent_id", category.id)
            .eq("is_active", true)
            .order("name");

          if (childrenError) throw childrenError;
          if (cancelled) return;

          const options = children ?? [];

          setCategoryName(category.name);
          setSubcategories(options);

          if (subcategorySlug) {
            const selected = options.find(
              (child) => child.slug === subcategorySlug
            );

            if (!selected) {
              throw new Error(
                "This product type does not belong to this category."
              );
            }

            query = query.eq("category_id", selected.id);
          } else {
            const categoryIds = [
              category.id,
              ...options.map((child) => child.id),
            ];

            query = query.in("category_id", categoryIds);
          }
        }

        const { data, error: productsError } = await query
          .order("name")
          .order("sku");

        if (productsError) throw productsError;

        if (!cancelled) {
          setProducts(data ?? []);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Product fetch failed:", error);
          setError(error.message || "Could not load products.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, [storeSlug, subcategorySlug, searchQuery]);
  return (
    <section className="products-page">
      <h1>{categoryName || "Our Products"}</h1>

      {subcategories.length > 0 && (
        <nav
          className="subcategory-links"
          aria-label="Product types"
        >
          {/* All filter */}
          <Link
            to={`/products?${allParams.toString()}`}
            className={`filter-button ${
              !subcategorySlug ? "is-active" : ""
            }`}
            aria-current={!subcategorySlug ? "page" : undefined}
          >
            {categoryImage && (
              <img
                src={categoryImage}
                alt=""
                className="filter-image"
              />
            
            )}

            <span>All</span>
          </Link>

          {/* Subcategory filters */}
          {subcategories.map((subcategory) => {
            const image = subcategoryImages[subcategory.slug];

            const params = new URLSearchParams(searchParams);
            params.set("subcategory", subcategory.slug);

            const isSelected =
              subcategorySlug === subcategory.slug;
            
            return (
              <Link
                key={subcategory.id}
                to={`/products?${params.toString()}`}
                className={`filter-button ${
                  isSelected ? "is-active" : ""
                }`}
                aria-current={isSelected ? "page" : undefined}
              >
                {image && (
                  <img
                    src={image}
                    alt=""
                    className="filter-image"
                  />
                )}

                <span>{subcategory.name}</span>
              </Link>
            );
          })}
        </nav>
      )}

      {loading && (
        <div className="products-loading" role="status">
          <span
            className="loading-spinner"
            aria-hidden="true"
          />
          <p>Loading products...</p>
        </div>
      )}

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
    </section>
  );
}