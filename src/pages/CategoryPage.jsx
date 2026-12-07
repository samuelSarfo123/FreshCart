import { useEffect, useState } from "react";
import { supabase } from "../config/SupabaseClient";
import { Link } from "react-router-dom";
export default function CategoryPage() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
     async function loadCategories() {   
      try{
        const { data, error } =await supabase
        .from("categories")
        .select("id, name, slug, image_url")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        if (error) throw error;

        setCategories(data || []);
      }catch (error) {
        setError(error.message);
      } finally {
        setLoading(false)
      }

     }
     loadCategories();
    }, [])

    return (
        <section className="categories-section">
            <h2>shop by category</h2>
           {loading && (
            <div className="categories-loading" role="status">
                <span className="loading-spinner" aria-hidden="true" />
                <p>Loading categories...</p>
            </div>
         )}

            {!loading && error && (
            <p role="alert">Could not load categories: {error}</p>
            )}

             <div className="categories-grid">
                {categories.map((category) =>(
                <Link to={`/products?category=${encodeURIComponent(category.slug)}`}
                    className="category-card" 
                    key={category.id}>
                    <img src={category.image_url} 
                    alt={category.name}
                    loading="lazy" 
                  />
                    <h3>{category.name}</h3>
                </Link>
                ))}

             </div>
        </section>
    )
    
}
