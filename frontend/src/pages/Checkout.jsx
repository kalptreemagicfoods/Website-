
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
  ShoppingBag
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
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (!items.length) {
    return (
      <>
        <style>{checkoutCSS}</style>
        <main className="kt-empty">
          <div className="kt-empty-icon"><ShoppingBag size={34} /></div>
          <span className="kt-eyebrow">YOUR BAG</span>
          <h2>Your bag is waiting.</h2>
          <p>Discover something thoughtful for your everyday wellness.</p>
          <Link to="/shop" className="kt-primary-btn">
            Explore the collection <ArrowRight size={17} />
          </Link>
        </main>
      </>
    );
  }

  return (
    <>
      <style>{checkoutCSS}</style>

      <main className="kt-checkout">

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
                  />
                </label>

                <label className="kt-field full">
                  <span>Delivery instructions <small>Optional</small></span>
                  <textarea
                    name="notes"
                    rows="2"
                    value={form.notes}
                    onChange={change}
                    placeholder="Landmark, preferred delivery instructions..."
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

            {error && <div className="kt-error">{error}</div>}

            <button
              type="submit"
              className="kt-primary-btn kt-submit"
              disabled={busy}
            >
              {busy ? "Submitting your order..." : "Place order request"}
              {!busy && <ArrowRight size={19} />}
            </button>

            <div className="kt-privacy">
              <ShieldCheck size={16} />
              Your information is kept secure and used for order processing.
            </div>

          </form>

          <aside className="kt-summary">

            <div className="kt-summary-head">
              <div>
                <span>YOUR SELECTION</span>
                <h2>Order summary</h2>
              </div>
              <div className="kt-count">{items.length} items</div>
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
                <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
              </div>

              <div>
                <span>Shipping</span>
                <span className="kt-shipping">Confirmed by store</span>
              </div>

              <div className="kt-total">
                <span>Total</span>
                <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
              </div>
            </div>

            <div className="kt-delivery-note">
              <Truck size={19} />
              <div>
                <strong>Delivery made thoughtful</strong>
                <p>Shipping charges will be confirmed by our team.</p>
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

const checkoutCSS = `
.kt-checkout {
  --kt-green: #173d2b;
  --kt-dark: #10291d;
  --kt-muted: #777d74;
  --kt-border: #e7e9e2;
  --kt-bg: #f7f8f3;
  background: var(--kt-bg);
  color: var(--kt-dark);
  min-height: 100vh;
  padding: 28px 6.5% 90px;
  font-family: inherit;
}

.kt-topbar {
  max-width: 1250px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--kt-border);
}

.kt-back {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  text-decoration: none;
  color: var(--kt-dark);
  font-size: 13px;
  font-weight: 600;
  transition: .25s;
}

.kt-back:hover { color: #79936d; }

.kt-secure {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--kt-muted);
  font-size: 12px;
  letter-spacing: .04em;
}

.kt-heading {
  max-width: 1250px;
  margin: 65px auto 48px;
}

.kt-eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #708c64;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .18em;
}

.kt-heading h1 {
  font-family: Georgia, serif;
  font-size: clamp(42px, 5.4vw, 72px);
  font-weight: 400;
  letter-spacing: -.055em;
  line-height: 1.06;
  margin: 20px 0 15px;
  color: var(--kt-dark);
}

.kt-heading h1 em {
  color: #78936c;
  font-weight: 400;
}

.kt-heading > p {
  color: var(--kt-muted);
  font-size: 14px;
  line-height: 1.7;
}

.kt-progress {
  display: flex;
  align-items: center;
  max-width: 430px;
  margin-top: 39px;
  gap: 13px;
}

.kt-progress-step {
  display: flex;
  flex-direction: column;
  gap: 7px;
  color: #a4a89f;
  flex-shrink: 0;
}

.kt-progress-step span {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 1px solid #d9ddd4;
  border-radius: 50%;
  font-size: 10px;
}

.kt-progress-step.active span {
  color: white;
  background: var(--kt-green);
  border-color: var(--kt-green);
}

.kt-progress-step small {
  font-size: 10px;
}

.kt-progress-line {
  height: 1px;
  background: #dfe2da;
  flex: 1;
  margin-top: -18px;
}

.kt-layout {
  max-width: 1250px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(320px, .85fr);
  gap: 32px;
  align-items: start;
}

.kt-form {
  min-width: 0;
}

.kt-card {
  background: #fff;
  border: 1px solid var(--kt-border);
  border-radius: 5px;
  padding: 36px;
}

.kt-card-heading {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 28px;
  border-bottom: 1px solid #eff0eb;
}

.kt-heading-icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  background: #edf2e9;
  color: var(--kt-green);
  border-radius: 50%;
}

.kt-card-heading span,
.kt-summary-head > div > span {
  color: #829077;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: .16em;
}

.kt-card-heading h2,
.kt-summary-head h2 {
  font-family: Georgia, serif;
  font-size: 25px;
  font-weight: 400;
  margin: 5px 0;
  color: var(--kt-dark);
}

.kt-card-heading p {
  font-size: 12px;
  color: var(--kt-muted);
  margin: 0;
}

.kt-fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 23px 18px;
  padding-top: 29px;
}

.kt-field {
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-width: 0;
}

.kt-field.full {
  grid-column: 1 / -1;
}

.kt-field > span {
  font-size: 11px;
  font-weight: 650;
  color: #293b2e;
}

.kt-field > span b {
  color: #9a5c48;
}

.kt-field > span small {
  font-size: 10px;
  font-weight: 400;
  color: #999e94;
  margin-left: 5px;
}

.kt-field input,
.kt-field textarea {
  width: 100%;
  box-sizing: border-box;
  background: #fbfcf9;
  border: 1px solid #e6e9e1;
  border-radius: 3px;
  padding: 14px 15px;
  color: #203529;
  font-family: inherit;
  font-size: 12px;
  outline: none;
  transition: border-color .2s, background .2s, box-shadow .2s;
}

.kt-field input {
  height: 47px;
}

.kt-field textarea {
  min-height: 88px;
  resize: vertical;
  line-height: 1.6;
}

.kt-field input::placeholder,
.kt-field textarea::placeholder {
  color: #aeb2aa;
}

.kt-field input:focus,
.kt-field textarea:focus {
  border-color: #819a75;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(129,154,117,.10);
}

.kt-payment-card {
  display: flex;
  gap: 15px;
  padding: 21px;
  margin-top: 19px;
  background: #edf2e9;
  border: 1px solid #e2e9dc;
  border-radius: 4px;
}

.kt-payment-icon {
  color: var(--kt-green);
  flex-shrink: 0;
}

.kt-payment-card strong {
  font-size: 12px;
  color: var(--kt-green);
}

.kt-payment-card p {
  font-size: 11px;
  line-height: 1.7;
  color: #687767;
  margin: 6px 0 0;
}

.kt-primary-btn {
  min-height: 53px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 13px;
  padding: 0 24px;
  background: var(--kt-green, #173d2b);
  border: 1px solid var(--kt-green, #173d2b);
  border-radius: 3px;
  color: white;
  text-decoration: none;
  font-family: inherit;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: .025em;
  cursor: pointer;
  transition: background .25s, transform .25s;
}

.kt-primary-btn:hover:not(:disabled) {
  background: #284e38;
  transform: translateY(-2px);
}

.kt-primary-btn:disabled {
  opacity: .65;
  cursor: not-allowed;
}

.kt-submit {
  width: 100%;
  margin-top: 20px;
}

.kt-error {
  margin-top: 16px;
  padding: 13px 15px;
  color: #9a3939;
  background: #fff0ee;
  border: 1px solid #f2d5d0;
  font-size: 12px;
  border-radius: 3px;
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
  background: #fff;
  border: 1px solid var(--kt-border);
  border-radius: 5px;
  padding: 29px;
  position: sticky;
  top: 25px;
}

.kt-summary-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-bottom: 22px;
  border-bottom: 1px solid #eff0eb;
}

.kt-summary-head h2 {
  font-size: 24px;
}

.kt-count {
  padding: 8px 11px;
  background: #f0f3ec;
  color: #5f7856;
  border-radius: 3px;
  font-size: 10px;
  white-space: nowrap;
}

.kt-products {
  padding: 7px 0;
}

.kt-product {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 17px 0;
  border-bottom: 1px solid #f0f1ed;
}

.kt-product-image {
  width: 66px;
  height: 72px;
  flex-shrink: 0;
  position: relative;
  display: grid;
  place-items: center;
  overflow: visible;
  background: #f3f4ef;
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
  background: var(--kt-green, #173d2b);
  color: white;
  font-size: 9px;
}

.kt-product-info {
  flex: 1;
  min-width: 0;
}

.kt-product-info h3 {
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  margin: 0 0 6px;
  color: #293b2e;
}

.kt-product-info span {
  font-size: 10px;
  color: #92988d;
}

.kt-product > strong {
  font-size: 12px;
  white-space: nowrap;
  color: var(--kt-dark);
}

.kt-calculation {
  padding-top: 16px;
}

.kt-calculation > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  font-size: 11px;
  color: #81877e;
}

.kt-calculation > div strong {
  color: #263b2c;
  font-size: 12px;
}

.kt-shipping {
  font-size: 10px;
  color: #718768;
}

.kt-calculation .kt-total {
  padding-top: 19px;
  margin-top: 5px;
  border-top: 1px solid #e9ebe5;
  color: var(--kt-dark);
  font-size: 14px;
}

.kt-calculation .kt-total strong {
  font-family: Georgia, serif;
  font-size: 25px;
  font-weight: 400;
}

.kt-delivery-note {
  display: flex;
  gap: 12px;
  padding: 16px;
  margin-top: 8px;
  background: #f5f7f1;
  color: #69805e;
}

.kt-delivery-note svg {
  flex-shrink: 0;
}

.kt-delivery-note strong {
  font-size: 11px;
  color: #405a3b;
}

.kt-delivery-note p {
  margin: 5px 0 0;
  font-size: 10px;
  line-height: 1.6;
  color: #838c7c;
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
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
  background: #f7f8f3;
  color: #173d2b;
}

.kt-empty-icon {
  width: 75px;
  height: 75px;
  display: grid;
  place-items: center;
  background: #e9efe5;
  border-radius: 50%;
  margin-bottom: 22px;
}

.kt-empty h2 {
  font-family: Georgia, serif;
  font-size: 34px;
  font-weight: 400;
  margin: 14px 0 8px;
}

.kt-empty p {
  color: #81877e;
  font-size: 13px;
  margin-bottom: 25px;
}

@media (max-width: 950px) {
  .kt-checkout {
    padding-left: 4%;
    padding-right: 4%;
  }

  .kt-layout {
    grid-template-columns: minmax(0, 1.2fr) minmax(280px, .8fr);
    gap: 18px;
  }

  .kt-card {
    padding: 25px;
  }

  .kt-summary {
    padding: 22px;
  }
}

@media (max-width: 700px) {
  .kt-checkout {
    padding: 17px 17px 55px;
  }

  .kt-topbar {
    padding-bottom: 17px;
  }

  .kt-heading {
    margin: 43px 0 34px;
  }

  .kt-heading h1 {
    font-size: 45px;
  }

  .kt-heading > p {
    font-size: 12px;
  }

  .kt-progress {
    max-width: 100%;
    gap: 8px;
  }

  .kt-progress-step small {
    font-size: 9px;
  }

  .kt-layout {
    display: flex;
    flex-direction: column;
    gap: 22px;
  }

  .kt-form,
  .kt-summary {
    width: 100%;
    box-sizing: border-box;
  }

  .kt-card {
    padding: 22px 17px;
  }

  .kt-card-heading h2 {
    font-size: 22px;
  }

  .kt-fields {
    grid-template-columns: 1fr;
    gap: 19px;
  }

  .kt-field.full {
    grid-column: auto;
  }

  .kt-summary {
    position: static;
    padding: 22px 18px;
  }

  .kt-summary-head h2 {
    font-size: 22px;
  }

  .kt-product-image {
    width: 60px;
    height: 65px;
  }

  .kt-payment-card {
    padding: 17px;
  }
}

@media (max-width: 380px) {
  .kt-heading h1 {
    font-size: 39px;
  }

  .kt-secure {
    font-size: 10px;
  }

  .kt-progress {
    gap: 5px;
  }

  .kt-progress-step small {
    font-size: 8px;
  }
}
`;
