
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Menu, X, Search } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <>
      {/* TOP BAR */}
      <div className="topline4 store-topline">
        <span>ANCIENT INGREDIENTS. EVERYDAY WELLNESS.</span>
        <i>✳</i>
        <span>WELCOME TO KALPTREE</span>
      </div>

      {/* BOOTSTRAP HEADER */}
      <header className="kt-header">
        <div className="container-fluid px-3 px-lg-5">
          <div className="row align-items-center justify-content-between flex-nowrap">

            {/* LOGO */}
            <div className="col-auto p-0">
              <Link
                to="/"
                className="kt-logo d-flex align-items-center"
                onClick={closeMenu}
              >
                <img
                  src="/kall.svg"
                  alt="Kalptree"
                  className="kt-navbar-logo"
                />
              </Link>
            </div>

            {/* DESKTOP NAVIGATION */}
            <div className="col d-none d-lg-flex justify-content-center">
              <nav className="kt-desktop-nav d-flex align-items-center">
                <NavLink to="/shop">Shop all</NavLink>
                <a href="/#collection">Our products</a>
                <a href="/#about">Our philosophy</a>
              </nav>
            </div>

            {/* RIGHT ACTIONS */}
            <div className="col-auto p-0">
              <div className="d-flex align-items-center justify-content-end kt-actions">
                <Link
                  to="/shop"
                  className="kt-search"
                  aria-label="Search products"
                >
                  <Search size={20} />
                </Link>

                <Link to="/cart" className="kt-cart">
                  <span>YOUR BAG</span>
                  <b>
                    <ShoppingBag size={19} />
                    <i>{count}</i>
                  </b>
                </Link>

                {/* MOBILE MENU */}
                <button
                  className="kt-mobile-toggle"
                  onClick={() => setOpen(!open)}
                  aria-label="Toggle menu"
                  aria-expanded={open}
                >
                  {open ? <X size={23} /> : <Menu size={23} />}
                </button>
              </div>
            </div>
          </div>

          {/* MOBILE NAVIGATION */}
          <div className={`kt-mobile-nav ${open ? "active" : ""}`}>
            <nav className="nav flex-column">
              <NavLink to="/shop" onClick={closeMenu}>
                Shop all
              </NavLink>
              <a href="/#collection" onClick={closeMenu}>
                Our products
              </a>
              <a href="/#about" onClick={closeMenu}>
                Our philosophy
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* HEADER CSS */}
      <style>{`

        /* MAIN HEADER */

        .kt-header {
          width: 100%;
          min-height: 112px;
          display: flex;
          align-items: center;
          background: #fff;
          position: relative;
          z-index: 100;
          box-sizing: border-box;
        }

        .kt-header > .container-fluid {
          width: 100%;
        }

        /* LOGO */

        .kt-logo {
          width: 280px;
          min-width: 280px;
          height: 100px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .kt-navbar-logo {
          display: block;
          width: 275px;
          height: 100px;
          max-width: none;
          object-fit: contain;
          object-position: left center;
        }

        /* NAVIGATION */

        .kt-desktop-nav {
          gap: 38px;
        }

        .kt-desktop-nav a {
          color: #343b35;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          white-space: nowrap;
          transition: color .25s ease;
        }

        .kt-desktop-nav a:hover,
        .kt-desktop-nav a.active {
          color: #08736b;
        }

        /* ACTIONS */

        .kt-actions {
          gap: 24px;
          white-space: nowrap;
        }

        .kt-search {
          color: #26332e;
          display: flex;
          align-items: center;
          text-decoration: none;
        }

        .kt-cart {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #26332e;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1px;
          text-decoration: none;
        }

        .kt-cart b {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .kt-cart i {
          font-style: normal;
        }

        /* MOBILE BUTTON */

        .kt-mobile-toggle {
          display: none;
          border: 0;
          padding: 5px;
          background: transparent;
          color: #26332e;
        }

        /* MOBILE NAV */

        .kt-mobile-nav {
          display: none;
        }

        /* LAPTOP */

        @media (max-width: 1199px) {
          .kt-logo {
            width: 225px;
            min-width: 225px;
          }

          .kt-navbar-logo {
            width: 220px;
            height: 85px;
          }

          .kt-desktop-nav {
            gap: 22px;
          }

          .kt-actions {
            gap: 16px;
          }
        }

        /* TABLET AND MOBILE */

        @media (max-width: 991.98px) {
          .kt-header {
            min-height: 88px;
          }

          .kt-logo {
            width: 205px;
            min-width: 205px;
            height: 78px;
          }

          .kt-navbar-logo {
            width: 200px;
            height: 78px;
          }

          .kt-mobile-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
          }

          .kt-cart > span {
            display: none;
          }

          .kt-actions {
            gap: 16px;
          }

          .kt-mobile-nav {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            padding: 12px 24px 20px;
            background: #fff;
            box-shadow: 0 12px 20px rgba(0,0,0,.08);
            z-index: 999;
          }

          .kt-mobile-nav.active {
            display: block;
          }

          .kt-mobile-nav a {
            padding: 14px 0;
            color: #343b35;
            text-decoration: none;
            font-size: 14px;
            border-bottom: 1px solid #eee;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 575.98px) {
          .kt-header {
            min-height: 78px;
          }

          .kt-logo {
            width: 175px;
            min-width: 175px;
            height: 65px;
          }

          .kt-navbar-logo {
            width: 170px;
            height: 65px;
          }

          .kt-actions {
            gap: 12px;
          }
        }

        @media (max-width: 380px) {
          .kt-logo {
            width: 145px;
            min-width: 145px;
          }

          .kt-navbar-logo {
            width: 140px;
            height: 58px;
          }

          .kt-actions {
            gap: 9px;
          }
        }

      `}</style>
    </>
  );
}
