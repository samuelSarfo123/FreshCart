import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import OrderSummary from "../components/cart/OrderSummary";
import DeliveryMap from "../pages/DeliveryMap";
import TestPaymentPanel from "../pages/TestPaymentPanel";
const DELIVERY_FEE = 1;
const ORDERS_KEY = "freshcart-orders";

const initialAddress = {
  name: "",
  phone: "",
  area: "",
  block: "",
  street: "",
  building: "",
  apartment: "",
  instructions: "",
};

const translations = {
 
  en: {
    back: "Back to cart",
    eyebrow: "CHECKOUT",
    title: "Complete your order",
    subtitle: "Review your details and choose a payment method.",

    demo: "Before you continue",
    demoNote:
      "This checkout does not process payments or arrange deliveries.",

    delivery: "Delivery details",
    payment: "Payment method",
    optional: "Optional",

    fields: {
      name: "Full name",
      phone: "Kuwait phone number",
      area: "Area",
      block: "Block",
      street: "Street",
      building: "Building / house",
      apartment: "Apartment / floor",
      instructions: "Delivery instructions",
    },

    areaPlaceholder: "e.g. Salmiya",
    instructionsPlaceholder:
      "Add a landmark or instructions for finding the entrance.",

    card: "Debit or credit card",
    cash: "Cash on delivery",
    knetNote: "Select a bank to continue.",
    cardNote: "Review the selected card.",
    cashNote: "Payment preference: cash on delivery.",

    place: "Save order",
    processing: "Saving your order...",
    storage: "Your order details are saved on this device.",
    confirmed: "ORDER SAVED",
    thanks: "Thank you for choosing FreshCart",
    reference: "Order reference",
    address: "Delivery address",
    total: "Order total",
    noPayment: "No payment has been collected or delivery scheduled.",

    continue: "Continue shopping",
    empty: "Your cart is empty",
    emptyNote: "Explore our products and add your everyday essentials.",
    start: "Browse products",

    errors: {
      location: "Select a delivery pin on the map.",
      required: "Complete all required delivery details.",
      bank: "Select a bank to continue.",
      declined:
        "Payment could not be completed. Your items remain in your cart.",
      phone:
        "Enter an 8-digit phone number, optionally preceded by +965.",
      items:
        "Some items have invalid prices or quantities. Review your cart.",
      saved:
        "We couldn't read your saved orders. Your cart has not changed.",
      failed:
        "We couldn't save your order. Your items remain in your cart. Please try again.",
    },
  },

  ar: {
    back: "العودة إلى السلة",
    eyebrow: "إتمام الطلب",
    title: "أكمل طلبك",
    subtitle: "راجع بياناتك واختر طريقة الدفع.",

    demo: "قبل المتابعة",
    demoNote:
      "لا تُعالج هذه الصفحة المدفوعات ولا تُرتّب عمليات التوصيل.",

    delivery: "تفاصيل التوصيل",
    payment: "طريقة الدفع",
    optional: "اختياري",

    fields: {
      name: "الاسم الكامل",
      phone: "رقم الهاتف في الكويت",
      area: "المنطقة",
      block: "القطعة",
      street: "الشارع",
      building: "المبنى / المنزل",
      apartment: "الشقة / الطابق",
      instructions: "تعليمات التوصيل",
    },

    areaPlaceholder: "مثال: السالمية",
    instructionsPlaceholder:
      "أضف معلمًا قريبًا أو تعليمات للوصول إلى المدخل.",

    card: "بطاقة خصم أو ائتمان",
    cash: "الدفع نقدًا عند الاستلام",
    knetNote: "اختر البنك للمتابعة.",
    cardNote: "راجع البطاقة المحددة.",
    cashNote: "طريقة الدفع المفضلة: نقدًا عند الاستلام.",

    place: "حفظ الطلب",
    processing: "جارٍ حفظ طلبك...",
    storage: "تُحفظ تفاصيل طلبك على هذا الجهاز.",
    confirmed: "تم حفظ الطلب",
    thanks: "شكرًا لاختيارك فريش كارت",
    reference: "رقم الطلب",
    address: "عنوان التوصيل",
    total: "إجمالي الطلب",
    noPayment: "لم يتم تحصيل أي مبلغ أو جدولة توصيل.",

    continue: "متابعة التسوق",
    empty: "سلتك فارغة",
    emptyNote: "تصفح منتجاتنا وأضف احتياجاتك اليومية.",
    start: "تصفح المنتجات",

    errors: {
      location: "حدد موقع التوصيل على الخريطة.",
      required: "أكمل جميع تفاصيل التوصيل المطلوبة.",
      bank: "اختر البنك للمتابعة.",
      declined:
        "تعذر إتمام الدفع. ما زالت منتجاتك محفوظة في السلة.",
      phone:
        "أدخل رقم هاتف من ٨ أرقام، مع رمز ‎+965 اختياريًا.",
      items:
        "بعض المنتجات تحتوي على أسعار أو كميات غير صالحة. راجع السلة.",
      saved:
        "تعذرت قراءة الطلبات المحفوظة. لم تتغير سلتك.",
      failed:
        "تعذر حفظ طلبك. ما زالت منتجاتك في السلة. يرجى المحاولة مرة أخرى.",
    },
  },
}
export default function CheckOutPage() {
  const { cart, clearCart } = useCart();

  const [language, setLanguage] = useState("en");
  const [address, setAddress] = useState(initialAddress);
  const [paymentMethod, setPaymentMethod] = useState("knet");
  const [deliveryLocation, setDeliveryLocation] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorKey, setErrorKey] = useState("");
  const [order, setOrder] = useState(null);
  const [sampleBank, setSampleBank] = useState("");
 
  const submittingRef = useRef(false);
  const text = translations[language];
  const isArabic = language === "ar";

  const deliveryFields = [
    "name",
    "phone",
    "area",
    "block",
    "street",
    "building",
    "apartment",
  ];

  function updateAddress(event) {
    const { name, value } = event.target;

    setAddress((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function placeDemoOrder(event) {
    event.preventDefault();

    if (submittingRef.current || cart.length === 0) return;

    submittingRef.current = true;
    setSubmitting(true);
    setErrorKey("");

    try {
      if (!deliveryLocation) {
        throw new Error("location");
      }

      const cleanAddress = Object.fromEntries(
        Object.entries(address).map(([key, value]) => [
          key,
          value.trim(),
        ])
      );

      const requiredFields = [
        "name", "phone", "area", "block", "street", "building",
      ];

      if (requiredFields.some((field) => !cleanAddress[field])) {
        throw new Error("required");
      }

      // Accept Arabic numerals as well as English numerals.
      const phone = cleanAddress.phone
        .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
        .replace(/[\s-]/g, "");

      if (!/^(?:\+965)?[0-9]{8}$/.test(phone)) {
        throw new Error("phone");
      }

      const validItems = cart.every(
        (item) =>
          item.currency === "KWD" &&
          Number.isFinite(Number(item.price)) &&
          Number(item.price) >= 0 &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0
      );

      if (!validItems) throw new Error("items");
      if (paymentMethod === "knet" && !sampleBank) {
        throw new Error("bank");
        }

      const subtotalFils = cart.reduce(
        (total, item) =>
          total + Math.round(Number(item.price) * 1000) * item.quantity,
        0
      );

      const newOrder = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        address: { ...cleanAddress, phone },
        deliveryLocation: { ...deliveryLocation },
        items: cart.map((item) => ({ ...item })),
        subtotal: subtotalFils / 1000,
        deliveryFee: DELIVERY_FEE,
        total: (subtotalFils + DELIVERY_FEE * 1000) / 1000,
        currency: "KWD",
        paymentMethod,
        paymentStatus:
          paymentMethod === "cash" ? "pay_on_delivery" : "paid",
        status: "confirmed",
        isDemo: true,
      };

     

      const existingOrders = JSON.parse(
        localStorage.getItem(ORDERS_KEY) || "[]"
      );

      if (!Array.isArray(existingOrders)) {
        throw new Error("saved");
      }

      localStorage.setItem(
        ORDERS_KEY,
        JSON.stringify([newOrder, ...existingOrders])
      );

      setOrder(newOrder);
      clearCart();
    } catch (error) {
         console.error("Checkout failed:", error);
      const key = error instanceof Error ? error.message : "failed";

      setErrorKey(
        Object.prototype.hasOwnProperty.call(
          translations.en.errors,
          key
        )
          ? key
          : "failed"
      );
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  const languageSelector = (
    <label className="checkout-language">
      <span>Language / اللغة</span>
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        disabled={submitting}
      >
        <option value="en">English</option>
        <option value="ar">العربية</option>
      </select>
    </label>
  );

  return (
    <main
      className="checkout-page"
      lang={language}
      dir={isArabic ? "rtl" : "ltr"}
    >
      {languageSelector}

      {order ? (
        <section className="checkout-confirmation">
          <span className="confirmation-check" aria-hidden="true">
            ✓
          </span>

          <p className="checkout-eyebrow">{text.confirmed}</p>
          <h1>{text.thanks}</h1>

          <p>
            {text.reference}:{" "}
            <strong>
              <bdi>{order.id.slice(0, 8).toUpperCase()}</bdi>
            </strong>
          </p>

          <div className="confirmation-details">
            <p>
              <strong>{text.address}</strong>
              <br />
              {order.address.area}
              <br />
              {text.fields.block}: {order.address.block}
              <br />
              {text.fields.street}: {order.address.street}
              <br />
              {text.fields.building}: {order.address.building}
            </p>

            <p>
              <strong>{text.total}</strong>
              <br />
              <bdi>{order.total.toFixed(3)} KWD</bdi>
            </p>
          </div>

          <p>{text.noPayment}</p>

          <Link to="/products" className="checkout-primary">
            {text.continue}
          </Link>
        </section>
      ) : cart.length === 0 ? (
        <section className="checkout-confirmation">
          <h1>{text.empty}</h1>
          <p>{text.emptyNote}</p>
          <Link to="/products" className="checkout-primary">
            {text.start}
          </Link>
        </section>
      ) : (
        <>
          <Link to="/cart" className="checkout-back">
            {isArabic ? "→" : "←"} {text.back}
          </Link>

          <header className="checkout-heading">
            <p className="checkout-eyebrow">{text.eyebrow}</p>
            <h1>{text.title}</h1>
            <p>{text.subtitle}</p>
          </header>

          <div className="checkout-demo-note">
            <strong>{text.demo}</strong>
            <span>{text.demoNote}</span>
          </div>

          <div className="checkout-layout">
            <form onSubmit={placeDemoOrder}>
              <fieldset
                className="checkout-panel"
                disabled={submitting}
              >
                <legend>{text.delivery}</legend>

                <div className="checkout-fields">
                  {deliveryFields.map((name) => (
                    <label key={name}>
                      <span>
                        {text.fields[name]}
                        {name === "apartment" && (
                          <small className="checkout-optional">
                            {" "}{text.optional}
                          </small>
                        )}
                      </span>

                      <input
                        name={name}
                        type={name === "phone" ? "tel" : "text"}
                        dir={name === "phone" ? "ltr" : undefined}
                        autoComplete={
                          name === "name"
                            ? "name"
                            : name === "phone"
                              ? "tel"
                              : undefined
                        }
                        placeholder={
                          name === "phone"
                            ? "+965 12345678"
                            : name === "area"
                              ? text.areaPlaceholder
                              : undefined
                        }
                        value={address[name]}
                        onChange={updateAddress}
                        required={name !== "apartment"}
                        maxLength={name === "phone" ? 20 : 120}
                      />
                    </label>
                  ))}

                  <label className="checkout-full-width">
                    <span>
                      {text.fields.instructions}
                      <small className="checkout-optional">
                        {" "}{text.optional}
                      </small>
                    </span>

                    <textarea
                      name="instructions"
                      rows={3}
                      maxLength={500}
                      placeholder={text.instructionsPlaceholder}
                      value={address.instructions}
                      onChange={updateAddress}
                    />
                  </label>
                </div>
              </fieldset>

              <div dir="ltr">
                <DeliveryMap
                  position={deliveryLocation}
                  onChange={setDeliveryLocation}
                />
              </div>

              <fieldset
                className="checkout-panel"
                disabled={submitting}
              >
                <legend>{text.payment}</legend>
                   {paymentMethod !== "cash" && (
                    <TestPaymentPanel
                    method={paymentMethod}
                    language={language}
                    bank={sampleBank}
                    onBankChange={setSampleBank}
                    />
                )}
                {[
                  {
                    value: "knet",
                    title: "KNET",
                    description: text.knetNote,
                  },
                  {
                    value: "card",
                    title: text.card,
                    description: text.cardNote,
                  },
                  {
                    value: "cash",
                    title: text.cash,
                    description: text.cashNote,
                  },
                ].map((method) => (
                  <label
                    className="checkout-payment"
                    key={method.value}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.value}
                      checked={paymentMethod === method.value}
                      onChange={(event) =>
                        setPaymentMethod(event.target.value)
                      }
                    />

                    <span>
                      <strong>{method.title}</strong>
                      <small>{method.description}</small>
                    </span>
                  </label>
                ))}
              </fieldset>

              {errorKey && (
                <p className="checkout-error" role="alert">
                  {text.errors[errorKey]}
                </p>
              )}

              <button
                type="submit"
                className="checkout-primary checkout-place-order"
                disabled={submitting}
              >
               {submitting
                ? isArabic
                    ? "جارٍ معالجة الطلب..."
                    : "Processing your order..."
                : paymentMethod === "cash"
                    ? isArabic
                    ? "حفظ الطلب"
                    : "Save order"
                    : isArabic
                    ? "المتابعة للدفع"
                    : "Continue to payment"}
              </button>

              <p className="checkout-storage-note">
                {text.storage}
              </p>
            </form>

            <OrderSummary deliveryFee={DELIVERY_FEE} />
          </div>
        </>
      )}
    </main>
  );
}