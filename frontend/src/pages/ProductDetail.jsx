
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  ShieldCheck,
  Leaf,
  Truck,
  Check,
  Image as ImageIcon,
} from "lucide-react";

import { getProduct } from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [active, setActive] = useState(0);

  const { add } = useCart();

  useEffect(() => {
    let mounted = true;

    setProduct(null);
    setError("");
    setActive(0);
    setQty(1);
    setAdded(false);

    getProduct(slug)
      .then((data) => {
        if (mounted) setProduct(data);
      })
      .catch((e) => {
        if (mounted) setError(e.message);
      });

    return () => {
      mounted = false;
    };
  }, [slug]);

  const mainImage = product?.image_url || product?.image;

  const images = product
    ? [
        ...(mainImage
          ? [{
              id: "main",
              url: mainImage,
              alt: product.image_alt || product.title,
            }]
          : []),
        ...(product.gallery_images || [])
          .filter((item) => item.image_url || item.image)
          .map((item) => ({
            id: item.id,
            url: item.image_url || item.image,
            alt: item.image_alt || product.title,
          })),
      ].filter(
        (item, index, arr) =>
          arr.findIndex((img) => img.url === item.url) === index
      )
    : [];

  const currentImage = images[active];
  const available = Number(product?.stock || 0) > 0;
  const discount = Number(product?.discount_percentage || 0);

  const previous = () => {
    if (!images.length) return;
    setActive((old) => (old - 1 + images.length) % images.length);
  };

  const next = () => {
    if (!images.length) return;
    setActive((old) => (old + 1) % images.length);
  };

  const [touchStart, setTouchStart] = useState(null);

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStart === null) return;

    const difference = touchStart - e.changedTouches[0].clientX;

    if (difference > 45) next();
    if (difference < -45) previous();

    setTouchStart(null);
  };

  if (error) {
    return (
      <main className="pdx-page">
        <div className="pdx-message">
          <h2>Product unavailable</h2>
          <p>{error}</p>
          <Link to="/shop">Back to collection</Link>
        </div>
        <style>{`
          .pdx-page {
            min-height: 60vh;
            display: grid;
            place-items: center;
            padding: 30px;
            color: #203b29;
            font-family: inherit;
          }
          .pdx-message { text-align: center; }
          .pdx-message a { color: #203b29; font-weight: 700; }
        `}</style>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="pdx-page">
        <div className="pdx-loading">
          <span className="pdx-loader" />
          <p>Preparing your selection...</p>
        </div>
        <style>{`
          .pdx-page {
            min-height: 60vh;
            display: grid;
            place-items: center;
            color: #203b29;
          }
          .pdx-loading { text-align: center; }
          .pdx-loader {
            display: block;
            width: 30px;
            height: 30px;
            margin: auto;
            border: 2px solid #dce5d8;
            border-top-color: #203b29;
            border-radius: 50%;
            animation: pdxSpin .7s linear infinite;
          }
          @keyframes pdxSpin { to { transform: rotate(360deg); } }
        `}</style>
      </main>
    );
  }

  return (
    <main className="pdx-page">

      <style>{`
        .pdx-page {
          --pdx-green: #203b29;
          --pdx-dark: #17251c;
          --pdx-muted: #777e73;
          --pdx-line: #dedfd5;
          --pdx-cream: #f3f2eb;
          width: 100%;
          max-width: 1500px;
          margin: 0 auto;
          padding: 28px 5.5% 85px;
          color: var(--pdx-dark);
          font-family: inherit;
          box-sizing: border-box;
          overflow: hidden;
        }

        .pdx-page * {
          box-sizing: border-box;
        }

        .pdx-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 22px;
          border-bottom: 1px solid var(--pdx-line);
          margin-bottom: 35px;
        }

        .pdx-back {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: var(--pdx-green);
          font-size: 12px;
          font-weight: 600;
        }

        .pdx-path {
          color: #858b80;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .pdx-path span {
          margin: 0 8px;
          color: var(--pdx-green);
        }

        .pdx-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr);
          gap: clamp(35px, 5vw, 85px);
          align-items: start;
          width: 100%;
        }

        .pdx-gallery {
          min-width: 0;
          width: 100%;
        }

        .pdx-gallery-heading {
          display: flex;
          justify-content: space-between;
          margin-bottom: 13px;
          color: var(--pdx-muted);
          font-size: 9px;
          letter-spacing: 2px;
        }

        .pdx-slider {
          position: relative;
          width: 100%;
          height: min(55vw, 620px);
          min-height: 420px;
          background: #eeeee7;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          touch-action: pan-y;
        }

        .pdx-slide-image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          mix-blend-mode: multiply;
          animation: pdxFade .35s ease;
          user-select: none;
        }

        @keyframes pdxFade {
          from { opacity: .4; transform: scale(1.02); }
          to { opacity: 1; transform: scale(1); }
        }

        .pdx-image-top {
          position: absolute;
          top: 20px;
          left: 22px;
          right: 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: var(--pdx-green);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.5px;
          pointer-events: none;
        }

        .pdx-discount {
          padding: 9px 13px;
          background: var(--pdx-green);
          color: white;
        }

        .pdx-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 3;
          width: 48px;
          height: 48px;
          border: 1px solid rgba(32,59,41,.2);
          border-radius: 50%;
          background: rgba(255,255,255,.95);
          color: var(--pdx-green);
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: .25s ease;
        }

        .pdx-arrow:hover {
          background: var(--pdx-green);
          color: white;
        }

        .pdx-prev { left: 18px; }
        .pdx-next { right: 18px; }

        .pdx-slider-bottom {
          position: absolute;
          bottom: 20px;
          left: 22px;
          right: 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .pdx-dots {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .pdx-dots button {
          width: 7px;
          height: 7px;
          border: 0;
          border-radius: 20px;
          padding: 0;
          background: #a6ada0;
          cursor: pointer;
          transition: .25s;
        }

        .pdx-dots button.active {
          width: 25px;
          background: var(--pdx-green);
        }

        .pdx-slider-bottom > span {
          font-size: 8px;
          letter-spacing: 1.5px;
          color: var(--pdx-green);
        }

        .pdx-thumbnails {
          display: flex;
          gap: 12px;
          margin-top: 15px;
          overflow-x: auto;
          padding-bottom: 5px;
        }

        .pdx-thumb {
          width: 85px;
          height: 90px;
          flex: 0 0 85px;
          padding: 4px;
          border: 1px solid transparent;
          background: #eeeee7;
          cursor: pointer;
          transition: .2s;
        }

        .pdx-thumb.selected {
          border-color: var(--pdx-green);
          background: white;
        }

        .pdx-thumb img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          mix-blend-mode: multiply;
        }

        .pdx-gallery-caption {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 20px;
          color: var(--pdx-muted);
          font-size: 9px;
          letter-spacing: 1.5px;
        }

        .pdx-gallery-caption svg {
          color: var(--pdx-green);
        }

        .pdx-details {
          min-width: 0;
          padding-top: 20px;
        }

        .pdx-overline {
          display: flex;
          align-items: center;
          gap: 9px;
          color: var(--pdx-green);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .pdx-overline i {
          width: 19px;
          height: 1px;
          background: var(--pdx-green);
        }

        .pdx-intro h1 {
          margin: 27px 0 13px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(40px, 5vw, 72px);
          line-height: 1.04;
          font-weight: 400;
          letter-spacing: -2px;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }

        .pdx-subtitle {
          margin: 0;
          color: var(--pdx-muted);
          font-size: 13px;
          line-height: 1.8;
        }

        .pdx-price-block {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 14px;
          margin: 32px 0 25px;
        }

        .pdx-price {
          color: var(--pdx-green);
          font-family: Georgia, serif;
          font-size: 31px;
        }

        .pdx-price-block del {
          color: #a4a69c;
          font-size: 13px;
        }

        .pdx-save {
          padding: 6px 10px;
          color: var(--pdx-green);
          background: #e4ebdd;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .pdx-divider {
          height: 1px;
          background: var(--pdx-line);
          margin-bottom: 20px;
        }

        .pdx-spec {
          display: flex;
          justify-content: space-between;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--pdx-line);
          color: var(--pdx-muted);
          font-size: 9px;
          letter-spacing: 1.5px;
        }

        .pdx-spec strong {
          color: var(--pdx-dark);
          font-size: 12px;
          letter-spacing: 0;
        }

        .pdx-description {
          padding: 27px 0 18px;
        }

        .pdx-section-label {
          color: var(--pdx-green);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .pdx-description p {
          margin-top: 13px;
          color: #74796f;
          font-size: 13px;
          line-height: 2;
          white-space: pre-line;
        }

        .pdx-availability {
          display: flex;
          align-items: center;
          gap: 9px;
          margin: 15px 0 20px;
          color: var(--pdx-muted);
          font-size: 11px;
        }

        .pdx-green-dot,
        .pdx-red-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .pdx-green-dot { background: #53834d; }
        .pdx-red-dot { background: #bd534b; }

        .pdx-buy-area {
          display: grid;
          grid-template-columns: 116px minmax(0, 1fr);
          gap: 12px;
        }

        .pdx-qty {
          height: 57px;
          display: flex;
          align-items: center;
          justify-content: space-around;
          border: 1px solid #d5d7cb;
        }

        .pdx-qty button {
          width: 30px;
          height: 35px;
          display: grid;
          place-items: center;
          border: 0;
          background: transparent;
          color: var(--pdx-green);
          cursor: pointer;
        }

        .pdx-qty button:disabled {
          opacity: .3;
          cursor: not-allowed;
        }

        .pdx-qty span {
          font-size: 12px;
          font-weight: 600;
        }

        .pdx-add {
          min-height: 57px;
          padding: 0 18px;
          border: 1px solid var(--pdx-green);
          background: var(--pdx-green);
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.5px;
          cursor: pointer;
          transition: .25s;
        }

        .pdx-add:hover:not(:disabled) {
          background: #314c38;
        }

        .pdx-add:disabled {
          opacity: .55;
          cursor: not-allowed;
        }

        .pdx-success {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 14px;
          padding: 13px;
          background: #eaf0e6;
          color: var(--pdx-green);
          font-size: 11px;
        }

        .pdx-success a {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          margin-left: auto;
          color: var(--pdx-green);
          font-weight: 700;
          text-decoration: none;
        }

        .pdx-services {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-top: 32px;
          padding: 22px 0;
          border-top: 1px solid var(--pdx-line);
          border-bottom: 1px solid var(--pdx-line);
        }

        .pdx-services > div {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .pdx-service-icon {
          width: 40px;
          height: 40px;
          flex: 0 0 40px;
          display: grid;
          place-items: center;
          background: #e9ece3;
          color: var(--pdx-green);
        }

        .pdx-services strong,
        .pdx-services small {
          display: block;
        }

        .pdx-services strong {
          color: var(--pdx-dark);
          font-size: 10px;
          margin-bottom: 5px;
        }

        .pdx-services small {
          color: var(--pdx-muted);
          font-size: 9px;
          line-height: 1.5;
        }

        .pdx-bottom-note {
          margin-top: 22px;
          padding: 15px;
          background: #e9e9df;
          color: #74796f;
          font-size: 10px;
          line-height: 1.8;
        }

        .pdx-no-image {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          color: var(--pdx-muted);
          font-size: 12px;
        }

        @media (min-width: 1200px) {
          .pdx-details {
            position: sticky;
            top: 35px;
          }
        }

        @media (max-width: 900px) {
          .pdx-layout {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: 28px;
          }

          .pdx-slider {
            min-height: 360px;
            height: 55vw;
          }

          .pdx-intro h1 {
            font-size: clamp(36px, 5vw, 52px);
          }

          .pdx-services {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 650px) {
          .pdx-page {
            padding: 18px 16px 55px;
          }

          .pdx-topbar {
            margin-bottom: 22px;
            padding-bottom: 17px;
          }

          .pdx-path {
            display: none;
          }

          .pdx-layout {
            display: flex;
            flex-direction: column;
            gap: 28px;
          }

          .pdx-gallery,
          .pdx-details {
            width: 100%;
          }

          .pdx-slider {
            min-height: 0;
            height: min(112vw, 480px);
          }

          .pdx-arrow {
            width: 40px;
            height: 40px;
          }

          .pdx-prev { left: 10px; }
          .pdx-next { right: 10px; }

          .pdx-image-top {
            top: 14px;
            left: 14px;
            right: 14px;
          }

          .pdx-slider-bottom {
            left: 15px;
            right: 15px;
            bottom: 14px;
          }

          .pdx-thumb {
            width: 72px;
            height: 76px;
            flex-basis: 72px;
          }

          .pdx-details {
            padding-top: 8px;
          }

          .pdx-intro h1 {
            margin-top: 18px;
            font-size: clamp(38px, 10vw, 57px);
            letter-spacing: -1.5px;
          }

          .pdx-price-block {
            margin: 24px 0 20px;
          }

          .pdx-buy-area {
            grid-template-columns: 95px minmax(0, 1fr);
            gap: 9px;
          }

          .pdx-add {
            padding: 0 12px;
            font-size: 9px;
            letter-spacing: 1px;
          }

          .pdx-services {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .pdx-services > div {
            align-items: flex-start;
            gap: 8px;
          }

          .pdx-service-icon {
            width: 34px;
            height: 34px;
            flex-basis: 34px;
          }
        }

        @media (max-width: 390px) {
          .pdx-services {
            grid-template-columns: 1fr;
          }

          .pdx-buy-area {
            grid-template-columns: 85px minmax(0, 1fr);
          }
        }
      `}</style>

      <div className="pdx-topbar">
        <Link to="/shop" className="pdx-back">
          <ArrowLeft size={16} />
          Continue shopping
        </Link>

        <span className="pdx-path">
          KALPTREE <span>/</span> COLLECTION <span>/</span> PRODUCT
        </span>
      </div>

      <section className="pdx-layout">

        {/* PRODUCT GALLERY */}
        <div className="pdx-gallery">

          <div className="pdx-gallery-heading">
            <span>PRODUCT VIEW</span>
            <span>
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(images.length || 1).padStart(2, "0")}
            </span>
          </div>

          <div
            className="pdx-slider"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {currentImage ? (
              <img
                key={currentImage.url}
                className="pdx-slide-image"
                src={currentImage.url}
                alt={currentImage.alt}
                draggable="false"
              />
            ) : (
              <div className="pdx-no-image">
                <ImageIcon size={42} />
                <span>Product image coming soon</span>
              </div>
            )}

            <div className="pdx-image-top">
              <span>THE KALPTREE EDIT</span>

              {discount > 0 && (
                <span className="pdx-discount">
                  {discount}% OFF
                </span>
              )}
            </div>

            {images.length > 1 && (
              <>
                <button
                  className="pdx-arrow pdx-prev"
                  onClick={previous}
                  aria-label="Previous image"
                  type="button"
                >
                  <ChevronLeft size={23} />
                </button>

                <button
                  className="pdx-arrow pdx-next"
                  onClick={next}
                  aria-label="Next image"
                  type="button"
                >
                  <ChevronRight size={23} />
                </button>

                <div className="pdx-slider-bottom">
                  <div className="pdx-dots">
                    {images.map((img, index) => (
                      <button
                        type="button"
                        key={img.id}
                        className={active === index ? "active" : ""}
                        onClick={() => setActive(index)}
                        aria-label={`Go to image ${index + 1}`}
                      />
                    ))}
                  </div>

                  <span>EXPLORE IMAGES</span>
                </div>
              </>
            )}
          </div>

          <div className="pdx-thumbnails">
            {images.map((img, index) => (
              <button
                type="button"
                key={img.id}
                className={`pdx-thumb ${active === index ? "selected" : ""}`}
                onClick={() => setActive(index)}
                aria-label={`Show image ${index + 1}`}
              >
                <img src={img.url} alt={img.alt} />
              </button>
            ))}
          </div>

          <div className="pdx-gallery-caption">
            <Leaf size={15} />
            <span>DISCOVER THE DETAILS. LOVE THE DIFFERENCE.</span>
          </div>
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="pdx-details">

          <div className="pdx-intro">
            <span className="pdx-overline">
              <i />
              {product.category_name || "THE KALPTREE COLLECTION"}
            </span>

            <h1>{product.title}</h1>

            {product.short_description && (
              <p className="pdx-subtitle">
                {product.short_description}
              </p>
            )}
          </div>

          <div className="pdx-price-block">
            <div className="pdx-price">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </div>

            {product.mrp &&
              Number(product.mrp) > Number(product.price) && (
                <del>
                  ₹{Number(product.mrp).toLocaleString("en-IN")}
                </del>
              )}

            {discount > 0 && (
              <span className="pdx-save">
                SAVE {discount}%
              </span>
            )}
          </div>

          <div className="pdx-divider" />

          {product.pack_size && (
            <div className="pdx-spec">
              <span>PACK SIZE</span>
              <strong>{product.pack_size}</strong>
            </div>
          )}

          {product.description && (
            <div className="pdx-description">
              <span className="pdx-section-label">
                PRODUCT STORY
              </span>
              <p>{product.description}</p>
            </div>
          )}

          <div className="pdx-availability">
            <span className={available ? "pdx-green-dot" : "pdx-red-dot"} />
            {available
              ? "Available for purchase"
              : "Currently out of stock"}
          </div>

          <div className="pdx-buy-area">

            <div className="pdx-qty">
              <button
                type="button"
                disabled={qty <= 1}
                onClick={() => setQty(Math.max(1, qty - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>

              <span>{qty}</span>

              <button
                type="button"
                disabled={!available || qty >= product.stock}
                onClick={() =>
                  setQty(Math.min(product.stock || 1, qty + 1))
                }
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              type="button"
              className="pdx-add"
              disabled={!available}
              onClick={() => {
                add(product, qty);
                setAdded(true);
              }}
            >
              <ShoppingBag size={18} />
              {available ? "ADD TO BAG" : "OUT OF STOCK"}
              {available && <ArrowRight size={18} />}
            </button>

          </div>

          {added && (
            <div className="pdx-success">
              <Check size={16} />
              Added successfully.

              <Link to="/cart">
                View your bag <ArrowRight size={14} />
              </Link>
            </div>
          )}

          <div className="pdx-services">

            <div>
              <span className="pdx-service-icon">
                <Truck size={20} />
              </span>

              <span>
                <strong>Delivery information</strong>
                <small>Shipping confirmed by our team</small>
              </span>
            </div>

            <div>
              <span className="pdx-service-icon">
                <ShieldCheck size={20} />
              </span>

              <span>
                <strong>Customer assistance</strong>
                <small>We're here to help with your order</small>
              </span>
            </div>

          </div>

          <div className="pdx-bottom-note">
            Product information is provided for general reference.
            Always follow the product label and consult a qualified
            professional when appropriate.
          </div>

        </div>
      </section>
    </main>
  );
}
