import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/api";

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({customer_name:"",phone:"",email:"",address:"",city:"",state:"",postal_code:"",notes:""});
  const change = e => setForm({...form,[e.target.name]:e.target.value});
  if (!items.length) return <div className="empty-state">Your bag is empty. <Link to="/shop">Shop products</Link></div>;
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const order = await createOrder({ ...form, items: items.map(i=>({product_id:i.id,quantity:i.quantity})) });
      clear(); navigate("/order-success", {state:{order}});
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };
  return <main className="section-wrap checkout-page"><Link to="/cart" className="back-link"><ArrowLeft size={16}/> Back to bag</Link><span className="eyebrow">ALMOST YOURS</span><h1>Delivery<br/><em>details.</em></h1>
    <div className="checkout-layout"><form className="checkout-form" onSubmit={submit}>
      <h2>Where should we send it?</h2>
      <div className="form-grid">
        <label className="span-two">Full name<input required name="customer_name" value={form.customer_name} onChange={change} placeholder="Your name"/></label>
        <label>Mobile number<input required name="phone" type="tel" pattern="[+0-9 ()-]{10,18}" value={form.phone} onChange={change} placeholder="+91 98765 43210"/></label>
        <label>Email address <small>(optional)</small><input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com"/></label>
        <label className="span-two">Full address<textarea required name="address" rows="3" value={form.address} onChange={change} placeholder="House / flat, street, area"/></label>
        <label>City<input required name="city" value={form.city} onChange={change}/></label>
        <label>State<input required name="state" value={form.state} onChange={change}/></label>
        <label>PIN code<input required name="postal_code" inputMode="numeric" pattern="[0-9]{6}" value={form.postal_code} onChange={change} placeholder="6-digit PIN"/></label>
        <label className="span-two">Order note <small>(optional)</small><textarea name="notes" rows="2" value={form.notes} onChange={change} placeholder="Anything we should know?"/></label>
      </div>
      <div className="payment-later"><LockKeyhole size={17}/><div><b>Payment integration coming soon</b><p>This version records your order for store confirmation. No online payment is collected here.</p></div></div>
      {error && <div className="notice error">{error}</div>}
      <button className="button button-green full-button" disabled={busy}>{busy ? "Placing order…" : "Place order request"}</button>
    </form>
    <aside className="checkout-summary"><span className="eyebrow">YOUR ORDER</span>{items.map(i=><div className="checkout-item" key={i.id}><span>{i.title} × {i.quantity}</span><b>₹{(Number(i.price)*i.quantity).toLocaleString("en-IN")}</b></div>)}<div className="summary-total"><span>Subtotal</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></div><p>Shipping charges, if applicable, will be confirmed by the store team.</p></aside></div>
  </main>;
}
