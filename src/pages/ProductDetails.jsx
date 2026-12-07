import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../config/SupabaseClient";
import { useCart } from "../context/CartContext";
export default function ProductDetails() {
  const { slug } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchProduct() {
      setLoading(true);
      setError("");
      setProduct(null);

      try {
        const { data, error } = await supabase
          .from("store_products")
          .select("*")
          .eq("slug", slug)
          .maybeSingle();

        if (error) throw error;

        if (!cancelled) {
          setProduct(data);
        }
      } catch (error) {
        if (!cancelled) {
          setError(error.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return <p role="status">Loading product details...</p>;
  }

  if (error) {
    return <p role="alert">Could not load product: {error}</p>;
  }

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <main className="product-details">
      <img src={product.image_url} alt={product.name} />

      <div className="product-details-info">
        <h1>{product.name}</h1>

        <p className="product-details-price">
          {Number(product.price).toFixed(3)} {product.currency}
        </p>

        <p>{product.description}</p>
        <button
        type="button"
        className="details-add-button"
        onClick={() => addToCart(product)}
        >
        Add to Cart
      </button>
      </div>
    </main>
  );
}