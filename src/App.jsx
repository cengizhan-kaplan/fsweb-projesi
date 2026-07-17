import { useState } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import OrderForm from "./components/OrderForm";
import Success from "./components/Success";
import "./index.css";

// Router kullanmadan, sadece state ile sayfa yönetimi (prop-lifting)
export default function App() {
  const [page, setPage] = useState("home"); // "home" | "order" | "success"
  const [orderData, setOrderData] = useState(null);

  const goToOrder = () => setPage("order");
  const goHome = () => {
    setOrderData(null);
    setPage("home");
  };

  const handleOrderSuccess = (data) => {
    setOrderData(data);
    setPage("success");
  };

  return (
    <div>
      <Header page={page} />
      {page === "home" && <Home goToOrder={goToOrder} />}
      {page === "order" && <OrderForm onOrderSuccess={handleOrderSuccess} />}
      {page === "success" && (
        <Success orderData={orderData} goHome={goHome} />
      )}
    </div>
  );
}