
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag } from "lucide-react";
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
      <div className="empty-state">
        {error} <Link to="/shop">Back to shop</Link>
      </div>
    );
  }

  if (!product) {
    return <div className="empty-state">Loading product…</div>;
  }

  const mainImage = product.image_url || product.image;

  const gallery = [
    ...(mainImage ? [{ id: "main", url: mainImage, alt: product.image_alt || product.title }] : []),
    ...(product.gallery_images || [])
      .filter((item) => item.image_url || item.image)
      .map((item) => ({
        id: item.id,
        url: item.image_url || item.image,
        alt: item.image_alt || product.title,
      })),
  ];

  const uniqueGallery = gallery.filter(
    (item, index, arr) => arr.findIndex((img) => img.url === item.url) === index
  );

  const available = product.stock > 0;

  return (
    <main className="section-wrap detail-page">
      <Link to="/shop" className="back-link">
        <ArrowLeft size={16} /> Back to collection
      </Link>

      <div className="detail-layout">
        <div className="detail-gallery">
          <div className="detail-image">
            {selectedImage && (
              <img
                src={selectedImage}
                alt={product.image_alt || product.title}
              />
            )}

            {Number(product.discount_percentage || 0) > 0 && (
              <span className="discount-pill detail-discount">
                {product.discount_percentage}% OFF
              </span>
            )}
          </div>

          {uniqueGallery.length > 1 && (
            <div className="product-thumbnails">
              {uniqueGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`product-thumbnail ${
                    selectedImage === item.url ? "active" : ""
                  }`}
                  onClick={() => setSelectedImage(item.url)}
                  aria-label={`View ${item.alt}`}
                >
                  <img src={item.url} alt={item.alt} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <span className="eyebrow">
            {product.category_name || "KALPTREE COLLECTION"}
          </span>

          <h1>{product.title}</h1>
          <p className="detail-subtitle">{product.short_description}</p>

          <div className="detail-price">
            <strong>
              ₹{Number(product.price).toLocaleString("en-IN")}
            </strong>

            {product.mrp && Number(product.mrp) > Number(product.price) && (
              <>
                <del>
                  ₹{Number(product.mrp).toLocaleString("en-IN")}
                </del>
                <span className="detail-discount-text">
                  SAVE {product.discount_percentage}%
                </span>
              </>
            )}
          </div>

          {product.pack_size && (
            <div className="detail-pack">
              PACK SIZE <b>{product.pack_size}</b>
            </div>
          )}

          <p className="detail-description">{product.description}</p>

          <div className="quantity-row">
            <div className="quantity-control">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>
                <Minus size={15} />
              </button>

              <span>{qty}</span>

              <button
                onClick={() => setQty(Math.min(product.stock || 1, qty + 1))}
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              className="button button-green add-button"
              disabled={!available}
              onClick={() => {
                add(product, qty);
                setAdded(true);
              }}
            >
              <ShoppingBag size={17} />
              {available ? "Add to bag" : "Out of stock"}
            </button>
          </div>

          {added && (
            <p className="success-note">
              Added to your bag. <Link to="/cart">View bag</Link>
            </p>
          )}

          <div className="detail-note">
            <span>✳</span>
            <p>
              Product information is provided for general reference. Always
              follow the product label and consult a qualified professional
              when appropriate.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
