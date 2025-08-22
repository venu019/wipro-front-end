import React, { useEffect, useState } from "react";

const ItemsPage = () => {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    img: "",
    desc: "",
    type: "veg",
    category: "Beverage",
    qty: 1,
    price: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  // Load items from localStorage on mount
  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("menuItems")) || [];
    setItems(storedItems);
  }, []);

  // Save updated items to localStorage
  const saveToLocalStorage = (updatedItems) => {
    localStorage.setItem("menuItems", JSON.stringify(updatedItems));
  };

  // Handle input change for form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Add new or update existing item
  const handleSubmit = (e) => {
    e.preventDefault();
    let updatedItems = [...items];

    if (editIndex !== null) {
      updatedItems[editIndex] = formData;
      setEditIndex(null);
    } else {
      updatedItems.push(formData);
    }

    setItems(updatedItems);
    saveToLocalStorage(updatedItems);

    setFormData({
      name: "",
      img: "",
      desc: "",
      type: "veg",
      category: "Beverage",
      qty: 1,
      price: "",
    });
  };

  // Edit item
  const handleEdit = (index) => {
    setFormData(items[index]);
    setEditIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete item
  const handleDelete = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
    saveToLocalStorage(updatedItems);
  };

  // Group items by category for display
  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="container py-5">
      <h2 className="text-center text-orange fw-bold mb-4">🍗 Add Menu Items</h2>

      {/* Form */}
      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label className="form-label fw-bold">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-bold">Image URL</label>
          <input
            type="text"
            name="img"
            value={formData.img}
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>

        <div className="col-12">
          <label className="form-label fw-bold">Description</label>
          <textarea
            name="desc"
            value={formData.desc}
            onChange={handleChange}
            required
            className="form-control"
          ></textarea>
        </div>

        <div className="col-md-4">
          <label className="form-label fw-bold">Type</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="form-select"
          >
            <option value="veg">Veg</option>
            <option value="non-veg">Non-Veg</option>
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label fw-bold">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="form-select"
          >
            <option value="Beverage">Beverages</option>
            <option value="Biryani">Biryani's</option>
            <option value="Snack">Snacks</option>
            <option value="Pasta">Pasta</option>
            <option value="Pizza">Pizzas</option>
            <option value="Burger">Burgers</option>
            <option value="Other">Others</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label fw-bold">Quantity</label>
          <input
            type="number"
            min="0"
            name="qty"
            value={formData.qty}
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>

        <div className="col-md-2">
          <label className="form-label fw-bold">Price (₹)</label>
          <input
            type="number"
            min="0"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>

        <div className="col-12 text-center">
          <button type="submit" className="btn btn-orange px-5">
            {editIndex !== null ? "Update Item" : "Add Item"}
          </button>
        </div>
      </form>

      <hr className="my-5" />

      {/* Display Items in Cards Grouped By Category */}
      <h3 className="mb-3 text-orange">🍴 Menu Items</h3>
      {Object.keys(groupedItems).length === 0 ? (
        <p className="text-center text-muted">No menu items added yet</p>
      ) : (
        Object.keys(groupedItems).map((category) => (
          <div key={category} className="mb-5">
            <h4 className="text-orange">{category}</h4>
            <div className="row g-4">
              {groupedItems[category].map((item, idx) => (
                <div key={idx} className="col-md-3 col-sm-6">
                  <div className="card h-100 shadow-sm food-card">
                    <img
                      src={item.img}
                      className="card-img-top"
                      alt={item.name}
                      style={{ height: "160px", objectFit: "cover" }}
                    />
                    <div className="card-body d-flex flex-column">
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
                      </p>
                      <p className="fw-bold">₹{item.price}</p>
                      <div className="mt-auto d-flex justify-content-between">
                        <button
                          className="btn btn-sm btn-outline-orange"
                          onClick={() => handleEdit(idx)}
                        >
                          <i className="bi bi-pencil-square"></i> Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(idx)}
                        >
                          <i className="bi bi-trash"></i> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      <style>{`
        .text-orange { color: #ff6b00 !important; }
        .btn-orange { background: #ff6b00; color: #fff; border-radius: 25px; }
        .btn-orange:hover { background: #e85b00; }
        .btn-outline-orange { border: 2px solid #ff6b00; color: #ff6b00; border-radius: 25px; background: white; }
        .btn-outline-orange:hover { background: #ff6b00; color: #fff; }
        .food-card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .food-card:hover { transform: scale(1.05); box-shadow: 0 8px 18px rgba(0,0,0,0.2); }
      `}</style>
    </div>
  );
};

export default ItemsPage;
