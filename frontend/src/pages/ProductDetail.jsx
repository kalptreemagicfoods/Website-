
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  ShieldCheck,
  Leaf,
  Truck,
  Check
} from "lucide-react";

import { getProduct } from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  const { add } = useCart();

  useEffect(() => {
    setProduct(null);
    setError("");
    setSelectedImage("");
    setQty(1);
    setAdded(false);

    getProduct(slug)
      .then((data) => {
        setProduct(data);
        setSelectedImage(data.image_url || data.image || "");
      })
      .catch((e) => setError(e.message));
  }, [slug]);

  if (error) {
    return (
      <div className="pd-empty">
        <h2>Something went wrong.</h2>
        <p>{error}</p>
        <Link to="/shop" className="pd-primary-btn">
          Back to collection
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pd-loading">
        <span />
        Loading your selection...
      </div>
    );
  }

  const mainImage = product.image_url || product.image;

  const gallery = [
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
  ];

  const uniqueGallery = gallery.filter(
    (item, index, arr) =>
      arr.findIndex((img) => img.url === item.url) === index
  );

  const available = product.stock > 0;
  const discount = Number(product.discount_percentage || 0);

  return (
    <main className="pd-page">

      <div className="pd-top">
        <Link to="/shop" className="pd-back">
          <ArrowLeft size={16} />
          Back to collection
        </Link>

        <div className="pd-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/shop">Shop</Link>
          <span>/</span>
          <span>{product.title}</span>
        </div>
      </div>

      <section className="pd-product-layout">

        {/* PRODUCT GALLERY */}
        <div className="pd-gallery">

          <div className="pd-main-image">

            {selectedImage ? (
              <img
                src={selectedImage}
                alt={product.image_alt || product.title}
                key={selectedImage}
              />
            ) : (
              <div className="pd-no-image">
                <Leaf size={42} />
                <span>Kalptree Collection</span>
              </div>
            )}

            {discount > 0 && (
              <span className="pd-sale-badge">
                SAVE {discount}%
              </span>
            )}

            <span className="pd-image-caption">
              KALPTREE COLLECTION
            </span>
          </div>

          {uniqueGallery.length > 1 && (
            <div className="pd-thumbnails">
              {uniqueGallery.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedImage(item.url)}
                  className={`pd-thumbnail ${
                    selectedImage === item.url ? "active" : ""
                  }`}
                  aria-label={`View product image ${index + 1}`}
                  aria-pressed={selectedImage === item.url}
                >
                  <img src={item.url} alt={item.alt} />
                </button>
              ))}
            </div>
          )}

          <div className="pd-gallery-note">
            <ShieldCheck size={16} />
            Carefully selected for your everyday wellness
          </div>

        </div>

        {/* PRODUCT INFORMATION */}
        <div className="pd-info">

          <div className="pd-category">
            <span />
            {product.category_name || "KALPTREE COLLECTION"}
          </div>

          <h1>{product.title}</h1>

          {product.short_description && (
            <p className="pd-subtitle">
              {product.short_description}
            </p>
          )}

          <div className="pd-price-area">
            <div className="pd-price">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </div>

            {product.mrp &&
              Number(product.mrp) > Number(product.price) && (
                <>
                  <del>
                    ₹{Number(product.mrp).toLocaleString("en-IN")}
                  </del>
                  <span className="pd-saving">
                    {discount}% OFF
                  </span>
                </>
              )}
          </div>

          <div className="pd-divider" />

          {product.pack_size && (
            <div className="pd-pack">
              <span>PACK SIZE</span>
              <strong>{product.pack_size}</strong>
            </div>
          )}

          {product.description && (
            <div className="pd-description">
              <h3>Product details</h3>
              <p>{product.description}</p>
            </div>
          )}

          <div className="pd-stock">
            {available ? (
              <>
                <Check size={15} />
                Available for order
              </>
            ) : (
              <>
                <span className="pd-stock-dot" />
                Currently out of stock
              </>
            )}
          </div>

          <div className="pd-purchase">

            <div className="pd-quantity">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty(Math.max(1, qty - 1))}
                disabled={qty <= 1}
              >
                <Minus size={15} />
              </button>

              <span>{qty}</span>

              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() =>
                  setQty(Math.min(product.stock || 1, qty + 1))
                }
                disabled={!available || qty >= product.stock}
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              type="button"
              className="pd-add-button"
              disabled={!available}
              onClick={() => {
                add(product, qty);
                setAdded(true);
              }}
            >
              <ShoppingBag size={18} />
              {available ? "Add to bag" : "Out of stock"}
            </button>

          </div>

          {added && (
            <div className="pd-added-message">
              <Check size={16} />
              Added to your bag.
              <Link to="/cart">View bag <ArrowLeft size={13} /></Link>
            </div>
          )}

          <div className="pd-benefits">

            <div>
              <Truck size={19} />
              <span>
                <strong>Delivery details</strong>
                <small>Confirmed by our store team</small>
              </span>
            </div>

            <div>
              <ShieldCheck size={19} />
              <span>
                <strong>Order assistance</strong>
                <small>Support from our team</small>
              </span>
            </div>

          </div>

          <div className="pd-disclaimer">
            <Leaf size={17} />
            <p>
              Product information is provided for general reference.
              Always follow the product label and consult a qualified
              professional when appropriate.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}
