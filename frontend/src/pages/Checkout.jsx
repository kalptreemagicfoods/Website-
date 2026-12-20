
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Leaf,
  Truck,
  ShoppingBag,
  Check
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { createOrder } from "../services/api";

const checkoutCSS = `
.kt-page,
.kt-page * {
  box-sizing: border-box;
}

.kt-page {
  --kt-green: #173d2b;
  --kt-dark: #10291d;
  --kt-muted: #7b8278;
  --kt-line: #e6e9e1;
  --kt-bg: #f7f8f4;
  width: 100%;
  min-height: 100vh;
  padding: 30px 6%;
  background: var(--kt-bg);
  color: var(--kt-dark);
  font-family: inherit;
}

.kt-page a {
  text-decoration: none;
}

.kt-page button,
.kt-page input,
.kt-page textarea {
  font-family: inherit;
}

.kt-topbar {
  max-width: 1240px;
  margin: auto;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--kt-line);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.kt-back {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--kt-dark) !important;
  font-size: 13px;
  font-weight: 600;
  transition: .25s;
}

.kt-back:hover {
  color: #79936d !important;
}

.kt-secure {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: var(--kt-muted);
  letter-spacing: .04em;
}

.kt-heading {
  max-width: 1240px;
  margin: 64px auto 45px;
}

.kt-eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #718b66;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .17em;
}

.kt-heading h1 {
  margin: 19px 0 14px;
  font-family: Georgia, serif;
  font-size: clamp(43px, 5.5vw, 72px);
  font-weight: 400;
  line-height: 1.08;
  letter-spacing: -.045em;
  color: var(--kt-dark);
}

.kt-heading h1 em {
  color: #7b966e;
  font-weight: 400;
}

.kt-heading > p {
  margin: 0;
  color: var(--kt-muted);
  font-size: 13px;
  line-height: 1.8;
}

.kt-progress {
  display: flex;
  align-items: center;
  gap: 13px;
  max-width: 430px;
  margin-top: 36px;
}

.kt-progress-step {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 7px;
  flex-shrink: 0;
  color: #a2a79e;
}

.kt-progress-step > span {
  width: 34px;
  height: 34px;
  border: 1px solid #d9ded5;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 10px;
}

.kt-progress-step.active > span {
  background: var(--kt-green);
  color: white;
  border-color: var(--kt-green);
}

.kt-progress-step small {
  font-size: 10px;
}

.kt-progress-line {
  flex: 1;
  height: 1px;
  background: #dfe3db;
  margin-top: -18px;
}

.kt-layout {
  max-width: 1240px;
  margin: auto;
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(320px, .85fr);
  gap: 30px;
  align-items: start;
}

.kt-form {
  width: 100%;
  min-width: 0;
}

.kt-card {
  width: 100%;
  padding: 35px;
  background: #fff;
  border: 1px solid var(--kt-line);
  border-radius: 5px;
}

.kt-card-heading {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 26px;
  border-bottom: 1px solid #eff0eb;
}

.kt-heading-icon {
  width: 49px;
  height: 49px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  background: #edf2e9;
  color: var(--kt-green);
  border-radius: 50%;
}

.kt-card-heading span {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: .15em;
  color: #819175;
}

.kt-card-heading h2 {
  margin: 5px 0;
  font-family: Georgia, serif;
  font-size: 25px;
  font-weight: 400;
  color: var(--kt-dark);
}

.kt-card-heading p {
  margin: 0;
  color: var(--kt-muted);
  font-size: 11px;
}

.kt-fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 23px 18px;
  padding-top: 28px;
}

.kt-field {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.kt-field.full {
  grid-column: 1 / -1;
}

.kt-field > span {
  color: #293b2e;
  font-size: 11px;
  font-weight: 650;
}

.kt-field > span b {
  color: #a05b49;
}

.kt-field > span small {
  margin-left: 5px;
  color: #999e94;
  font-size: 10px;
  font-weight: 400;
}

.kt-page .kt-field input,
.kt-page .kt-field textarea {
  display: block;
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 13px 15px;
  border: 1px solid #e4e8df;
  border-radius: 3px;
  background: #fbfcf9;
  color: #203529;
  font-size: 12px;
  outline: none;
  box-shadow: none;
  transition: border-color .2s, background .2s, box-shadow .2s;
}

.kt-page .kt-field input {
  height: 49px;
}

.kt-page .kt-field textarea {
  min-height: 90px;
  resize: vertical;
  line-height: 1.6;
}

.kt-page .kt-field input::placeholder,
.kt-page .kt-field textarea::placeholder {
  color: #aeb3a9;
  opacity: 1;
}

.kt-page .kt-field input:focus,
.kt-page .kt-field textarea:focus {
  border-color: #829b76;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(129,154,117,.11);
}

.kt-payment-card {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-top: 18px;
  padding: 20px;
  border: 1px solid #e1e9dc;
  background: #edf2e9;
  border-radius: 4px;
}

.kt-payment-icon {
  flex-shrink: 0;
  color: var(--kt-green);
}

.kt-payment-card strong {
  display: block;
  color: var(--kt-green);
  font-size: 12px;
}

.kt-payment-card p {
  margin: 6px 0 0;
  color: #687767;
  font-size: 11px;
  line-height: 1.7;
}

.kt-page .kt-submit {
  width: 100%;
  min-height: 55px;
  margin-top: 20px;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 13px;
  border: 1px solid var(--kt-green);
  border-radius: 3px;
  background: var(--kt-green);
  color: #fff;
  font-size: 12px;
  font-weight: 650;
  cursor: pointer;
  transition: .25s;
}

.kt-page .kt-submit:hover:not(:disabled) {
  background: #285039;
  transform: translateY(-2px);
}

.kt-page .kt-submit:disabled {
  opacity: .6;
  cursor: not-allowed;
}

.kt-error {
  padding: 14px;
  margin-top: 15px;
  border: 1px solid #f1d3ce;
  border-radius: 3px;
  background: #fff0ee;
  color: #a13f3b;
  font-size: 12px;
}

.kt-privacy {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
  color: #8b9186;
  font-size: 10px;
  text-align: center;
}

.kt-summary {
  position: sticky;
  top: 25px;
  min-width: 0;
  padding: 28px;
  border: 1px solid var(--kt-line);
  border-radius: 5px;
  background: #fff;
}

.kt-summary-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 22px;
  border-bottom: 1px solid #eff0eb;
}

.kt-summary-head > div:first-child > span {
  color: #829077;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: .15em;
}

.kt-summary-head h2 {
  margin: 6px 0 0;
  font-family: Georgia, serif;
  font-size: 24px;
  font-weight: 400;
  color: var(--kt-dark);
}

.kt-count {
  padding: 8px 11px;
  border-radius: 3px;
  background: #f0f3ec;
  color: #5f7856;
  font-size: 10px;
  white-space: nowrap;
}

.kt-products {
  padding: 5px 0;
}

.kt-product {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 17px 0;
  border-bottom: 1px solid #eff0eb;
}

.kt-product-image {
  position: relative;
  width: 65px;
  height: 70px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  background: #f3f5ef;
  color: #809177;
}

.kt-product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.kt-product-image > span {
  position: absolute;
  top: -7px;
  right: -7px;
  width: 20px;
  height: 20px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--kt-green);
  color: #fff;
  font-size: 9px;
}

.kt-product-info {
  flex: 1;
  min-width: 0;
}

.kt-product-info h3 {
  margin: 0 0 6px;
  color: #293b2e;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
}

.kt-product-info span {
  color: #92988d;
  font-size: 10px;
}

.kt-product > strong {
  color: var(--kt-dark);
  font-size: 12px;
  white-space: nowrap;
}

.kt-calculation {
  padding-top: 17px;
}

.kt-calculation > div {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 17px;
  color: #81877e;
  font-size: 11px;
}

.kt-calculation > div strong {
  color: #263b2c;
  font-size: 12px;
}

.kt-shipping {
  color: #718768;
  font-size: 10px;
  text-align: right;
}

.kt-calculation .kt-total {
  padding-top: 20px;
  margin-top: 5px;
  border-top: 1px solid #e9ebe5;
  color: var(--kt-dark);
  font-size: 14px;
}

.kt-calculation .kt-total strong {
  font-family: Georgia, serif;
  font-size: 26px;
  font-weight: 400;
}

.kt-delivery-note {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-top: 10px;
  padding: 16px;
  background: #f5f7f1;
  color: #69805e;
}

.kt-delivery-note svg {
  flex-shrink: 0;
}

.kt-delivery-note strong {
  color: #405a3b;
  font-size: 11px;
}

.kt-delivery-note p {
  margin: 5px 0 0;
  color: #838c7c;
  font-size: 10px;
  line-height: 1.6;
}

.kt-summary-bottom {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
  color: #829077;
  font-size: 10px;
  text-align: center;
}

.kt-empty {
  min-height: 70vh;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #f7f8f4;
  color: var(--kt-dark);
  text-align: center;
}

.kt-empty-icon {
  width: 75px;
  height: 75px;
  display: grid;
  place-items: center;
  margin-bottom: 22px;
  border-radius: 50%;
  background: #e9efe5;
}

.kt-empty h2 {
  margin: 14px 0 8px;
  font-family: Georgia, serif;
  font-size: 34px;
  font-weight: 400;
}

.kt-empty p {
  margin: 0 0 25px;
  color: #81877e;
  font-size: 13px;
}

.kt-empty .kt-empty-btn {
  min-height: 50px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0 22px;
  background: var(--kt-green);
  color: white;
  font-size: 12px;
}

@media (max-width: 1000px) {
  .kt-page {
    padding-left: 4%;
    padding-right: 4%;
  }

  .kt-layout {
    grid-template-columns: minmax(0, 1.2fr) minmax(280px, .8fr);
    gap: 20px;
  }

  .kt-card {
    padding: 25px;
  }

  .kt-summary {
    padding: 22px;
  }
}

@media (max-width: 760px) {
  .kt-page {
    padding: 18px 17px 55px;
  }

  .kt-heading {
    margin: 42px 0 32px;
  }

  .kt-heading h1 {
    font-size: clamp(40px, 10vw, 54px);
  }

  .kt-layout {
    display: flex;
    flex-direction: column;
    gap: 22px;
  }

  .kt-form,
  .kt-summary {
    width: 100%;
  }

  .kt-summary {
    position: static;
  }

  .kt-card {
    padding: 23px 18px;
  }

  .kt-fields {
    grid-template-columns: 1fr;
    gap: 19px;
  }

  .kt-field.full {
    grid-column: auto;
  }

  .kt-card-heading h2 {
    font-size: 22px;
  }

  .kt-progress {
    max-width: 100%;
    gap: 8px;
  }

  .kt-progress-step small {
    font-size: 9px;
  }
}

@media (max-width: 400px) {
  .kt-page {
    padding-left: 13px;
    padding-right: 13px;
  }

  .kt-secure {
    font-size: 10px;
  }

  .kt-card {
    padding: 20px 15px;
  }

  .kt-summary {
    padding: 19px 14px;
  }

  .kt-product {
    gap: 10px;
  }

  .kt-product-image {
    width: 55px;
    height: 60px;
  }
}
`;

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
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      const order = await createOrder({
        ...form,
        items: items.map((item) => ({
          product_id: item.id,
          quantity: item.quantity
        }))
      });

      clear();
      navigate("/order-success", { state: { order } });
    } catch (err) {
      setError(
        err?.message || "Unable to place your order. Please try again."
      );
    } finally {
      setBusy(false);
    }
  };

  if (!items.length) {
    return (
      <>
        <style>{checkoutCSS}</style>
        <main className="kt-empty">
          <div className="kt-empty-icon">
            <ShoppingBag size={34} />
          </div>
          <span className="kt-eyebrow">YOUR BAG</span>
          <h2>Your bag is waiting.</h2>
          <p>Discover something thoughtful for your everyday wellness.</p>
          <Link to="/shop" className="kt-empty-btn">
            Explore the collection <ArrowRight size={17} />
          </Link>
        </main>
      </>
    );
  }

  return (
    <>
      <style>{checkoutCSS}</style>

      <main className="kt-page">

        <div className="kt-topbar">
          <Link to="/cart" className="kt-back">
            <ArrowLeft size={17} />
            Back to bag
          </Link>

          <div className="kt-secure">
            <LockKeyhole size={15} />
            Secure checkout
          </div>
        </div>

        <section className="kt-heading">
          <div className="kt-eyebrow">
            <Leaf size={14} />
            THE KALPTREE EXPERIENCE
          </div>

          <h1>
            Let's get your<br />
            <em>goodness delivered.</em>
          </h1>

          <p>
            Add your delivery details below. We'll take care of the rest.
          </p>

          <div className="kt-progress">
            <div className="kt-progress-step active">
              <span>01</span>
              <small>Delivery</small>
            </div>
            <div className="kt-progress-line" />
            <div className="kt-progress-step">
              <span>02</span>
              <small>Confirmation</small>
            </div>
            <div className="kt-progress-line" />
            <div className="kt-progress-step">
              <span>03</span>
              <small>Complete</small>
            </div>
          </div>
        </section>

        <section className="kt-layout">

          <form className="kt-form" onSubmit={submit}>

            <div className="kt-card">
              <div className="kt-card-heading">
                <div className="kt-heading-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <span>STEP 01 / DELIVERY</span>
                  <h2>Delivery information</h2>
                  <p>Where should we send your order?</p>
                </div>
              </div>

              <div className="kt-fields">

                <label className="kt-field full">
                  <span>Full name <b>*</b></span>
                  <input
                    required
                    name="customer_name"
                    value={form.customer_name}
                    onChange={change}
                    placeholder="Enter your full name"
                    autoComplete="name"
                  />
                </label>

                <label className="kt-field">
                  <span>Mobile number <b>*</b></span>
                  <input
                    required
                    name="phone"
                    type="tel"
                    pattern="[+0-9 ()-]{10,18}"
                    value={form.phone}
                    onChange={change}
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                  />
                </label>

                <label className="kt-field">
                  <span>Email address <small>Optional</small></span>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={change}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </label>

                <label className="kt-field full">
                  <span>Complete delivery address <b>*</b></span>
                  <textarea
                    required
                    name="address"
                    rows="3"
                    value={form.address}
                    onChange={change}
                    placeholder="House / flat number, building, street, area..."
                    autoComplete="street-address"
                  />
                </label>

                <label className="kt-field">
                  <span>City <b>*</b></span>
                  <input
                    required
                    name="city"
                    value={form.city}
                    onChange={change}
                    placeholder="Your city"
                    autoComplete="address-level2"
                  />
                </label>

                <label className="kt-field">
                  <span>State <b>*</b></span>
                  <input
                    required
                    name="state"
                    value={form.state}
                    onChange={change}
                    placeholder="Your state"
                    autoComplete="address-level1"
                  />
                </label>

                <label className="kt-field full">
                  <span>PIN code <b>*</b></span>
                  <input
                    required
                    name="postal_code"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    value={form.postal_code}
                    onChange={change}
                    placeholder="Enter 6-digit PIN code"
                    autoComplete="postal-code"
                  />
                </label>

                <label className="kt-field full">
                  <span>
                    Delivery instructions <small>Optional</small>
                  </span>
                  <textarea
                    name="notes"
                    rows="2"
                    value={form.notes}
                    onChange={change}
                    placeholder="Landmark or special delivery instructions..."
                  />
                </label>

              </div>
            </div>

            <div className="kt-payment-card">
              <div className="kt-payment-icon">
                <LockKeyhole size={20} />
              </div>
              <div>
                <strong>Payment on confirmation</strong>
                <p>
                  Your order request will be recorded. Our store team
                  will contact you to confirm your order and payment details.
                </p>
              </div>
            </div>

            {error && (
              <div className="kt-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="kt-submit"
              disabled={busy}
            >
              {busy ? "Submitting your order..." : "Place order request"}
              {!busy && <ArrowRight size={19} />}
            </button>

            <div className="kt-privacy">
              <ShieldCheck size={16} />
              Your information is used for order processing.
            </div>

          </form>

          <aside className="kt-summary">

            <div className="kt-summary-head">
              <div>
                <span>YOUR SELECTION</span>
                <h2>Order summary</h2>
              </div>
              <div className="kt-count">
                {items.length} items
              </div>
            </div>

            <div className="kt-products">
              {items.map((item) => (
                <div className="kt-product" key={item.id}>

                  <div className="kt-product-image">
                    {(item.image_url || item.image) ? (
                      <img
                        src={item.image_url || item.image}
                        alt={item.title}
                      />
                    ) : (
                      <Leaf size={23} />
                    )}
                    <span>{item.quantity}</span>
                  </div>

                  <div className="kt-product-info">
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

            <div className="kt-calculation">
              <div>
                <span>Subtotal</span>
                <strong>
                  ₹{subtotal.toLocaleString("en-IN")}
                </strong>
              </div>

              <div>
                <span>Shipping</span>
                <span className="kt-shipping">
                  Confirmed by store
                </span>
              </div>

              <div className="kt-total">
                <span>Total</span>
                <strong>
                  ₹{subtotal.toLocaleString("en-IN")}
                </strong>
              </div>
            </div>

            <div className="kt-delivery-note">
              <Truck size={19} />
              <div>
                <strong>Delivery made thoughtful</strong>
                <p>
                  Shipping charges will be confirmed by our team.
                </p>
              </div>
            </div>

            <div className="kt-summary-bottom">
              <Leaf size={17} />
              Thoughtfully selected. Carefully packed.
            </div>

          </aside>

        </section>
      </main>
    </>
  );
}
