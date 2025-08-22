import React, { useEffect, useState } from "react";
import axios from "axios";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showPayModal, setShowPayModal] = useState(false);

  const baseUrl = "http://localhost:9002/api";

  useEffect(() => {
    axios.get(`${baseUrl}/orders`)
      .then(response => setOrders(response.data))
      .catch(err => console.error("Failed to load orders:", err));
  }, []);

  const returnQtyToMenu = (cancelledOrderItems) => {
    cancelledOrderItems.forEach(item => {
      axios.get(`http://localhost:9001/api/menu/${item.menuItemId}`)
        .then(res => {
          const menuItem = res.data;
          const updatedQty = (menuItem.qty || 0) + (item.quantity || 1);
          axios.put(`http://localhost:9001/api/menu/${menuItem.id}`, { ...menuItem, qty: updatedQty })
            .catch(err => console.error("Failed to update menu item qty:", err));
        })
        .catch(err => console.error("Failed to fetch menu item:", err));
    });
  };

  const handleCancel = (id) => {
    const orderToCancel = orders.find(o => o.id === id);
    if (!orderToCancel) return;

    returnQtyToMenu(orderToCancel.items);

    axios.put(`${baseUrl}/orders/${id}/cancel`)
      .then(response => {
        const updatedOrders = orders.map(order => order.id === id ? response.data : order);
        setOrders(updatedOrders);
        alert(`Cancel request placed for Order ${id}`);
      })
      .catch(err => {
        console.error("Failed to cancel order:", err);
        alert("Failed to cancel order");
      });
  };

  const handlePay = () => {
    if (!selectedOrder) return;

    axios.put(`${baseUrl}/orders/${selectedOrder.id}/pay`)
      .then(response => {
        const updatedOrders = orders.map(order => order.id === selectedOrder.id ? response.data : order);
        setOrders(updatedOrders);
        setShowPayModal(false);
        alert(`Order ${selectedOrder.id} has been paid successfully!`);
      })
      .catch(err => {
        console.error("Failed to mark order paid:", err);
        alert("Failed to mark order paid");
      });
  };

  const openPayModal = (order) => {
    setSelectedOrder(order);
    setShowPayModal(true);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending": return "warning";
      case "Preparing": return "info";
      case "Out for Delivery": return "primary";
      case "Served": return "success";
      case "Cancelled": return "danger";
      default: return "secondary";
    }
  };
  const totalPaidAmount = orders
    .filter(o => o.paymentStatus?.toLowerCase() === "paid")
    .reduce((sum, o) => sum + (parseFloat(o.total) || 0), 0);

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 text-orange fw-bold">My Orders</h2>

      {totalPaidAmount > 0 && (
        <div className="mb-4 text-center fw-bold text-success">
          Total Paid Amount: ₹{totalPaidAmount.toFixed(2)}
        </div>
      )}

      <div className="row g-4">
        {orders.length === 0 && (
          <p className="text-center text-muted">No orders found.</p>
        )}
        {orders.map(order => {
          const customerName = order.customerName || "N/A";
          const isPaid = order.paymentStatus === "paid";
          return (
            <div className="col-md-6" key={order.id}>
              <div className="card shadow-sm border-0 order-card">
                <div className="card-body">
                  <h5 className="card-title mb-2">
                    Order #{order.id}{" "}
                    {isPaid ?
                      <span className="badge bg-success ms-2">Paid</span> :
                      <span className="badge bg-danger ms-2">Not Paid</span>}
                  </h5>
                  <p className="text-muted small mb-2">
                    Items: {order.items.map(item => (typeof item === "string" ? item : item.name || "")).join(", ")}
                  </p>
                  <p className="fw-bold">Total: ₹{order.total}</p>
                  {order.date && (
                    <p className="text-muted small mb-2">
                      Ordered on: {new Date(order.date).toLocaleString()}
                    </p>
                  )}
                  <div className="mb-3 p-2 bg-light rounded">
                    <h6 className="mb-1">Customer Details</h6>
                    <p className="mb-0"><strong>Name:</strong> {customerName}</p>
                    <p className="mb-0"><strong>Mobile No:</strong> {order.customerMobile || "N/A"}</p>
                    <p className="mb-0"><strong>Email:</strong> {order.customerEmail || "N/A"}</p>
                  </div>
                  <span className={`badge bg-${getStatusBadge(order.status)} px-3 py-2 mb-3`}>
                    {order.status}
                  </span>
                  <div className="d-flex gap-2">
                    {order.status === "Pending" && (
                      <button className="btn btn-danger btn-sm" onClick={() => handleCancel(order.id)}>
                        <i className="bi bi-x-circle"></i> Cancel
                      </button>
                    )}
                    {order.status !== "Cancelled" && !isPaid && (
                      <button className="btn btn-primary btn-sm" onClick={() => openPayModal(order)}>
                        <i className="bi bi-credit-card"></i> Pay
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showPayModal && selectedOrder && (
        <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4">
              <h5 className="mb-3">Pay for Order #{selectedOrder.id}</h5>
              <p><strong>Customer:</strong> {selectedOrder.customerName || "N/A"}</p>
              <p><strong>Total Price:</strong> ₹{selectedOrder.total}</p>
              <div className="mb-3">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=OrderID:${selectedOrder.id}`}
                  alt="QR Code"
                />
              </div>
              <div className="d-flex justify-content-end gap-3">
                <button className="btn btn-secondary" onClick={() => setShowPayModal(false)}>Cancel</button>
                <button className="btn btn-success" onClick={handlePay}>Confirm Payment</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .text-orange { color: #ff6b00 !important; }
        .btn-orange { background-color: #ff6b00; color: white; border-radius: 25px; font-weight: 500; }
        .btn-orange:hover { background-color: #e85b00; }
        .btn-outline-orange { border: 2px solid #ff6b00; color: #ff6b00; border-radius: 25px; font-weight: 500; background: white; }
        .btn-outline-orange:hover { background: #ff6b00; color: white; }
        .order-card { border-left: 5px solid #ff6b00; transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .order-card:hover { transform: translateY(-3px); box-shadow: 0 6px 12px rgba(0,0,0,0.15); }
        .modal { position: fixed; top: 0; left: 0; width: 100%; height: 100%; overflow: auto; z-index: 1050; display: flex; align-items: center; justify-content: center; }
        .modal-content img { display: block; margin: auto; }
      `}</style>
    </div>
  );
};

export default OrdersPage;
