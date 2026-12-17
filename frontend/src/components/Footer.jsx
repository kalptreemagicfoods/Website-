import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, MoveUpRight } from "lucide-react";
export default function Footer() {
  return <footer className="footer4" id="footer">
    <div className="footer4-top">
      <div className="footer4-brand"><span className="footer4-symbol">K✳</span><h2>KALPTREE<span>NATURE-LED WELLNESS</span></h2><p>Rooted in nature. Made for everyday.<br/>Discover simple, thoughtful wellness rituals.</p></div>
      <div className="footer4-links">
        <div><small>SHOP KALPTREE</small><Link to="/shop">All products</Link><a href="/#collection">Our collection</a><a href="/#about">Our philosophy</a></div>
        <div><small>NEED A HAND?</small><a href="mailto:hello@thekalptree.in">Contact us <ArrowUpRight size={14}/></a><a href="mailto:hello@thekalptree.in">Customer care</a><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram <Instagram size={14}/></a></div>
      </div>
      <div className="footer4-note"><span>MAKE SPACE FOR GOODNESS.</span><p>Explore nature-inspired ingredients and find a simple ritual to make your own.</p><Link to="/shop">EXPLORE THE STORE <MoveUpRight size={16}/></Link></div>
    </div>
    <div className="footer4-bottom"><span>© {new Date().getFullYear()} KALPTREE. ALL RIGHTS RESERVED.</span><span>NATURE-LED WELLNESS</span><a href="#top">BACK TO TOP ↑</a></div>
  </footer>;
}
