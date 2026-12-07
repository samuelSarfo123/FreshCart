import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../components/cart/CartItem";
import OrderSummary from "../components/cart/OrderSummary";
import { FaCartPlus } from "react-icons/fa6";
export default function CartPage() {
  const { cart } = useCart();

  return (
   <main className="cart-page">
  {cart.length === 0 ? (
    <div className="cart-empty">
      <div className="cart-empty-icon">
        <FaCartPlus aria-hidden="true" />
      </div>

      <h1>Your cart is waiting</h1>
      <p>Add your favorite essentials and start your next order.</p>

      <Link to="/products" className="cart-shop-link">
        Start Shopping
      </Link>
    </div>
  ) : (
    <>
      <h1>Your Cart</h1>
      <div className="cart-layout">
      <CartItem />

      <div>
        <OrderSummary />

        <Link to="/checkout" className="checkout-primary">
          Proceed to checkout
        </Link>
      </div>
    </div>
    </>
  )}
</main>
  );
}