import React, { useState } from "react";
import "./PosProducts.css";

const categories = [
  "Pepsi Gun","Draught","Thatchers","Cask Ale","Bottles","0% Bottles",
  "Bottle Softs","Can Softs","Wine","Vodka",
];

const products = [
  { name: "Carlsberg Pint", price: "£4.30" },
  { name: "Carlsberg Half Pint", price: "£2.15" },
  { name: "Fosters Pint", price: "£4.50" },
  { name: "Fosters Half Pint", price: "£2.25" },
  { name: "Guinness Pint", price: "£5.30" },
  { name: "Guinness Half Pint", price: "£2.65" },
  { name: "Kronenbourg 1664 Pint", price: "£5.25" },
  { name: "Kronenbourg 1664 Half Pint", price: "£2.65" },
  { name: "Madri Pint", price: "£5.25" },
  { name: "Madri Half Pint", price: "£2.65" },
  { name: "Peroni Pint", price: "£6.00" },
  { name: "Peroni Half Pint", price: "£3.00" },
  { name: "Stella Pint", price: "£5.20" },
  { name: "Stella Half Pint", price: "£2.60" },
  { name: "Tall Tales Pint", price: "£5.15" },
  { name: "Tall Tales Half Pint", price: "£2.60" },
  { name: "Underfall Pint", price: "£4.70" },
  { name: "Underfall Half Pint", price: "£2.35" },
  { name: "Custom Item", price: "Custom" },
];

export default function PosProducts() {
  const [activeCategory, setActiveCategory] = useState("Draught");
  const [qty, setQty] = useState(1);

  return (
    <div className="pos-container">
      <aside className="category-panel">
        {categories.map(cat => (
          <button key={cat}
            className={cat === activeCategory ? "cat active" : "cat"}
            onClick={() => setActiveCategory(cat)}>
            {cat}
          </button>
        ))}
      </aside>

      <main className="main-panel">
        <div className="top-bar">
          <div className="qty-bar">
            <span>QTY</span>
            {[1,2,3,4,5,6,7,8,9,10].map(n => (
              <button key={n}
                className={qty === n ? "qty active" : "qty"}
                onClick={() => setQty(n)}>
                {n}
              </button>
            ))}
            <button className="qty">CUSTOM</button>
          </div>
          <div className="search">🔍 Scan barcode or search</div>
        </div>

        <div className="product-grid">
          {products.map((p,i) => (
            <div className="product-card" key={i}>
              <div className="corner-tag" />
              <h4>{p.name}</h4>
              <span>{p.price}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
