import React, { useEffect, useState } from "react";
import axios from "axios";

const KitchenPage = () => {
  const [orders, setOrders] = useState([]);
  const baseUrl = "http://localhost:9002/api";

  // Load active orders from backend
  useEffect(() => {
    axios.get(`${baseUrl}/orders`)
      .then(response => {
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

  // UI Rendering
  return (
    <div className="container py-5">
      <h2 className="text-center text-orange fw-bold mb-4">👩‍🍳 Kitchen Orders to Prepare</h2>

      {orders.length === 0 ? (
        <p className="text-center text-muted">No active orders to prepare.</p>
      ) : (
        <div className="row g-4">
          {orders.map(order => (
            <div key={order.id} className="col-lg-6">
              <div className="card mb-4 shadow-sm rounded-4 h-100">
                <div className="card-header d-flex justify-content-between align-items-center bg-light border-0">
                  <div className="fw-bold">
                    Order <span className="text-orange">#{order.id}</span>
                  </div>
                  <select
                    className="form-select w-auto"
                    value={order.status}
                    onChange={e => handleStatusChange(order.id, e.target.value)}
                    aria-label="Order Status"
                  >
                    {statusOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="card-body">
                  <table className="table mb-4 table-sm">
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th className="text-center">Qty</th>
                        <th className="text-end">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items.map((item, idx) => (
                        <tr key={idx}>
                          <td>{item.name}</td>
                          <td className="text-center">{item.quantity}</td>
                          <td className="text-end">₹{(item.price * item.quantity).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="badge bg-info text-dark px-3 py-2 fw-semibold">{order.status}</span>
                    <h6 className="mb-0 fw-bold text-orange">Total: ₹{order.total.toFixed(2)}</h6>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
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
        .card-header {
          border-bottom: 1px solid #eee;
        }
        .rounded-4 {
          border-radius: 1.25rem !important;
        }
        .table-sm > :not(caption) > * > * {
          padding: 0.4rem 0.7rem;
        }
      `}</style>
    </div>
  );
};

export default KitchenPage;
