import { Link, useLocation } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
export default function OrderSuccess() {
  const { state } = useLocation();
  const order = state?.order;
  return <main className="order-success"><CheckCircle2 size={52}/><span className="eyebrow">THANK YOU FOR CHOOSING KALPTREE</span><h1>Your order<br/><em>is on its way.</em></h1><p>Your order request has been received. Our team will review it and confirm the delivery details.</p>{order && <div className="order-number"><small>ORDER REFERENCE</small><b>{order.order_number}</b><strong>₹{Number(order.total).toLocaleString("en-IN")}</strong></div>}<Link to="/shop" className="button button-green">Back to the collection</Link></main>;
}
