import React, { useEffect, useState } from "react";

const KitchenPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const kitchenOrders = storedOrders.filter(
      (order) => order.status !== "Served" && order.status !== "Cancelled"
    );
    setOrders(kitchenOrders);
  }, []);

  const statusOptions = [
    { value: "Pending", label: "Pending" },
    { value: "Preparing", label: "Preparing" },
    { value: "Out for Delivery", label: "Out for Delivery" },
    { value: "Served", label: "Served" },
    { value: "Cancelled", label: "Cancelled" },
  ];

  const handleStatusChange = (orderId, newStatus) => {
    let storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const updatedOrders = storedOrders.map((order) => {
      if (order.id === orderId) {
        return { ...order, status: newStatus };
      }
      return order;
    });
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    // Refresh filtered kitchen orders for display
    setOrders(updatedOrders.filter((o) => o.status !== "Served" && o.status !== "Cancelled"));
  };

  return (
    <div className="container py-5" style={{ height: "400px" }}>
      <h2 className="text-center text-orange fw-bold mb-4">👩‍🍳 Kitchen Orders to Prepare</h2>

      {orders.length === 0 ? (
        <p className="text-center text-muted">No active orders to prepare.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="card mb-4 shadow-sm">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Order #{order.id}</h5>
              {/* Status dropdown */}
              <select
                className="form-select w-auto"
                value={order.status}
                onChange={(e) => handleStatusChange(order.id, e.target.value)}
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="card-body">
              <ul className="list-group mb-3">
                {order.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    <div>
                      <strong>{item.name}</strong> &times; {item.quantity}
                    </div>
                    <div>₹{item.price * item.quantity}</div>
                  </li>
                ))}
              </ul>
              <div className="d-flex justify-content-between align-items-center">
                <h6>Total: ₹{order.total}</h6>
              </div>
            </div>
          </div>
        ))
      )}

      <style>{`
        .text-orange { color: #ff6b00 !important; }
        .btn-orange {
          background-color: #ff6b00;
          color: white;
          border-radius: 25px;
          font-weight: 500;
          padding: 8px 20px;
          transition: background-color 0.3s ease;
        }
        .btn-orange:hover {
          background-color: #e85b00;
          color: white;
        }
      `}</style>
    </div>
  );
};

export default KitchenPage;
