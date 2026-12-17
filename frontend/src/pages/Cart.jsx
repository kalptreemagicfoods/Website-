import { Link } from "react-router-dom";
import { Minus, Plus, X, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, update, remove, subtotal } = useCart();
  if (!items.length) return <main className="empty-cart"><span className="eyebrow">YOUR KALPTREE BAG</span><h1>A little room<br/><em>for good things.</em></h1><p>Your bag is waiting for something lovely.</p><Link to="/shop" className="button button-green">Explore the collection <ArrowRight size={17}/></Link></main>;
  return <main className="section-wrap cart-page"><span className="eyebrow">YOUR KALPTREE BAG</span><h1>Your bag.</h1><div className="cart-layout"><div className="cart-items">{items.map(item=><div className="cart-row" key={item.id}>
    <div className="cart-thumb">{item.image_url || item.image ? <img src={item.image_url || item.image} alt={item.title}/> : <span>✳</span>}</div>
    <div className="cart-product"><Link to={`/product/${item.slug}`}>{item.title}</Link><small>{item.pack_size || item.sku}</small><strong>₹{Number(item.price).toLocaleString("en-IN")}</strong></div>
    <div className="cart-qty"><button onClick={()=>update(item.id,item.quantity-1)}><Minus size={14}/></button><span>{item.quantity}</span><button onClick={()=>update(item.id,Math.min(item.stock,item.quantity+1))}><Plus size={14}/></button></div>
    <b className="cart-line-total">₹{(Number(item.price)*item.quantity).toLocaleString("en-IN")}</b>
    <button className="remove-button" onClick={()=>remove(item.id)} aria-label="Remove item"><X size={17}/></button>
  </div>)}</div><aside className="cart-summary"><span className="eyebrow">ORDER SUMMARY</span><div><span>Subtotal</span><b>₹{subtotal.toLocaleString("en-IN")}</b></div><div><span>Shipping</span><span>Calculated later</span></div><p>Shipping and order confirmation will be handled by the store team in this version.</p><div className="summary-total"><span>Subtotal</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></div><Link to="/checkout" className="button button-green full-button">Continue to checkout <ArrowRight size={17}/></Link><Link to="/shop" className="continue-link">Continue shopping</Link></aside></div></main>;
}
