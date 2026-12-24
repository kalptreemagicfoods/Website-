
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Truck,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  MoveUpRight,
} from "lucide-react";

import { getProducts, getCategories } from "../services/api";
import ProductCard from "../components/ProductCard";

const categoryImages = [
  "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=700&q=85",
  "https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=85",
  "https://images.unsplash.com/photo-1518843875459-f738682238a6?w=700&q=85",
  "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&q=85",
  "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700&q=85",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=85",
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const [activeFaq, setActiveFaq] = useState(0);

  const faqs = [
    {
      q: "What is Kalptree?",
      a: "Kalptree brings natural wellness products inspired by traditional ingredients and thoughtful everyday living.",
    },
    {
      q: "What products can I find at Kalptree?",
      a: "Explore the products currently listed in our store, including natural powders and other wellness essentials. Our available collection is updated on the website.",
    },
    {
      q: "How should I use herbal powders?",
      a: "Usage depends on the product. Please follow the directions and serving information printed on the product packaging.",
    },
    {
      q: "Are Kalptree products suitable for everyone?",
      a: "Individual needs can vary. If you are pregnant, taking medication, or have a medical condition, speak with a qualified healthcare professional before using a new supplement or herbal product.",
    },
    {
      q: "Where can I place an order?",
      a: "Browse the collection, select the product you want, add it to your cart and follow the checkout steps to place your order.",
    },
    {
      q: "How can I get help with my order?",
      a: "For help with an order or a product query, please use the contact details available on the Kalptree website.",
    },
  ];

  useEffect(() => {
    let isMounted = true;

    Promise.all([
      getProducts("?ordering=-created_at"),
      getCategories(),
    ])
      .then(([items, cats]) => {
        if (!isMounted) return;

        const productList = Array.isArray(items)
          ? items
          : Array.isArray(items?.results)
          ? items.results
          : Array.isArray(items?.products)
          ? items.products
          : [];

        const categoryList = Array.isArray(cats)
          ? cats
          : Array.isArray(cats?.results)
          ? cats.results
          : Array.isArray(cats?.categories)
          ? cats.categories
          : [];

        setProducts(productList);
        setCategories(categoryList);
        setError("");
      })
      .catch((err) => {
        console.error("Store loading error:", err);
        if (isMounted) {
          setError(
            "We couldn't load the collection right now. Please refresh in a moment."
          );
        }
      })
      .finally(() => {
        if (isMounted) setLoaded(true);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="kt-store" id="top">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');

        .kt-store {
          --green: #006669;
          --deep: #00494b;
          --ink: #183b38;
          --muted: #78847e;
          --cream: #f6f5ef;
          --line: #e8e9e2;
          background: #fff;
          color: var(--ink);
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        .kt-store * { box-sizing: border-box; }
        .kt-store a { text-decoration: none; }

        .kt-wrap {
          width: min(1360px, 91%);
          margin: 0 auto;
        }

        .kt-announcement {
          background: var(--deep);
          color: #fff;
          text-align: center;
          padding: 10px 15px;
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: 600;
        }

        /* HERO */
        .kt-hero {
          min-height: 430px;
          position: relative;
          display: grid;
          grid-template-columns: 0.88fr 1.12fr;
          align-items: center;
          background: #f3f1e9;
          overflow: hidden;
        }

        .kt-hero-copy {
          position: relative;
          z-index: 2;
          padding: 65px 0 65px max(4.5vw, calc((100vw - 1360px) / 2));
        }

        .kt-eyebrow {
          display: flex;
          align-items: center;
          gap: 9px;
          color: var(--green);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .kt-eyebrow:before {
          content: "";
          width: 24px;
          height: 1px;
          background: var(--green);
        }

        .kt-hero h1 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(38px, 4.4vw, 64px);
          line-height: 1.12;
          font-weight: 400;
          letter-spacing: -1.8px;
          margin: 22px 0 15px;
          max-width: 530px;
          color: #1e3935;
        }

        .kt-hero h1 em {
          color: var(--green);
          font-weight: 400;
        }

        .kt-hero-copy p {
          color: #6e7973;
          font-size: 13px;
          line-height: 1.9;
          max-width: 350px;
          margin: 0 0 25px;
        }

        .kt-primary-btn {
          display: inline-flex;
          align-items: center;
          gap: 22px;
          padding: 14px 19px;
          background: var(--green);
          color: #fff !important;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1px;
          transition: .25s ease;
        }

        .kt-primary-btn:hover {
          background: var(--deep);
          gap: 29px;
          transform: translateY(-2px);
        }

     .kt-hero-visual {
  height: 500px;
  width: 100%;
  position: relative;
  background-image: url("/1st.jpeg");
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  transition: background-size 0.6s ease;
}

@media (max-width: 700px) {
  .kt-hero-visual {
    height: 300px;
    background-size: 100% 100%;
  }
}
        .kt-hero-visual:after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, #f3f1e9 0%, transparent 18%);
        }

        .kt-hero-note {
          position: absolute;
          z-index: 2;
          right: 6%;
          bottom: 22px;
          background: rgba(255,255,255,.88);
          backdrop-filter: blur(12px);
          padding: 13px 18px;
          color: var(--ink);
          font-size: 10px;
          letter-spacing: 1px;
        }

        /* QUICK CATEGORIES */
        .kt-quick-cats {
          position: relative;
          z-index: 3;
          margin: -1px auto 0;
          width: min(1220px, 91%);
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
        }

        .kt-quick-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 15px;
          background: #fff;
          border: 1px solid #eceee8;
          box-shadow: 0 10px 35px rgba(27,54,45,.07);
          color: var(--ink);
          transition: .3s ease;
          min-width: 0;
        }

        .kt-quick-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(27,54,45,.12);
        }

        .kt-quick-card img {
          width: 75px;
          height: 70px;
          object-fit: cover;
          flex-shrink: 0;
        }

        .kt-quick-card span { min-width: 0; }

        .kt-quick-card b {
          display: block;
          font-family: 'Playfair Display', serif;
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 5px;
        }

        .kt-quick-card small {
          display: block;
          font-size: 9px;
          color: var(--muted);
          line-height: 1.6;
        }

        .kt-quick-card svg {
          margin-left: auto;
          flex-shrink: 0;
          color: var(--green);
        }

        /* SECTION HEADINGS */
        .kt-section {
          padding: 82px 0;
        }

        .kt-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 20px;
          margin-bottom: 27px;
        }

        .kt-section-heading h2 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(29px, 3.4vw, 42px);
          font-weight: 400;
          letter-spacing: -.8px;
          margin: 10px 0 0;
        }

        .kt-section-heading h2 em {
          color: var(--green);
          font-weight: 400;
        }

        .kt-section-heading p {
          color: var(--muted);
          font-size: 12px;
          margin: 8px 0 0;
        }

        .kt-text-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--green);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1px;
          border-bottom: 1px solid var(--green);
          padding-bottom: 8px;
          white-space: nowrap;
          transition: .2s;
        }

        .kt-text-link:hover { gap: 16px; }

        /* COLLECTION CARDS */
        .kt-collections {
          padding: 75px 0 80px;
        }

        .kt-collection-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 19px;
        }

        .kt-collection-card {
          position: relative;
          display: block;
          overflow: hidden;
          color: #fff;
          height: 285px;
          background: #e8e9e2;
        }

        .kt-collection-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform .65s cubic-bezier(.2,.7,.2,1);
        }

        .kt-collection-card:hover img {
          transform: scale(1.07);
        }

        .kt-collection-card:after {
          content: "";
          position: absolute;
          inset: 35% 0 0;
          background: linear-gradient(transparent, rgba(0,0,0,.63));
        }

        .kt-collection-info {
          position: absolute;
          z-index: 2;
          left: 20px;
          right: 20px;
          bottom: 18px;
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 10px;
        }

        .kt-collection-info small {
          display: block;
          font-size: 8px;
          letter-spacing: 1.7px;
          margin-bottom: 6px;
          opacity: .85;
        }

        .kt-collection-info b {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 400;
        }

        .kt-collection-arrow {
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(255,255,255,.7);
          border-radius: 50%;
          flex-shrink: 0;
          transition: .25s;
        }

        .kt-collection-card:hover .kt-collection-arrow {
          background: #fff;
          color: var(--green);
        }

        /* PRODUCTS */
        .kt-featured {
          background: #f8f8f4;
          padding: 76px 0 85px;
        }

        .kt-product-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 25px 18px;
        }

        .kt-product-grid > * {
          min-width: 0;
          animation: ktRise .5s both;
        }

        .kt-product-grid > *:nth-child(2) { animation-delay: .06s; }
        .kt-product-grid > *:nth-child(3) { animation-delay: .12s; }
        .kt-product-grid > *:nth-child(4) { animation-delay: .18s; }

        .kt-loading {
          min-height: 230px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          color: var(--green);
          font-size: 10px;
          letter-spacing: 2px;
        }

        .kt-spinner {
          width: 19px;
          height: 19px;
          border: 2px solid #dce9e4;
          border-top-color: var(--green);
          border-radius: 50%;
          animation: ktSpin .8s linear infinite;
        }

        .kt-error {
          padding: 15px;
          margin-bottom: 20px;
          color: #9a4132;
          background: #fff4f1;
          font-size: 13px;
        }

        .kt-empty {
          text-align: center;
          padding: 65px 20px;
          background: #fff;
        }

        .kt-empty h3 {
          font-family: 'Playfair Display', serif;
          font-size: 30px;
          font-weight: 400;
        }

        .kt-empty p {
          color: var(--muted);
          font-size: 13px;
        }

        .kt-empty a {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: 15px;
          padding: 13px 18px;
          background: var(--green);
          color: white;
          font-size: 10px;
          letter-spacing: 1px;
        }

        /* EDITORIAL PROMO */
        .kt-editorial {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          min-height: 350px;
          background: var(--deep);
          color: #fff;
          margin: 78px auto;
          overflow: hidden;
        }

        .kt-editorial-copy {
          padding: 50px 9%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
        }

        .kt-editorial-copy .kt-eyebrow { color: #d0e0d8; }
        .kt-editorial-copy .kt-eyebrow:before { background: #d0e0d8; }

        .kt-editorial h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(31px, 3.5vw, 45px);
          line-height: 1.2;
          font-weight: 400;
          margin: 18px 0 13px;
        }

        .kt-editorial h2 em { color: #c3d9ce; }

        .kt-editorial p {
          color: rgba(255,255,255,.72);
          font-size: 12px;
          line-height: 1.9;
          max-width: 350px;
          margin: 0 0 22px;
        }

        .kt-editorial .kt-primary-btn {
          background: #fff;
          color: var(--deep) !important;
        }

        .kt-editorial-image {
          min-height: 350px;
          background: url("https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=1200&q=90") center/cover;
        }

        /* TRUST STRIP */
        .kt-benefits {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          padding: 0 0 65px;
          gap: 20px;
        }

        .kt-benefit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          padding: 15px;
          border-right: 1px solid var(--line);
        }

        .kt-benefit:last-child { border: 0; }

        .kt-benefit-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #edf3ed;
          color: var(--green);
          flex-shrink: 0;
        }

        .kt-benefit b {
          display: block;
          font-size: 12px;
          margin-bottom: 4px;
        }

        .kt-benefit small {
          display: block;
          font-size: 10px;
          color: var(--muted);
        }

        /* FAQ */
        .kt-faq {
          padding: 76px 0 82px;
          background: #f2f4ed;
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
        }

        .kt-faq-layout {
          display: grid;
          grid-template-columns: .78fr 1.22fr;
          gap: clamp(35px, 7vw, 100px);
          align-items: start;
        }

        .kt-faq-intro { position: sticky; top: 35px; }

        .kt-faq-intro h2 {
          margin: 16px 0 14px;
          color: var(--ink);
          font: 400 clamp(32px, 4vw, 48px)/1.15 'Playfair Display', Georgia, serif;
          letter-spacing: -1px;
        }

        .kt-faq-intro h2 em { color: var(--green); font-weight: 400; }

        .kt-faq-intro p {
          max-width: 310px;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.9;
        }

        .kt-faq-list { border-top: 1px solid #d9ded4; }
        .kt-faq-item { border-bottom: 1px solid #d9ded4; }

        .kt-faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 21px 0;
          border: 0;
          background: transparent;
          color: var(--ink);
          text-align: left;
          cursor: pointer;
          font: 600 13px 'DM Sans', sans-serif;
        }

        .kt-faq-toggle {
          width: 29px;
          height: 29px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border: 1px solid #cbd6ca;
          border-radius: 50%;
          color: var(--green);
          font-size: 18px;
          line-height: 1;
          transition: .25s ease;
        }

        .kt-faq-question[aria-expanded="true"] .kt-faq-toggle {
          background: var(--green);
          color: #fff;
          border-color: var(--green);
          transform: rotate(45deg);
        }

        .kt-faq-answer {
          padding: 0 48px 20px 0;
          color: #68766e;
          font-size: 12px;
          line-height: 1.9;
        }

        @keyframes ktSpin {
          to { transform: rotate(360deg); }
        }

        @keyframes ktRise {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 1000px) {
          .kt-hero { grid-template-columns: .9fr 1.1fr; }
          .kt-hero h1 { font-size: 43px; }
          .kt-product-grid { grid-template-columns: repeat(3, minmax(0,1fr)); }
          .kt-quick-card { padding: 11px; gap: 10px; }
          .kt-quick-card img { width: 60px; height: 60px; }
          .kt-quick-card b { font-size: 14px; }
        }

        @media (max-width: 700px) {
          .kt-announcement { font-size: 8px; letter-spacing: 1.4px; }

          .kt-hero {
            display: flex;
            flex-direction: column;
            align-items: stretch;
          }

          .kt-hero-copy {
            padding: 42px 5% 28px;
          }

          .kt-hero h1 {
            font-size: clamp(38px, 10vw, 49px);
            max-width: 430px;
            margin-top: 17px;
          }

          .kt-hero-copy p { font-size: 12px; }

          .kt-hero-visual {
            height: 245px;
            background-position: center;
          }

          .kt-hero-visual:after {
            background: linear-gradient(180deg, #f3f1e9 0%, transparent 20%);
          }

          .kt-hero-note { right: 5%; bottom: 13px; }

          .kt-quick-cats {
            grid-template-columns: 1fr;
            margin-top: 15px;
            gap: 9px;
          }

          .kt-quick-card { padding: 10px 13px; }

          .kt-quick-card img {
            width: 60px;
            height: 55px;
          }

          .kt-quick-card b { font-size: 15px; }

          .kt-section,
          .kt-collections,
          .kt-featured {
            padding: 52px 0;
          }

          .kt-section-heading {
            align-items: flex-end;
            margin-bottom: 20px;
          }

          .kt-section-heading h2 { font-size: 30px; }
          .kt-section-heading p { font-size: 11px; }

          .kt-text-link {
            font-size: 8px;
            gap: 5px;
          }

          .kt-collection-grid {
            grid-template-columns: repeat(2, minmax(0,1fr));
            gap: 10px;
          }

          .kt-collection-card { height: 205px; }
          .kt-collection-info { left: 12px; right: 12px; bottom: 12px; }
          .kt-collection-info b { font-size: 17px; }
          .kt-collection-info small { font-size: 7px; }
          .kt-collection-arrow { width: 28px; height: 28px; }

          .kt-product-grid {
            grid-template-columns: repeat(2, minmax(0,1fr));
            gap: 20px 11px;
          }

          .kt-editorial {
            grid-template-columns: 1fr;
            margin: 45px auto;
          }

          .kt-editorial-copy { padding: 37px 7%; }
          .kt-editorial h2 { font-size: 35px; }
          .kt-editorial-image { min-height: 230px; }

          .kt-faq { padding: 52px 0; }
          .kt-faq-layout { grid-template-columns: 1fr; gap: 20px; }
          .kt-faq-intro { position: static; }
          .kt-faq-intro h2 { font-size: 34px; }
          .kt-faq-question { padding: 18px 0; font-size: 12px; }
          .kt-faq-answer { padding-right: 35px; }

          .kt-benefits {
            grid-template-columns: 1fr;
            gap: 10px;
            padding-bottom: 40px;
          }

          .kt-benefit {
            justify-content: flex-start;
            border: 0;
            padding: 8px 3px;
          }
        }

        @media (max-width: 390px) {
          .kt-section-heading h2 { font-size: 26px; }
          .kt-text-link { font-size: 7px; }
          .kt-collection-card { height: 175px; }
          .kt-collection-info b { font-size: 15px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .kt-store *,
          .kt-store *:before,
          .kt-store *:after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="kt-announcement">
        NATURAL WELLNESS · INSPIRED BY TRADITION · MADE FOR EVERYDAY
      </div>

      {/* HERO */}
      <section className="kt-hero">
        <div className="kt-hero-copy">
          <span className="kt-eyebrow">NATURAL WELLNESS BY KALPTREE</span>

          <h1>
            Nature's goodness
            <br />
            for <em>everyday living.</em>
          </h1>

          <p>
            Discover thoughtfully sourced herbal powders and wellness essentials
            inspired by nature and traditional ingredients.
          </p>

          <Link to="/shop" className="kt-primary-btn">
            EXPLORE COLLECTION <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="kt-hero-visual">
          <div className="kt-hero-note">
            <Leaf size={13} style={{ display: "inline", marginRight: 7 }} />
            NATURE-INSPIRED EVERYDAY WELLNESS
          </div>
        </div>
      </section>

      {/* QUICK CATEGORY CARDS */}
      <div className="kt-quick-cats">
        {categories.slice(0, 3).map((cat, index) => (
          <Link
            key={cat.id}
            to={`/shop?category=${cat.slug}`}
            className="kt-quick-card"
          >
            <img
              src={categoryImages[index]}
              alt={cat.name}
              loading="lazy"
            />
            <span>
              <b>{cat.name}</b>
              <small>Explore the collection and find your favourites.</small>
            </span>
            <ArrowUpRight size={17} />
          </Link>
        ))}

        {categories.length === 0 && (
          <>
            {[
              "Explore the collection",
              "Everyday favourites",
              "Discover something new",
            ].map((name, index) => (
              <Link to="/shop" className="kt-quick-card" key={name}>
                <img src={categoryImages[index]} alt="" loading="lazy" />
                <span>
                  <b>{name}</b>
                  <small>Find something special for your everyday.</small>
                </span>
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </>
        )}
      </div>

      {/* COLLECTIONS */}
      <section className="kt-collections kt-wrap">
        <div className="kt-section-heading">
          <div>
            <span className="kt-eyebrow">EXPLORE NATURAL WELLNESS</span>
            <h2>Explore our <em>wellness range.</em></h2>
            <p>Find natural essentials for your everyday routine.</p>
          </div>

          <Link to="/shop" className="kt-text-link">
            VIEW ALL <ArrowRight size={15} />
          </Link>
        </div>

        <div className="kt-collection-grid">
          {categories.slice(0, 6).map((cat, index) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.slug}`}
              className="kt-collection-card"
            >
              <img
                src={categoryImages[index % categoryImages.length]}
                alt={cat.name}
                loading="lazy"
              />

              <div className="kt-collection-info">
                <div>
                  <small>DISCOVER KALPTREE</small>
                  <b>{cat.name}</b>
                </div>

                <span className="kt-collection-arrow">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="kt-featured">
        <div className="kt-wrap">
          <div className="kt-section-heading">
            <div>
              <span className="kt-eyebrow">
                <Sparkles size={13} /> KALPTREE PRODUCTS
              </span>
              <h2>Explore our <em>products.</em></h2>
              <p>Discover herbal powders and natural wellness essentials.</p>
            </div>

            <Link to="/shop" className="kt-text-link">
              SHOP ALL PRODUCTS <ArrowRight size={15} />
            </Link>
          </div>

          {error && <div className="kt-error">{error}</div>}

          {!loaded && (
            <div className="kt-loading">
              <span className="kt-spinner" />
              LOADING COLLECTION
            </div>
          )}

          {loaded && products.length > 0 && (
            <>
              <div className="product-grid4 kt-product-grid">
                {products.slice(0, 8).map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />
                ))}
              </div>

              <div style={{ textAlign: "center", marginTop: 38 }}>
                <Link to="/shop" className="kt-primary-btn">
                  VIEW THE FULL COLLECTION <ArrowRight size={15} />
                </Link>
              </div>
            </>
          )}

          {loaded && products.length === 0 && !error && (
            <div className="kt-empty">
              <Leaf size={30} color="#006669" />
              <h3>Your next favourite is on its way.</h3>
              <p>
                Products published by the store team will appear here automatically.
              </p>
              <Link to="/shop">
                EXPLORE THE STORE <ArrowUpRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* EDITORIAL BANNER */}
      <section className="kt-editorial kt-wrap">
        <div className="kt-editorial-copy">
          <span className="kt-eyebrow">A LITTLE ABOUT KALPTREE</span>

          <h2>
            Ancient wisdom.
            <br />
            <em>Everyday wellness.</em>
          </h2>

          <p>
            Kalptree brings together nature-inspired products rooted in traditional
            ingredients and made to fit thoughtfully into modern everyday routines.
          </p>

          <Link to="/shop" className="kt-primary-btn">
            EXPLORE PRODUCTS <MoveUpRight size={16} />
          </Link>
        </div>

        <div className="kt-editorial-image" />
      </section>

      {/* FAQ */}
      <section className="kt-faq">
        <div className="kt-wrap kt-faq-layout">
          <div className="kt-faq-intro">
            <span className="kt-eyebrow">NEED TO KNOW</span>
            <h2>
              A few things,
              <br />
              <em>answered.</em>
            </h2>
            <p>
              Find quick answers about Kalptree, our products and placing an order.
            </p>
          </div>

          <div className="kt-faq-list">
            {faqs.map((faq, index) => (
              <div className="kt-faq-item" key={faq.q}>
                <button
                  type="button"
                  className="kt-faq-question"
                  aria-expanded={activeFaq === index}
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? -1 : index)
                  }
                >
                  <span>{faq.q}</span>
                  <span className="kt-faq-toggle" aria-hidden="true">
                    +
                  </span>
                </button>

                {activeFaq === index && (
                  <div className="kt-faq-answer">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="kt-benefits kt-wrap">
        <div className="kt-benefit">
          <span className="kt-benefit-icon">
            <Truck size={20} />
          </span>
          <span>
            <b>Delivery across India</b>
            <small>Your favourites, delivered to you</small>
          </span>
        </div>

        <div className="kt-benefit">
          <span className="kt-benefit-icon">
            <ShieldCheck size={20} />
          </span>
          <span>
            <b>Nature-inspired products</b>
            <small>Rooted in traditional ingredients</small>
          </span>
        </div>

        <div className="kt-benefit">
          <span className="kt-benefit-icon">
            <RefreshCw size={20} />
          </span>
          <span>
            <b>Easy order support</b>
            <small>We're here to help with your purchase</small>
          </span>
        </div>
      </section>
    </main>
  );
}
