import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import ScrollEffects from "./components/ScrollEffects";

function Layout() {
  return <><ScrollEffects/><Header/><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/shop" element={<Shop/>}/>
    <Route path="/product/:slug" element={<ProductDetail/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route path="/checkout" element={<Checkout/>}/>
    <Route path="/order-success" element={<OrderSuccess/>}/>
    <Route path="*" element={<main className="empty-state"><h1>Page not found</h1><a href="/">Return home</a></main>}/>
  </Routes><Footer/></>;
}
export default function App() {
  return <BrowserRouter><CartProvider><Layout/></CartProvider></BrowserRouter>;
}
