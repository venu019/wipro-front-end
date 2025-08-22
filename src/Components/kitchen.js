import React, { useEffect, useState } from "react";
import axios from "axios";

const KitchenPage = () => {
  const [orders, setOrders] = useState([]);
  const baseUrl = "http://localhost:9002/api";

  // Load active orders from backend
  useEffect(() => {
    axios.get(`${baseUrl}/orders`)
      .then(response => {
        // Filter orders that are NOT served or cancelled
        const kitchenOrders = response.data.filter(
          order => order.status !== "Served" && order.status !== "Cancelled"
        );
        setOrders(kitchenOrders);
      })
      .catch(err => console.error("Failed to load kitchen orders:", err));
  }, []);

  const statusOptions = [
    { value: "Pending", label: "Pending" },
    { value: "Preparing", label: "Preparing" },
    { value: "Out for Delivery", label: "Out for Delivery" },
    { value: "Served", label: "Served" },
    { value: "Cancelled", label: "Cancelled" },
  ];

  // Update order status in backend and locally
  const handleStatusChange = (orderId, newStatus) => {
    axios.put(`${baseUrl}/orders/${orderId}/status?status=${newStatus}`)
      .then(response => {
        setOrders(prevOrders =>
          prevOrders
            .map(order => (order.id === orderId ? response.data : order))
            .filter(order => order.status !== "Served" && order.status !== "Cancelled")
        );
      })
      .catch(err => console.error("Failed to update order status:", err));
  };

  return (
    <div className="container py-5" style={{ height: "400px" }}>
      <h2 className="text-center text-orange fw-bold mb-4">👩‍🍳 Kitchen Orders to Prepare</h2>

      {orders.length === 0 ? (
        <p className="text-center text-muted">No active orders to prepare.</p>
      ) : (
        orders.map(order => (
          <div key={order.id} className="card mb-4 shadow-sm">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Order #{order.id}</h5>
              <select
                className="form-select w-auto"
                value={order.status}
                onChange={e => handleStatusChange(order.id, e.target.value)}
              >
                {statusOptions.map(opt => (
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
                    <div>₹{(item.price * item.quantity).toFixed(2)}</div>
                  </li>
                ))}
              </ul>
              <div className="d-flex justify-content-between align-items-center">
                <h6>Total: ₹{order.total.toFixed(2)}</h6>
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
