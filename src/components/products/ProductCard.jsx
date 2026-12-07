import { Link } from "react-router-dom";
import { LuPlus, LuMinus } from "react-icons/lu";
import { useCart } from "../../context/CartContext";
export default function ProductCard({ product }) {
    const { addToCart, cart, decreaseQuantity } = useCart();

   const quantity =
    cart.find((item) => item.sku === product.sku)?.quantity ?? 0;
    return(
        <article className="product-card">
            <Link to={`/products/${product.slug}`}  className="product-details-link">
                <img src={product.image_url}
                alt={product.name}
                loading="lazy"
                />
                <h3>{product.name}</h3>
            </Link>
            
            <div className="product-card-bottom">
                <p>
                    {Number(product.price).toFixed(3)}
                    {product.currency}
                </p>
           <div className="product-quantity-controls">
               {quantity > 0 && (
                <>
                <button
                    type="button"
                    className="product-minus-button"
                    onClick={() => decreaseQuantity(product.sku)}
                    aria-label={`Decrease quantity of ${product.name}`}
                >
                    <LuMinus aria-hidden="true" />
                </button>

                <span role="status" aria-label={`${quantity} in cart`}>
                    {quantity}
                </span>
                </>
            )}

            <button
                type="button"
                className="product-add-button"
                onClick={() => addToCart(product)}
                aria-label={`Add ${product.name} to cart`}
            >
                <LuPlus aria-hidden="true" />
            </button>
            </div>
                
            </div>
          
        </article>
    )
}