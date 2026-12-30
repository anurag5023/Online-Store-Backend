const db=require("./database");
const products = [
  {
    name: "Running Shoe",
    description: "Lightweight breathable running shoe for daily jogging.",
    price: 1999,
    category: "footwear",
    image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    stock: 12
  },
  {
    name: "Casual Sneakers",
    description: "Classic white sneakers for everyday comfort.",
    price: 1499,
    category: "footwear",
    image_url: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80",
    stock: 20
  },
  {
    name: "Wireless Earbuds",
    description: "Noise-cancelling Bluetooth earbuds with 24h battery.",
    price: 2499,
    category: "electronics",
    image_url: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80",
    stock: 8
  },
  {
    name: "Smart Watch",
    description: "Fitness tracking smartwatch with heart rate monitor.",
    price: 3999,
    category: "electronics",
    image_url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    stock: 15
  },
  {
    name: "USB-C Fast Charger",
    description: "65W compact fast charger for phones and laptops.",
    price: 999,
    category: "electronics",
    image_url: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&q=80",
    stock: 30
  },
  {
    name: "Denim Jacket",
    description: "Classic blue denim jacket with button closure.",
    price: 2199,
    category: "clothing",
    image_url: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&q=80",
    stock: 7
  },
  {
    name: "Sports Hoodie",
    description: "Warm fleece pullover hoodie for winter workouts.",
    price: 1299,
    category: "clothing",
    image_url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
    stock: 18
  },
  {
    name: "Leather Wallet",
    description: "Slim bifold wallet with RFID protection.",
    price: 799,
    category: "accessories",
    image_url: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80",
    stock: 40
  },
  {
    name: "Leather Belt",
    description: "Classic full-grain leather belt with brushed metal buckle.",
    price: 699,
    category: "accessories",
    image_url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    stock: 25
  },
  {
    name: "Laptop Backpack",
    description: "Water-resistant 15.6-inch laptop backpack with padded straps.",
    price: 1799,
    category: "accessories",
    image_url: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&q=80",
    stock: 14
  }
];
db.serialize(()=>{
    db.run("DELETE FROM productlist");
    const stmt=db.prepare(`
        INSERT INTO productlist(name,description,price,category,image_url,stock)
        VALUES(?,?,?,?,?,?)
        `);
    products.forEach((p)=>{
        stmt.run(p.name,p.description,p.price,p.category,p.image_url,p.stock);
    });
    stmt.finalize((err)=>{
        if (err) {
            console.error("Unable to seed the products",err.message);
        }
        else console.log(`Succesfully seeded ${products.length} into Store0.db`);
        db.close();
    });
});