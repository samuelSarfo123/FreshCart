import React from 'react'
import "./Pages.css"
import { useSearchParams } from "react-router-dom";
import { LuStore } from "react-icons/lu";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import fruitsvegsImage from "../assets/images/fruits-vegs.png"
import appleImage from "../assets/images/apple-icon.png"
import snacksImage from "../assets/images/snacks.png"
import dairyImage from "../assets/images/Dairys.png"
import CategoryPage from "./CategoryPage";
import ProductSection from "../components/products/ProductSection";
import { Link } from "react-router-dom";
export default function HomePage(){
   const [searchParams, setSearchParams] = useSearchParams();
   const selectedCategory = searchParams.get("category") ?? "";

   function selectCategory(slug) {
   setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.set("category", slug);
      return next;
   }, { preventScrollReset: true });
   }

   function clearCategory() {
   setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.delete("category");
      return next;
   }, { preventScrollReset: true });
   }
    return (
             <div className="hero-section">
             <div className="product-filter">
               <button
                  type="button"
                  className="filter-button"
                  onClick={clearCategory}
                  aria-pressed={!selectedCategory}
               >
                  <LuStore aria-hidden="true" className="home-icon" />
                  <span>Home</span>
               </button>

               <button
               type="button"
               className="filter-button"
               onClick={() => selectCategory("fruits-veg")}
               aria-pressed={selectedCategory === "fruits-veg"}
               >
               <img src={fruitsvegsImage} alt="" className="filter-icon" />
               <span>Fruits & Veg</span>
               </button>

               <button
                  type="button"
                  className="filter-button"
                  onClick={() => selectCategory("apple")}
                  aria-pressed={selectedCategory === "apple"}
               >
                  <img src={appleImage} alt="" className="filter-icon" />
                  <span>Apple</span>
               </button>

               <button
                  type="button"
                  className="filter-button"
                  onClick={() => selectCategory("salty-snacks")}
                  aria-pressed={selectedCategory === "salty-snacks"}
               >
                  <img src={snacksImage} alt="" className="filter-icon" />
                  <span>Snacks</span>
               </button>

               <button
                  type="button"
                  className="filter-button"
                  onClick={() => selectCategory("dairy-eggs")}
                  aria-pressed={selectedCategory === "dairy-eggs"}
               >
                  <img src={dairyImage} alt="" className="filter-icon" />
                  <span>Dairy & Eggs</span>
               </button>

               {selectedCategory && (
                  <button
                     type="button"
                     className="clear-filter"
                     onClick={clearCategory}
                  >
                     Clear Filter
                  </button>
               )}
               </div>
            
              
              <div className="hero-content">
                <h1>Fresh Groceries, delivered.</h1>
                <p>everyday essentials, farm-fresh produce <br />and your favorite brands-at your doorstep.</p>
                <Link to="/products" className="hero-button">
                  Shop Now <FaRegArrowAltCircleRight className="arrow-icon"/> 
                </Link>
              </div>


               {selectedCategory ? (
               <ProductSection
                  key={selectedCategory}
                  title={
                     {
                     "fruits-veg": "Fruits & Vegetables",
                     apple: "Apple Products",
                     "salty-snacks": "Salty Snacks",
                     "dairy-eggs": "Dairy & Eggs",
                     }[selectedCategory] ?? "Products"
                  }
                  categorySlug={selectedCategory}
                  includeChildren
                  theme={selectedCategory === "apple" ? "apple" : "green"}
               />
               ) : (
               <>
                  <CategoryPage />

                  <ProductSection
                     title="Featured Apple Products"
                     categorySlug="apple"
                     includeChildren
                     theme="apple"
                  />

                  <ProductSection
                     title="Sip & Chill"
                     categorySlug="beverages-soft-drinks"
                     parentSlug="beverages"
                     theme="blue"
                  />

                  <ProductSection
                     title="Time for a Treat"
                     categorySlug="sweet-snacks-chocolate"
                     parentSlug="sweet-snacks"
                     theme="pink"
                  />

                  <ProductSection
                     title="Crunch Cravings"
                     categorySlug="sweet-snacks-biscuits-cakes"
                     parentSlug="sweet-snacks"
                     theme="cream"
                  />

                  <ProductSection
                     title="Frozen Treats"
                     categorySlug="ice-cream"
                     includeChildren
                     theme="purple"
                  />

                  <ProductSection
                  title="Fresh Seasonal Fruits"
                  categorySlug="fruits-veg-fruits"
                  parentSlug="fruit-vegetables"
                  theme="green"
                  />
               </>
          )}
      </div>
   );
}

