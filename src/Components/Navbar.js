import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtrf-tx_bqS5CPmHtmHsjAunbwvbS0Q3IMHg&s"
            alt="Andhra Foods Logo"
            width="120"
            height="60"
            className="d-inline-block align-text-top"
          />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link active" aria-current="page">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/menu" className="nav-link">
                Menu
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/cart" className="nav-link">
                Cart
                <CartItemCountBadge />
              </Link>
            </li>

            {/* Dropdown for Orders, Add Items, Kitchen, Cart */}
            <li className="nav-item dropdown">
              <a
                href="#!"
                className="nav-link dropdown-toggle"
                id="navbarDropdownMenuLink"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                More
              </a>
              <ul
                className="dropdown-menu"
                aria-labelledby="navbarDropdownMenuLink"
              >
                <li>
                  <Link to="/orders" className="dropdown-item">
                    Orders
                  </Link>
                </li>
                <li>
                  <Link to="/additems" className="dropdown-item">
                    Add Items
                  </Link>
                </li>
                <li>
                  <Link to="/kitchen" className="dropdown-item">
                    Kitchen
                  </Link>
                </li>
              </ul>
            </li>
          </ul>

        </div>
      </div>
    </nav>
  );
}

// Small badge showing total items count in cart
const CartItemCountBadge = () => {
  const cart = JSON.parse(localStorage.getItem("cartItems")) || [];
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (totalQty === 0) return null;
  return (
    <span
      className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
      style={{ fontSize: "0.7rem" }}
    >
      {totalQty}
      <span className="visually-hidden">items in cart</span>
    </span>
  );
};

export default Navbar;
