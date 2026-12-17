import { Link } from "react-router-dom";
import { ArrowUpRight, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, index = 0 }) {
  const { add } = useCart();
  const image = product.image_url || product.image;
  const discount = Number(product.discount_percentage || 0);
  const available = product.in_stock ?? Number(product.stock) > 0;
  const price = Number(product.price || 0);
  const mrp = Number(product.mrp || 0);

  return <article className="product4 kt-store-card reveal4" style={{ transitionDelay: `${(index % 4) * 65}ms` }}>
    <Link to={`/product/${product.slug}`} className="product4-image kt-store-card-image">
      {image ? <img src={image} alt={product.image_alt || product.title} loading="lazy"/> : <span className="kt-store-no-image">KALPTREE</span>}
      {discount > 0 && <span className="product4-offer">SAVE {discount}%</span>}
      {product.is_featured && <span className="product4-featured">KALPTREE PICK</span>}
      <span className="product4-open"><ArrowUpRight size={18}/></span>
    </Link>
    <div className="product4-meta"><span>{product.category_name || "BOTANICAL WELLNESS"}</span>{product.pack_size && <span>{product.pack_size}</span>}</div>
    <div className="product4-title-row"><Link to={`/product/${product.slug}`} className="product4-title">{product.title}</Link></div>
    {product.short_description && <p className="product4-desc">{product.short_description}</p>}
    <div className="kt-store-card-bottom"><div className="product4-price"><strong>₹{price.toLocaleString("en-IN")}</strong>{mrp > price && <del>₹{mrp.toLocaleString("en-IN")}</del>}</div>
      <button className="kt-store-add" disabled={!available} onClick={() => add(product)} aria-label={`Add ${product.title} to bag`}>{available ? <><Plus size={15}/><span>ADD</span></> : <span>OUT OF STOCK</span>}</button>
    </div>
  </article>;
}
