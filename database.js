const sqlite3=require("sqlite3").verbose();
const db=new sqlite3.Database("./store.db",(err)=>{
    if (err) {
        console.error("unable to connect to Database", err.message);
    }
    else console.log("Successfuly connected to database (Store.db)");
});

db.serialize(()=>{
    db.run(`
        CREATE TABLE IF NOT EXISTS productlist(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description NOT NULL,
        price REAL NOT NULL,
        category TEXT NOT NULL,
        image_url TEXT,
        stock INTEGER NOT NULL DEFAULT 0
        )
        `);
});
module.exports=db;