import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Menu, X, Search } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return <>
    <div className="topline4 store-topline"><span>ANCIENT INGREDIENTS. EVERYDAY WELLNESS.</span><i>✳</i><span>WELCOME TO KALPTREE</span></div>
    <header className="header4 store-header kt-store-header">
      <button className="menu4" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <Link to="/" className="logo4 kt-store-logo"><span className="logo-symbol4">K<span>✳</span></span><span>KALPTREE<small>NATURE-LED WELLNESS</small></span></Link>
      <nav className={open ? "nav4 nav4-open" : "nav4"}>
        <NavLink to="/shop" onClick={() => setOpen(false)}>Shop all</NavLink>
        <a href="/#collection" onClick={() => setOpen(false)}>Our products</a>
        <a href="/#about" onClick={() => setOpen(false)}>Our philosophy</a>
      </nav>
      <div className="store-header-actions"><Link to="/shop" className="store-search-link" aria-label="Search products"><Search size={18}/></Link><Link to="/cart" className="bag4"><span>YOUR BAG</span><b><ShoppingBag size={17}/><i>{count}</i></b></Link></div>
    </header>
  </>;
}
