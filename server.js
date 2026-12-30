const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();
const PORT = 3000;

// Allow your frontend (Live Server) to talk to this backend
app.use(cors());
app.use(express.json());

// GET /products - reads products from store.db and sends them as JSON
app.get("/productlist", (req, res) => {
  const { search, category, sort } = req.query;

  let sql = "SELECT * FROM productlist WHERE 1=1";
  const params = [];

  if (search) {
    sql += " AND LOWER(name) LIKE ?";
    params.push(`%${search.toLowerCase()}%`);
  }

  if (category) {
    sql += " AND category = ?";
    params.push(category);
  }

  if (sort === "price_asc") {
    sql += " ORDER BY price ASC";   // Lowest to highest
  } else if (sort === "price_desc") {
    sql += " ORDER BY price DESC";  // Highest to lowest
  }

  db.all(sql, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});
// POST /products - add a new product live to store.db
app.post("/productlist", (req, res) => {
  const { name, description, price, category, image_url, stock } = req.body;

  if (!name || typeof price !== "number" || !category) {
    return res.status(400).json({ error: "name, price (number), and category are required." });
  }

  const sql = `
    INSERT INTO productlist (name, description, price, category, image_url, stock)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  const params = [name, description || "", price, category, image_url || "", stock ?? 0];

  db.run(sql, params, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({
      id: this.lastID,
      name,
      description: description || "",
      price,
      category,
      image_url: image_url || "",
      stock: stock ?? 0
    });
  });
});

// DELETE /products/:id - remove a product from store.db
app.patch("/productlist/:id", (req, res) => {
  const { id } = req.params;
  const { stock } = req.body;

  if (typeof stock !== "number" || stock < 0) {
    return res.status(400).json({ error: "Stock must be a non-negative number." });
  }

  const sql = "UPDATE productlist SET stock = ? WHERE id = ?";
  db.run(sql, [stock, id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: "Product not found." });
    res.json({ message: "Stock updated successfully", id: Number(id), stock });
  });
});
app.delete("/productlist/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM productlist WHERE id = ?", [id], function (err) {
    if (err) {
       return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: "Product not found." });
    }
    res.json({ message: "Product deleted", id: Number(id) });
  });
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});