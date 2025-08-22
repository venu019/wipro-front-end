import React, { useEffect, useState } from "react";
import axios from "axios";

const ItemsPage = () => {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    img: "",
    description: "",
    type: "veg",
    category: "Beverage",
    qty: 1,
    price: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  const baseUrl = "http://localhost:9001/api";

  // Load items from backend on mount
  useEffect(() => {
    axios.get(`${baseUrl}/menu`)
      .then(response => setItems(response.data))
      .catch(err => {
        console.error("Failed to load menu items from backend:", err);
        const storedItems = JSON.parse(localStorage.getItem("menuItems")) || [];
        setItems(storedItems);
      });
  }, []);

  // Handle form input changes with matching keys
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Add or update menu item with backend integration
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editIndex !== null) {
        const itemToUpdate = { ...formData };
        // Send PUT request to update item by id
        const response = await axios.put(`${baseUrl}/menu/${itemToUpdate.id}`, itemToUpdate);
        const updatedItems = [...items];
        updatedItems[editIndex] = response.data;
        setItems(updatedItems);
        setEditIndex(null);
      } else {
        // POST to add new item
        const response = await axios.post(`${baseUrl}/menu`, formData);
        setItems([...items, response.data]);
      }
      // Reset form
      setFormData({
        name: "",
        img: "",
        description: "",
        type: "veg",
        category: "Beverage",
        qty: 1,
        price: "",
      });
    } catch (error) {
      console.error("Failed to save item:", error);
      alert("Failed to save item. See console for details.");
    }
  };

  // Populate form for editing an existing item
  const handleEdit = (index) => {
    setFormData(items[index]);
    setEditIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete an item using backend API
  const handleDelete = async (index) => {
    try {
      const itemToDelete = items[index];
      if (!itemToDelete.id) {
        alert("This item cannot be deleted because it has no ID.");
        return;
      }
      await axios.delete(`${baseUrl}/menu/${itemToDelete.id}`);
      const updatedItems = items.filter((_, i) => i !== index);
      setItems(updatedItems);
    } catch (error) {
      console.error("Failed to delete item:", error);
      alert("Failed to delete item. See console for details.");
    }
  };

  // Group items by category to show neatly
  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="container py-5">
      <h2 className="text-center text-orange fw-bold mb-4">🍗 Add Menu Items</h2>

      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label className="form-label fw-bold">Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required className="form-control" />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-bold">Image URL</label>
          <input type="text" name="img" value={formData.img} onChange={handleChange} required className="form-control" />
        </div>

        <div className="col-12">
          <label className="form-label fw-bold">Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} required className="form-control"></textarea>
        </div>

        <div className="col-md-4">
          <label className="form-label fw-bold">Type</label>
          <select name="type" value={formData.type} onChange={handleChange} className="form-select">
            <option value="veg">Veg</option>
            <option value="non-veg">Non-Veg</option>
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label fw-bold">Category</label>
          <select name="category" value={formData.category} onChange={handleChange} className="form-select">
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
          <input type="number" min="0" name="qty" value={formData.qty} onChange={handleChange} required className="form-control" />
        </div>

        <div className="col-md-2">
          <label className="form-label fw-bold">Price (₹)</label>
          <input type="number" min="0" name="price" value={formData.price} onChange={handleChange} required className="form-control" />
        </div>

        <div className="col-12 text-center">
          <button type="submit" className="btn btn-orange px-5">
            {editIndex !== null ? "Update Item" : "Add Item"}
          </button>
        </div>
      </form>

      <hr className="my-5" />

      <h3 className="mb-3 text-orange">🍴 Menu Items</h3>
      {Object.keys(groupedItems).length === 0 ? (
        <p className="text-center text-muted">No menu items added yet</p>
      ) : (
        Object.keys(groupedItems).map(category => (
          <div key={category} className="mb-5">
            <h4 className="text-orange">{category}</h4>
            <div className="row g-4">
              {groupedItems[category].map((item, idx) => (
                <div key={idx} className="col-md-2 col-sm-6">
                  <div className="card h-100 shadow-sm food-card">
                    <img src={item.img} className="card-img-top" alt={item.name} style={{ height: "160px", objectFit: "cover" }} />
                    <div className="card-body d-flex flex-column">
                      <h6 className="fw-bold">{item.name}</h6>
                      <p className="small text-muted">{item.description}</p>
                      <p>
                        <span className={`badge ${item.type === "veg" ? "bg-success" : "bg-danger"}`}>{item.type}</span><span className="fw-bold">   ₹{item.price}</span>
                      </p>
                      
                      <div className="mt-auto d-flex justify-content-between">
                        <button className="btn btn-sm btn-outline-orange" onClick={() => handleEdit(idx)}>
                          <i className="bi bi-pencil-square"></i> Edit
                        </button>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(idx)}>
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
