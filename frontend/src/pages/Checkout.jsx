
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Leaf
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { createOrder } from "../services/api";

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    postal_code: "",
    notes: ""
  });

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  if (!items.length) {
    return (
      <main className="checkout-empty">
        <PackageCheck size={42} />
        <h2>Your bag is waiting.</h2>
        <p>Discover something thoughtful for your everyday wellness.</p>
        <Link to="/shop" className="checkout-primary-btn">
          Explore the collection <ArrowRight size={17} />
        </Link>
      </main>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      const order = await createOrder({
        ...form,
        items: items.map((i) => ({
          product_id: i.id,
          quantity: i.quantity
        }))
      });

      clear();
      navigate("/order-success", { state: { order } });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="checkout-redesign">

      <div className="checkout-topbar">
        <Link to="/cart" className="checkout-back">
          <ArrowLeft size={17} />
          Back to bag
        </Link>

        <div className="checkout-secure">
          <LockKeyhole size={15} />
          Secure checkout
        </div>
      </div>

      <section className="checkout-heading">
        <span className="checkout-eyebrow">
          <Leaf size={14} />
          A LITTLE CLOSER TO GOODNESS
        </span>

        <h1>
          Your details,<br />
          <em>your delivery.</em>
        </h1>

        <p>
          Just a few details and we'll take care of the rest.
        </p>

        <div className="checkout-progress">
          <span className="progress-active">01</span>
          <span className="progress-line" />
          <span>02</span>
          <span className="progress-line" />
          <span>03</span>
        </div>

        <div className="checkout-progress-labels">
          <span>Delivery</span>
          <span>Confirmation</span>
          <span>Complete</span>
        </div>
      </section>

      <section className="checkout-main-layout">

        <form className="checkout-redesign-form" onSubmit={submit}>

          <div className="checkout-section-heading">
            <div className="checkout-section-icon">
              <MapPin size={19} />
            </div>
            <div>
              <span>STEP 01</span>
              <h2>Delivery information</h2>
              <p>Where should we send your order?</p>
            </div>
          </div>

          <div className="checkout-fields">

            <label className="checkout-field full">
              <span>Full name *</span>
              <input
                required
                name="customer_name"
                value={form.customer_name}
                onChange={change}
                placeholder="Enter your full name"
              />
            </label>

            <label className="checkout-field">
              <span>Mobile number *</span>
              <input
                required
                name="phone"
                type="tel"
                pattern="[+0-9 ()-]{10,18}"
                value={form.phone}
                onChange={change}
                placeholder="+91 98765 43210"
              />
            </label>

            <label className="checkout-field">
              <span>Email address <small>Optional</small></span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={change}
                placeholder="you@example.com"
              />
            </label>

            <label className="checkout-field full">
              <span>Complete address *</span>
              <textarea
                required
                name="address"
                rows="3"
                value={form.address}
                onChange={change}
                placeholder="House / flat number, street, area..."
              />
            </label>

            <label className="checkout-field">
              <span>City *</span>
              <input
                required
                name="city"
                value={form.city}
                onChange={change}
                placeholder="Your city"
              />
            </label>

            <label className="checkout-field">
              <span>State *</span>
              <input
                required
                name="state"
                value={form.state}
                onChange={change}
                placeholder="Your state"
              />
            </label>

            <label className="checkout-field full">
              <span>PIN code *</span>
              <input
                required
                name="postal_code"
                inputMode="numeric"
                pattern="[0-9]{6}"
                value={form.postal_code}
                onChange={change}
                placeholder="Enter 6-digit PIN code"
              />
            </label>

            <label className="checkout-field full">
              <span>Order instructions <small>Optional</small></span>
              <textarea
                name="notes"
                rows="2"
                value={form.notes}
                onChange={change}
                placeholder="Any special delivery instructions?"
              />
            </label>

          </div>

          <div className="checkout-payment-info">
            <div className="checkout-payment-icon">
              <LockKeyhole size={19} />
            </div>
            <div>
              <strong>Payment on confirmation</strong>
              <p>
                Your order request will be recorded.
                Our store team will confirm the order and payment details.
              </p>
            </div>
          </div>

          {error && (
            <div className="checkout-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="checkout-primary-btn checkout-submit"
            disabled={busy}
          >
            {busy ? "Submitting your order..." : "Place order request"}
            {!busy && <ArrowRight size={18} />}
          </button>

          <div className="checkout-trust">
            <ShieldCheck size={16} />
            Your information is used to process your order.
          </div>

        </form>

        <aside className="checkout-redesign-summary">

          <div className="checkout-summary-header">
            <div>
              <span>YOUR SELECTION</span>
              <h2>Order summary</h2>
            </div>
            <span className="checkout-item-count">
              {items.length} items
            </span>
          </div>

          <div className="checkout-summary-products">
            {items.map((item) => (
              <div className="checkout-summary-product" key={item.id}>
                <div className="checkout-summary-product-image">
                  {(item.image_url || item.image) ? (
                    <img
                      src={item.image_url || item.image}
                      alt={item.title}
                    />
                  ) : (
                    <Leaf size={22} />
                  )}
                  <span>{item.quantity}</span>
                </div>

                <div className="checkout-summary-product-info">
                  <h3>{item.title}</h3>
                  <span>Quantity: {item.quantity}</span>
                </div>

                <strong>
                  ₹{(
                    Number(item.price) * item.quantity
                  ).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}
          </div>

          <div className="checkout-summary-calculation">
            <div>
              <span>Subtotal</span>
              <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
            </div>

            <div>
              <span>Shipping</span>
              <span className="checkout-shipping-note">
                Confirmed by store
              </span>
            </div>

            <div className="checkout-summary-total">
              <span>Total</span>
              <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
            </div>
          </div>

          <div className="checkout-summary-footer">
            <Leaf size={18} />
            <p>
              Thoughtfully selected. Carefully packed.
              Made for your everyday wellness.
            </p>
          </div>

        </aside>

      </section>

    </main>
  );
}
