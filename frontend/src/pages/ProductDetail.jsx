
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
  Maximize2,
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
    setProduct(null);
    setError("");
    setActive(0);
    setQty(1);
    setAdded(false);

    getProduct(slug)
      .then(setProduct)
      .catch((e) => setError(e.message));
  }, [slug]);

  if (error) {
    return (
      <div className="pdx-message">
        <h2>Product unavailable</h2>
        <p>{error}</p>
        <Link to="/shop">Back to collection</Link>
      </div>
    );
  }

  if (!product) {
    return <div className="pdx-loading">Preparing your selection...</div>;
  }

  const mainImage = product.image_url || product.image;

  const images = [
    ...(mainImage
      ? [{
          id: "main",
          url: mainImage,
          alt: product.image_alt || product.title
        }]
      : []),
    ...(product.gallery_images || [])
      .filter((item) => item.image_url || item.image)
      .map((item) => ({
        id: item.id,
        url: item.image_url || item.image,
        alt: item.image_alt || product.title
      }))
  ].filter(
    (item, index, arr) =>
      arr.findIndex((img) => img.url === item.url) === index
  );

  const currentImage = images[active];
  const available = product.stock > 0;
  const discount = Number(product.discount_percentage || 0);

  const previous = () => {
    setActive((old) => (old - 1 + images.length) % images.length);
  };

  const next = () => {
    setActive((old) => (old + 1) % images.length);
  };

  return (
    <main className="pdx-page">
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

          <div className="pdx-slider">
            {currentImage ? (
              <img
                key={currentImage.url}
                className="pdx-slide-image"
                src={currentImage.url}
                alt={currentImage.alt}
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
                <span className="pdx-discount">{discount}% OFF</span>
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
              <span className="pdx-save">SAVE {discount}%</span>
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
              <span className="pdx-section-label">PRODUCT STORY</span>
              <p>{product.description}</p>
            </div>
          )}

          <div className="pdx-availability">
            <span className={available ? "pdx-green-dot" : "pdx-red-dot"} />
            {available ? "Available for purchase" : "Currently out of stock"}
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
              <span className="pdx-service-icon"><Truck size={20} /></span>
              <span>
                <strong>Delivery information</strong>
                <small>Shipping confirmed by our team</small>
              </span>
            </div>

            <div>
              <span className="pdx-service-icon"><ShieldCheck size={20} /></span>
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
