import { useCart } from "../../context/CartContext";

export default function CartItem({ item }) {
  const { cart, addToCart, decreaseQuantity } = useCart();

  return (
    <div className="cart-items">
      {cart.map((item) => (
        <article className="cart-item" key={item.sku}>
          <img src={item.image_url} alt={item.name} />

          <div className="cart-item-info">
            <h2>{item.name}</h2>

            <p>
              {Number(item.price).toFixed(3)} {item.currency}
            </p>

            <div className="cart-quantity">
              <button
                type="button"
                onClick={() => decreaseQuantity(item.sku)}
                aria-label={`Decrease quantity of ${item.name}`}
              >
                −
              </button>

              <span>{item.quantity}</span>

              <button
                type="button"
                onClick={() => addToCart(item)}
                aria-label={`Increase quantity of ${item.name}`}
              >
                +
              </button>
            </div>
          </div>

          <strong className="cart-item-total">
            {(Number(item.price) * item.quantity).toFixed(3)}{" "}
            {item.currency}
          </strong>
        </article>
      ))}
    </div>
  );
}