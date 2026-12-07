import { useCart } from "../../context/CartContext";

export default function OrderSummary({ deliveryFee = 0 }) {
  const { cart, cartCount } = useCart();

  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  return (
    <aside className="order-summary">
      <h2>Order summary</h2>
      <p className="summary-item-count">{cartCount} items in your cart</p>

      <div className="summary-products">
        {cart.map((item) => (
          <div className="summary-product" key={item.sku}>
            <img src={item.image_url} alt="" />

            <div>
              <p>{item.name}</p>
              <span>Quantity: {item.quantity}</span>
            </div>

            <strong>
              {(Number(item.price) * item.quantity).toFixed(3)}
              <small>KWD</small>
            </strong>
          </div>
        ))}
      </div>

      <dl className="summary-totals">
        <div>
          <dt>Subtotal</dt>
          <dd>{subtotal.toFixed(3)} KWD</dd>
        </div>

        <div>
          <dt>Delivery</dt>
          <dd>
            {deliveryFee > 0
              ? `${deliveryFee.toFixed(3)} KWD`
              : "Calculated at checkout"}
          </dd>
        </div>

        <div className="summary-total">
          <dt>{deliveryFee > 0 ? "Total" : "Items total"}</dt>
          <dd>{(subtotal + deliveryFee).toFixed(3)} KWD</dd>
        </div>
      </dl>
    </aside>
  );
}