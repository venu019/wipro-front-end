// // import React, { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";

// // const CartPage = () => {
// //   const [cartItems, setCartItems] = useState([]);
// //   const navigate = useNavigate();

// //   // Load cart items and current menu items for qty validation
// //   const [menuItems, setMenuItems] = useState([]);

// //   // Customer details modal state
// //   const [showCustomerForm, setShowCustomerForm] = useState(false);
// //   const [customerData, setCustomerData] = useState({
// //     name: "",
// //     email: "",
// //     mobile: "",
// //   });

// //   useEffect(() => {
// //     const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
// //     setCartItems(savedCart);

// //     const storedMenuItems = JSON.parse(localStorage.getItem("menuItems")) || [];
// //     setMenuItems(storedMenuItems);
// //   }, []);

// //   // Update cart in state and localStorage
// //   const updateCart = (newCart) => {
// //     setCartItems(newCart);
// //     localStorage.setItem("cartItems", JSON.stringify(newCart));
// //   };

// //   // Helper to get max available qty of an item from menu based on name or id
// //   const getAvailableQty = (item) => {
// //     const menuItem = menuItems.find(
// //       (mItem) => mItem.name === item.name || mItem.id === item.id
// //     );
// //     if (!menuItem) return 0;
// //     return parseInt(menuItem.qty, 10) || 0;
// //   };

// //   const handleIncrease = (index) => {
// //     const newCart = [...cartItems];
// //     const item = newCart[index];
// //     const availableQty = getAvailableQty(item);

// //     if (item.quantity < availableQty) {
// //       item.quantity += 1;
// //       updateCart(newCart);
// //     } else {
// //       alert(`Cannot add more than available quantity (${availableQty}) for "${item.name}".`);
// //     }
// //   };

// //   const handleDecrease = (index) => {
// //     const newCart = [...cartItems];
// //     if (newCart[index].quantity > 1) {
// //       newCart[index].quantity -= 1;
// //       updateCart(newCart);
// //     }
// //   };

// //   const handleRemove = (index) => {
// //     const newCart = cartItems.filter((_, i) => i !== index);
// //     updateCart(newCart);
// //   };

// //   // Validate cart & show customer form modally before placing order
// //   const handlePlaceOrderClick = () => {
// //     if (cartItems.length === 0) {
// //       alert("Your cart is empty.");
// //       return;
// //     }
// //     // Validate quantities
// //     for (let cartItem of cartItems) {
// //       const availableQty = getAvailableQty(cartItem);
// //       if (cartItem.quantity > availableQty) {
// //         alert(
// //           `Order quantity for "${cartItem.name}" exceeds available stock (${availableQty}). Please adjust your cart.`
// //         );
// //         return;
// //       }
// //     }
// //     setShowCustomerForm(true);
// //   };

// //   // Handle customer form input changes
// //   const handleCustomerChange = (e) => {
// //     const { name, value } = e.target;
// //     setCustomerData((prev) => ({ ...prev, [name]: value }));
// //   };

// //   // Submit order with customer details
// //   const handleSubmitOrder = (e) => {
// //     e.preventDefault();

// //     const currentOrders = JSON.parse(localStorage.getItem("orders")) || [];

// //     const newOrder = {
// //       id: `ORD${Date.now()}`,
// //       items: cartItems.map(({ id, name, quantity, price }) => ({
// //         id,
// //         name,
// //         quantity,
// //         price,
// //       })),
// //       total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
// //       status: "Pending",
// //       date: new Date().toISOString(),
// //       customerName: customerData.name.trim(),
// //       customerEmail: customerData.email.trim(),
// //       customerMobile: customerData.mobile.trim(),
// //     };

// //     localStorage.setItem("orders", JSON.stringify([newOrder, ...currentOrders]));

// //     // Update quantities in menuItems after placing order
// //     const updatedMenuItems = menuItems.map((menuItem) => {
// //       const orderedItem = cartItems.find(
// //         (ci) => ci.name === menuItem.name || ci.id === menuItem.id
// //       );
// //       if (orderedItem) {
// //         return {
// //           ...menuItem,
// //           qty: Math.max(0, parseInt(menuItem.qty, 10) - orderedItem.quantity),
// //         };
// //       }
// //       return menuItem;
// //     });
// //     localStorage.setItem("menuItems", JSON.stringify(updatedMenuItems));
// //     setMenuItems(updatedMenuItems);

// //     // Clear cart
// //     updateCart([]);
// //     alert("Order placed successfully!");
// //     setShowCustomerForm(false);
// //     navigate("/orders");
// //   };

// //   const totalAmount = cartItems.reduce(
// //     (sum, item) => sum + item.price * item.quantity,
// //     0
// //   );

// //   return (
// //     <div className="container py-5">
// //       {/* Banner */}
// //       <div
// //         className="cart-banner rounded shadow-sm d-flex align-items-center justify-content-center mb-5"
// //         style={{
// //           backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/5add65c6f407b40b053f74da/1597699744372-KWECTP1FBNQM7OIQO58W/Popeyes_pattern.jpg?format=2500w')`,
// //           backgroundRepeat: "repeat",
// //           color: "black",
// //           height: "120px",
// //           fontSize: "2rem",
// //           fontWeight: "700",
// //           textAlign: "center",
// //           userSelect: "none",
// //           borderRadius: "15px",
// //         }}
// //       >
// //         Your Cart - Review & Place Order
// //       </div>

// //       {cartItems.length === 0 ? (
// //         <p className="text-center text-muted">Your cart is empty.</p>
// //       ) : (
// //         <>
// //           <div className="table-responsive shadow-sm p-3 mb-4 rounded" style={{ background: "#fff8f0" }}>
// //             <table className="table align-middle">
// //               <thead className="table-warning">
// //                 <tr>
// //                   <th>Item</th>
// //                   <th>Price (₹)</th>
// //                   <th>Quantity</th>
// //                   <th>Total (₹)</th>
// //                   <th>Actions</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {cartItems.map((item, idx) => {
// //                   const availableQty = getAvailableQty(item);
// //                   return (
// //                     <tr key={idx}>
// //                       <td>{item.name}</td>
// //                       <td>{item.price}</td>
// //                       <td>
// //                         <div className="d-flex align-items-center gap-2">
// //                           <button
// //                             className="btn btn-sm btn-outline-orange"
// //                             onClick={() => handleDecrease(idx)}
// //                           >
// //                             -
// //                           </button>
// //                           <span>{item.quantity}</span>
// //                           <button
// //                             className="btn btn-sm btn-outline-orange"
// //                             onClick={() => handleIncrease(idx)}
// //                             title={`Max available: ${availableQty}`}
// //                             disabled={item.quantity >= availableQty}
// //                           >
// //                             +
// //                           </button>
// //                         </div>
// //                       </td>
// //                       <td>{item.price * item.quantity}</td>
// //                       <td>
// //                         <button
// //                           className="btn btn-sm btn-danger"
// //                           onClick={() => handleRemove(idx)}
// //                         >
// //                           Remove
// //                         </button>
// //                       </td>
// //                     </tr>
// //                   );
// //                 })}
// //                 <tr>
// //                   <td colSpan="3" className="text-end fw-bold">
// //                     Total:
// //                   </td>
// //                   <td colSpan="2" className="fw-bold">
// //                     ₹{totalAmount}
// //                   </td>
// //                 </tr>
// //               </tbody>
// //             </table>
// //           </div>

// //           <div className="text-center">
// //             <button
// //               className="btn btn-orange px-5 py-3 fw-semibold fs-5"
// //               onClick={handlePlaceOrderClick}
// //               style={{ borderRadius: "35px" }}
// //             >
// //               Place Order
// //             </button>
// //           </div>
// //         </>
// //       )}

// //       {/* Customer Details Modal */}
// //       {showCustomerForm && (
// //         <div
// //           className="modal d-block"
// //           tabIndex="-1"
// //           style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
// //         >
// //           <div className="modal-dialog modal-dialog-centered">
// //             <form className="modal-content p-4" onSubmit={handleSubmitOrder}>
// //               <div className="modal-header border-0 pb-0">
// //                 <h5 className="modal-title text-orange fw-bold">
// //                   Enter Customer Details
// //                 </h5>
// //                 <button
// //                   type="button"
// //                   className="btn-close"
// //                   onClick={() => setShowCustomerForm(false)}
// //                   aria-label="Close"
// //                 ></button>
// //               </div>

// //               <div className="modal-body pt-0">
// //                 <div className="mb-3">
// //                   <label htmlFor="customerName" className="form-label fw-semibold">
// //                     Name
// //                   </label>
// //                   <input
// //                     type="text"
// //                     id="customerName"
// //                     name="name"
// //                     className="form-control"
// //                     required
// //                     value={customerData.name}
// //                     onChange={handleCustomerChange}
// //                     placeholder="Enter your name"
// //                   />
// //                 </div>
// //                 <div className="mb-3">
// //                   <label htmlFor="customerMobile" className="form-label fw-semibold">
// //                     Mobile No
// //                   </label>
// //                   <input
// //                     type="tel"
// //                     id="customerMobile"
// //                     name="mobile"
// //                     className="form-control"
// //                     required
// //                     pattern="^\d{10}$"
// //                     title="Enter a valid 10-digit mobile number"
// //                     value={customerData.mobile}
// //                     onChange={handleCustomerChange}
// //                     placeholder="Enter your mobile number"
// //                   />
// //                 </div>
// //                 <div className="mb-3">
// //                   <label htmlFor="customerEmail" className="form-label fw-semibold">
// //                     Email
// //                   </label>
// //                   <input
// //                     type="email"
// //                     id="customerEmail"
// //                     name="email"
// //                     className="form-control"
// //                     required
// //                     value={customerData.email}
// //                     onChange={handleCustomerChange}
// //                     placeholder="Enter your email"
// //                   />
// //                 </div>
// //               </div>

// //               <div className="modal-footer border-0 pt-0">
// //                 <button
// //                   type="button"
// //                   className="btn btn-secondary rounded-pill px-4 py-2"
// //                   onClick={() => setShowCustomerForm(false)}
// //                 >
// //                   Cancel
// //                 </button>
// //                 <button
// //                   type="submit"
// //                   className="btn btn-orange rounded-pill px-4 py-2 fw-semibold"
// //                 >
// //                   Submit Order
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}

// //       {/* Styles */}
// //       <style>{`
// //         .text-orange { color: #ff6b00 !important; }
// //         .btn-orange { 
// //           background: #ff6b00; 
// //           color: #fff; 
// //           border-radius: 25px; 
// //           font-weight: 500; 
// //           transition: background-color 0.3s ease;
// //         }
// //         .btn-orange:hover { background: #e85b00; }
// //         .btn-outline-orange { 
// //           border: 2px solid #ff6b00; 
// //           color: #ff6b00; 
// //           border-radius: 25px; 
// //           background: white; 
// //           transition: background-color 0.3s ease, color 0.3s ease;
// //         }
// //         .btn-outline-orange:hover { 
// //           background: #ff6b00; 
// //           color: #fff; 
// //         }
// //         .modal {
// //           position: fixed;
// //           top: 0; left: 0; width: 100%; height: 100%;
// //           overflow: auto;
// //           z-index: 1050;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           background: rgba(0,0,0,0.5);
// //         }
// //       `}</style>
// //     </div>
// //   );
// // };

// // export default CartPage;
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const CartPage = () => {
//   const [cartItems, setCartItems] = useState([]);
//   const [menuItems, setMenuItems] = useState([]);
//   const [showCustomerForm, setShowCustomerForm] = useState(false);
//   const [customerData, setCustomerData] = useState({
//     name: "",
//     email: "",
//     mobile: "",
//   });
//   const navigate = useNavigate();

//   const baseUrl = "http://localhost:9001/api";

//   useEffect(() => {
//     const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
//     setCartItems(savedCart);

//     axios.get(`${baseUrl}/menu`)
//       .then(res => setMenuItems(res.data))
//       .catch(err => console.error("Failed to load menu:", err));
//   }, []);

//   const updateCart = (newCart) => {
//     setCartItems(newCart);
//     localStorage.setItem("cartItems", JSON.stringify(newCart));
//   };

//   const getAvailableQty = (item) => {
//     const menuItem = menuItems.find(
//       mItem => mItem.name === item.name || mItem.id === item.id
//     );
//     if (!menuItem) return 0;
//     return parseInt(menuItem.qty, 10) || 0;
//   };

//   const handleIncrease = (index) => {
//     const newCart = [...cartItems];
//     const item = newCart[index];
//     const availableQty = getAvailableQty(item);

//     if (item.quantity < availableQty) {
//       item.quantity += 1;
//       updateCart(newCart);
//     } else {
//       alert(`Cannot add more than available quantity (${availableQty}) for "${item.name}".`);
//     }
//   };

//   const handleDecrease = (index) => {
//     const newCart = [...cartItems];
//     if (newCart[index].quantity > 1) {
//       newCart[index].quantity -= 1;
//       updateCart(newCart);
//     }
//   };

//   const handleRemove = (index) => {
//     const newCart = cartItems.filter((_, i) => i !== index);
//     updateCart(newCart);
//   };

//   const handlePlaceOrderClick = () => {
//     if (cartItems.length === 0) {
//       alert("Your cart is empty.");
//       return;
//     }
//     for (let cartItem of cartItems) {
//       const availableQty = getAvailableQty(cartItem);
//       if (cartItem.quantity > availableQty) {
//         alert(`Order quantity for "${cartItem.name}" exceeds available stock (${availableQty}). Please adjust your cart.`);
//         return;
//       }
//     }
//     setShowCustomerForm(true);
//   };

//   const handleCustomerChange = (e) => {
//     const { name, value } = e.target;
//     setCustomerData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmitOrder = (e) => {
//     e.preventDefault();

//     const newOrder = {
//       items: cartItems.map(({ id, name, quantity, price }) => ({
//         menuItemId: id,
//         name,
//         quantity,
//         price,
//       })),
//       total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
//       status: "Pending",
//       date: new Date().toISOString(),
//       customerName: customerData.name.trim(),
//       customerEmail: customerData.email.trim(),
//       customerMobile: customerData.mobile.trim(),
//       paymentStatus: "unpaid"
//     };

//     axios.post("http://localhost:9002/api/orders", newOrder)
//       .then(() => {
//         alert("Order placed successfully!");
//         localStorage.setItem("cartItems", JSON.stringify([]));
//         setCartItems([]);
//         setShowCustomerForm(false);
//         navigate("/orders");
//       })
//       .catch(err => {
//         console.error("Failed to place order:", err);
//         alert("Failed to place order.");
//       });
//   };

//   return (
//     <div className="container py-5">
//       <div
//         className="cart-banner rounded shadow-sm d-flex align-items-center justify-content-center mb-5"
//         style={{
//           backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/5add65c6f407b40b053f74da/1597699744372-KWECTP1FBNQM7OIQO58W/Popeyes_pattern.jpg?format=2500w')`,
//           backgroundRepeat: "repeat",
//           color: "black",
//           height: "120px",
//           fontSize: "2rem",
//           fontWeight: "700",
//           textAlign: "center",
//           userSelect: "none",
//           borderRadius: "15px",
//         }}
//       >
//         Your Cart - Review & Place Order
//       </div>

//       {cartItems.length === 0 ? (
//         <p className="text-center text-muted">Your cart is empty.</p>
//       ) : (
//         <>
//           <div className="table-responsive shadow-sm p-3 mb-4 rounded" style={{ background: "#fff8f0" }}>
//             <table className="table align-middle">
//               <thead className="table-warning">
//                 <tr>
//                   <th>Item</th>
//                   <th>Price (₹)</th>
//                   <th>Quantity</th>
//                   <th>Total (₹)</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {cartItems.map((item, idx) => {
//                   const availableQty = getAvailableQty(item);
//                   return (
//                     <tr key={idx}>
//                       <td>{item.name}</td>
//                       <td>{item.price}</td>
//                       <td>
//                         <div className="d-flex align-items-center gap-2">
//                           <button
//                             className="btn btn-sm btn-outline-orange"
//                             onClick={() => handleDecrease(idx)}
//                           >
//                             -
//                           </button>
//                           <span>{item.quantity}</span>
//                           <button
//                             className="btn btn-sm btn-outline-orange"
//                             onClick={() => handleIncrease(idx)}
//                             title={`Max available: ${availableQty}`}
//                             disabled={item.quantity >= availableQty}
//                           >
//                             +
//                           </button>
//                         </div>
//                       </td>
//                       <td>{item.price * item.quantity}</td>
//                       <td>
//                         <button
//                           className="btn btn-sm btn-danger"
//                           onClick={() => handleRemove(idx)}
//                         >
//                           Remove
//                         </button>
//                       </td>
//                     </tr>
//                   );
//                 })}
//                 <tr>
//                   <td colSpan="3" className="text-end fw-bold">
//                     Total:
//                   </td>
//                   <td colSpan="2" className="fw-bold">
//                     ₹{totalAmount}
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>

//           <div className="text-center">
//             <button
//               className="btn btn-orange px-5 py-3 fw-semibold fs-5"
//               onClick={handlePlaceOrderClick}
//               style={{ borderRadius: "35px" }}
//             >
//               Place Order
//             </button>
//           </div>
//         </>
//       )}

//       {/* Customer Details Modal */}
//       {showCustomerForm && (
//         <div
//           className="modal d-block"
//           tabIndex="-1"
//           style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
//         >
//           <div className="modal-dialog modal-dialog-centered">
//             <form className="modal-content p-4" onSubmit={handleSubmitOrder}>
//               <div className="modal-header border-0 pb-0">
//                 <h5 className="modal-title text-orange fw-bold">
//                   Enter Customer Details
//                 </h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowCustomerForm(false)}
//                   aria-label="Close"
//                 ></button>
//               </div>

//               <div className="modal-body pt-0">
//                 <div className="mb-3">
//                   <label htmlFor="customerName" className="form-label fw-semibold">
//                     Name
//                   </label>
//                   <input
//                     type="text"
//                     id="customerName"
//                     name="name"
//                     className="form-control"
//                     required
//                     value={customerData.name}
//                     onChange={handleCustomerChange}
//                     placeholder="Enter your name"
//                   />
//                 </div>
//                 <div className="mb-3">
//                   <label htmlFor="customerMobile" className="form-label fw-semibold">
//                     Mobile No
//                   </label>
//                   <input
//                     type="tel"
//                     id="customerMobile"
//                     name="mobile"
//                     className="form-control"
//                     required
//                     pattern="^\d{10}$"
//                     title="Enter a valid 10-digit mobile number"
//                     value={customerData.mobile}
//                     onChange={handleCustomerChange}
//                     placeholder="Enter your mobile number"
//                   />
//                 </div>
//                 <div className="mb-3">
//                   <label htmlFor="customerEmail" className="form-label fw-semibold">
//                     Email
//                   </label>
//                   <input
//                     type="email"
//                     id="customerEmail"
//                     name="email"
//                     className="form-control"
//                     required
//                     value={customerData.email}
//                     onChange={handleCustomerChange}
//                     placeholder="Enter your email"
//                   />
//                 </div>
//               </div>

//               <div className="modal-footer border-0 pt-0">
//                 <button
//                   type="button"
//                   className="btn btn-secondary rounded-pill px-4 py-2"
//                   onClick={() => setShowCustomerForm(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="btn btn-orange rounded-pill px-4 py-2 fw-semibold"
//                 >
//                   Submit Order
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Styles */}
//       <style>{`
//         .text-orange { color: #ff6b00 !important; }
//         .btn-orange { 
//           background: #ff6b00; 
//           color: #fff; 
//           border-radius: 25px; 
//           font-weight: 500; 
//           transition: background-color 0.3s ease;
//         }
//         .btn-orange:hover { background: #e85b00; }
//         .btn-outline-orange { 
//           border: 2px solid #ff6b00; 
//           color: #ff6b00; 
//           border-radius: 25px; 
//           background: white; 
//           transition: background-color 0.3s ease, color 0.3s ease;
//         }
//         .btn-outline-orange:hover { 
//           background: #ff6b00; 
//           color: #fff; 
//         }
//         .modal {
//           position: fixed;
//           top: 0; left: 0; width: 100%; height: 100%;
//           overflow: auto;
//           z-index: 1050;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: rgba(0,0,0,0.5);
//         }
//       `}</style>
//     </div>
//   );
// };

// export default CartPage;
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [customerData, setCustomerData] = useState({
    name: "",
    email: "",
    mobile: "",
  });
  const navigate = useNavigate();

  const menuServiceUrl = "http://localhost:9001/api/menu";
  const orderServiceUrl = "http://localhost:9002/api/orders";

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(savedCart);

    axios
      .get(menuServiceUrl)
      .then((res) => setMenuItems(res.data))
      .catch((err) => console.error("Failed to load menu:", err));
  }, []);

  const updateCart = (newCart) => {
    setCartItems(newCart);
    localStorage.setItem("cartItems", JSON.stringify(newCart));
  };

  const getAvailableQty = (item) => {
    const menuItem = menuItems.find(
      (mItem) => mItem.name === item.name || mItem.id === item.id
    );
    if (!menuItem) return 0;
    return parseInt(menuItem.qty, 10) || 0;
  };

  const handleIncrease = (index) => {
    const newCart = [...cartItems];
    const item = newCart[index];
    const availableQty = getAvailableQty(item);

    if (item.quantity < availableQty) {
      item.quantity += 1;
      updateCart(newCart);
    } else {
      alert(
        `Cannot add more than available quantity (${availableQty}) for "${item.name}".`
      );
    }
  };

  const handleDecrease = (index) => {
    const newCart = [...cartItems];
    if (newCart[index].quantity > 1) {
      newCart[index].quantity -= 1;
      updateCart(newCart);
    }
  };

  const handleRemove = (index) => {
    const newCart = cartItems.filter((_, i) => i !== index);
    updateCart(newCart);
  };

  const handlePlaceOrderClick = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    for (let cartItem of cartItems) {
      const availableQty = getAvailableQty(cartItem);
      if (cartItem.quantity > availableQty) {
        alert(
          `Order quantity for "${cartItem.name}" exceeds available stock (${availableQty}). Please adjust your cart.`
        );
        return;
      }
    }
    setShowCustomerForm(true);
  };

  const handleCustomerChange = (e) => {
    const { name, value } = e.target;
    setCustomerData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();

    const newOrder = {
      customerName: customerData.name.trim(),
      customerEmail: customerData.email.trim(),
      customerMobile: customerData.mobile.trim(),
      items: cartItems.map(({ id, name, quantity, price }) => ({
        menuItemId: id,     // changed from id to menuItemId
        name,
        quantity,
        price,
      })),
      total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: "Pending",
      date: new Date().toISOString(),
      paymentStatus: "UNPAID"
    };


    axios
      .post(orderServiceUrl, newOrder)
      .then(() => {
        alert("Order placed successfully!");
        localStorage.setItem("cartItems", JSON.stringify([]));
        setCartItems([]);
        setShowCustomerForm(false);
        navigate("/orders");
      })
      .catch((err) => {
        console.error("Failed to place order:", err);
        alert("Failed to place order.");
      });
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container py-5">
      {/* Banner */}
      <div
        className="cart-banner rounded shadow-sm d-flex align-items-center justify-content-center mb-5"
        style={{
          backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/5add65c6f407b40b053f74da/1597699744372-KWECTP1FBNQM7OIQO58W/Popeyes_pattern.jpg?format=2500w')`,
          backgroundRepeat: "repeat",
          color: "black",
          height: "120px",
          fontSize: "2rem",
          fontWeight: "700",
          textAlign: "center",
          userSelect: "none",
          borderRadius: "15px",
        }}
      >
        Your Cart - Review & Place Order
      </div>

      {cartItems.length === 0 ? (
        <p className="text-center text-muted">Your cart is empty.</p>
      ) : (
        <>
          <div
            className="table-responsive shadow-sm p-3 mb-4 rounded"
            style={{ background: "#fff8f0" }}
          >
            <table className="table align-middle">
              <thead className="table-warning">
                <tr>
                  <th>Item</th>
                  <th>Price (₹)</th>
                  <th>Quantity</th>
                  <th>Total (₹)</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, idx) => {
                  const availableQty = getAvailableQty(item);
                  return (
                    <tr key={idx}>
                      <td>{item.name}</td>
                      <td>{item.price}</td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <button
                            className="btn btn-sm btn-outline-orange"
                            onClick={() => handleDecrease(idx)}
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            className="btn btn-sm btn-outline-orange"
                            onClick={() => handleIncrease(idx)}
                            title={`Max available: ${availableQty}`}
                            disabled={item.quantity >= availableQty}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>{item.price * item.quantity}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleRemove(idx)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  );
                })}
                <tr>
                  <td colSpan="3" className="text-end fw-bold">
                    Total:
                  </td>
                  <td colSpan="2" className="fw-bold">
                    ₹{totalAmount}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="text-center">
            <button
              className="btn btn-orange px-5 py-3 fw-semibold fs-5"
              onClick={handlePlaceOrderClick}
              style={{ borderRadius: "35px" }}
            >
              Place Order
            </button>
          </div>
        </>
      )}

      {/* Customer Details Modal */}
      {showCustomerForm && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <form className="modal-content p-4" onSubmit={handleSubmitOrder}>
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title text-orange fw-bold">
                  Enter Customer Details
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowCustomerForm(false)}
                  aria-label="Close"
                ></button>
              </div>

              <div className="modal-body pt-0">
                <div className="mb-3">
                  <label
                    htmlFor="customerName"
                    className="form-label fw-semibold"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="customerName"
                    name="name"
                    className="form-control"
                    required
                    value={customerData.name}
                    onChange={handleCustomerChange}
                    placeholder="Enter your name"
                  />
                </div>
                <div className="mb-3">
                  <label
                    htmlFor="customerMobile"
                    className="form-label fw-semibold"
                  >
                    Mobile No
                  </label>
                  <input
                    type="tel"
                    id="customerMobile"
                    name="mobile"
                    className="form-control"
                    required
                    pattern="^[0-9]{10}$"
                    title="Enter a valid 10-digit mobile number"
                    value={customerData.mobile}
                    onChange={handleCustomerChange}
                    placeholder="Enter your mobile number"
                  />
                </div>
                <div className="mb-3">
                  <label
                    htmlFor="customerEmail"
                    className="form-label fw-semibold"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="customerEmail"
                    name="email"
                    className="form-control"
                    required
                    value={customerData.email}
                    onChange={handleCustomerChange}
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="modal-footer border-0 pt-0">
                <button
                  type="button"
                  className="btn btn-secondary rounded-pill px-4 py-2"
                  onClick={() => setShowCustomerForm(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-orange rounded-pill px-4 py-2 fw-semibold"
                >
                  Submit Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Styles */}
      <style>{`
        .text-orange { color: #ff6b00 !important; }
        .btn-orange { 
          background: #ff6b00; 
          color: #fff; 
          border-radius: 25px; 
          font-weight: 500; 
          transition: background-color 0.3s ease;
        }
        .btn-orange:hover { background: #e85b00; }
        .btn-outline-orange { 
          border: 2px solid #ff6b00; 
          color: #ff6b00; 
          border-radius: 25px; 
          background: white; 
          transition: background-color 0.3s ease, color 0.3s ease;
        }
        .btn-outline-orange:hover { 
          background: #ff6b00; 
          color: #fff; 
        }
        .modal {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          overflow: auto;
          z-index: 1050;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0,0,0,0.5);
        }
      `}</style>
    </div>
  );
};

export default CartPage;

