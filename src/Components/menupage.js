import React, { useEffect, useState } from "react";

const MenuPage = () => {
  const [items, setItems] = useState([]);

  // Fetch items from localStorage
  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("menuItems")) || [];
    setItems(storedItems);
  }, []);

  // Group items category-wise
  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  // Handle Add To Cart
  const handleAddToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cartItems")) || [];

    const index = cart.findIndex((i) => i.name === item.name); // unique by name

    if (index !== -1) {
      // Increase qty if item already in cart
      cart[index].quantity += 1;
    } else {
      // Add new item with quantity 1
      cart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("cartItems", JSON.stringify(cart));
    alert(`"${item.name}" added to cart!`);
  };

  return (
    <div className="container py-5">
      {/* Featured Banner */}
      <div
        className="featured-banner rounded shadow-sm mb-5 text-white d-flex align-items-center justify-content-center"
        style={{
          height: "180px",
          backgroundImage:
            "url('https://images.squarespace-cdn.com/content/v1/5add65c6f407b40b053f74da/1597699744372-KWECTP1FBNQM7OIQO58W/Popeyes_pattern.jpg?format=2500w')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          fontSize: "2rem",
          fontWeight: "900",
          letterSpacing: "3px",
          textShadow: "2px 2px 6px rgba(0,0,0,0.7)",
          userSelect: "none",
          textAlign: "center",
        }}
      >
        Discover Our Delectable Menu!
      </div>

      <h2 className="text-center mb-5 layered-title">Our Delicious Menu</h2>

      {/* Posters Section: Add more visual interest */}
      <section className="mb-5">
        <div className="row g-4">
          <div className="col-md-4">
            <img
              src="https://www.shutterstock.com/image-photo/dum-handi-chicken-biryani-prepared-600nw-1995758045.jpg"
              alt="Combo Offer Poster"
              className="img-fluid rounded shadow-sm poster-img"
            />
            <p className="text-center mt-2 fw-semibold">Combo Offer: Family Feast</p>
          </div>
          <div className="col-md-4">
            <img
              src="https://static-www.adweek.com/wp-content/uploads/2020/05/popeyes-brand-refresh-PAGE-2020.jpg?w=1140"
              alt="New Menu Poster"
              className="img-fluid rounded shadow-sm poster-img"
            />
            <p className="text-center mt-2 fw-semibold">Introducing New Flavors</p>
          </div>
          <div className="col-md-4">
            <img
              src="https://cdn.prod.website-files.com/62e81a6c2171bd40143e605c/66cde31663692d1085f7bc02_pe23651_Popeyes_WingsxFootball_PRKeyVisual_SweetNSmokey_Unpriced_EL_1920x1080.jpg"
              alt="Special Wings Offer"
              className="img-fluid rounded shadow-sm poster-img"
            />
            <p className="text-center mt-2 fw-semibold">Special Wings Offer</p>
          </div>
        </div>
      </section>

      {Object.keys(groupedItems).length === 0 ? (
        <p className="text-center text-muted">No menu items available</p>
      ) : (
        Object.keys(groupedItems).map((category) => (
          <div key={category} className="mb-5">
            {/* Stylish Category Title */}
            <div className="category-title my-4">
              <h3>{category}</h3>
              <span className="title-layer">{category}</span>
            </div>

            <div className="row g-4">
              {groupedItems[category].map((item, idx) => {
                const isOutOfStock = parseInt(item.qty) === 0;
                return (
                  <div key={idx} className="col-md-2 col-sm-6">
                    <div
                      className={`card h-100 shadow-sm food-card ${
                        isOutOfStock ? "out-of-stock" : ""
                      }`}
                    >
                      <img
                        src={item.img}
                        className="card-img-top"
                        alt={item.name}
                        style={{ height: "160px", objectFit: "cover" }}
                      />
                      <div className="card-body d-flex flex-column text-center">
                        <h6 className="fw-bold">{item.name}</h6>
                        <p className="small text-muted">{item.desc}</p>
                        <p>
                          <span
                            className={`badge ${
                              item.type === "veg" ? "bg-success" : "bg-danger"
                            }`}
                          >
                            {item.type}
                          </span>
                          <span className="fw-bold"> &nbsp; ₹{item.price}</span>
                        </p>
                        {isOutOfStock ? (
                          <span className="badge bg-secondary py-2 px-3">Out of Stock</span>
                        ) : (
                          <button
                            className="btn btn-orange mt-auto"
                            onClick={() => handleAddToCart(item)}
                          >
                            <i className="bi bi-cart-plus"></i> Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))
      )}

      {/* Styles */}
      <style>{`
        .layered-title {
          font-size: 2.5rem;
          font-weight: 900;
          color: #ff6b00;
          position: relative;
          display: inline-block;
        }
        .category-title {
          position: relative;
          display: inline-block;
          margin-bottom: 2rem;
        }
        .category-title h3 {
          position: relative;
          font-size: 2rem;
          font-weight: 800;
          color: #ff6b00;
          z-index: 2;
        }
        .category-title .title-layer {
          font-size: 3rem;
          font-weight: 900;
          color: rgba(0, 0, 0, 0.05);
          position: absolute;
          left: 5px;
          top: -10px;
          z-index: 1;
          text-transform: uppercase;
        }
        .btn-orange {
          background: #ff6b00;
          color: #fff;
          border-radius: 25px;
          font-weight: 500;
          transition: background-color 0.3s ease;
        }
        .btn-orange:hover {
          background: #e85b00;
        }
        .food-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }
        .food-card:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 18px rgba(0,0,0,0.2);
        }
        .out-of-stock {
          filter: grayscale(100%);
          opacity: 0.7;
        }
        .featured-banner {
          letter-spacing: 3px;
          text-shadow: 2px 2px 6px rgba(0,0,0,0.7);
          user-select: none;
          text-align: center;
        }
        .poster-img {
          object-fit: cover;
          height: 250px;
          width: 100%;
        }
      `}</style>
    </div>
  );
};

export default MenuPage;
