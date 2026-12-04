"use client";

import { useState } from "react";
import {
  Search, ShoppingCart, User, Menu, Heart, MapPin,
  PlusCircle, ChevronRight, Package, Store, ShieldCheck
} from "lucide-react";

const categories = [
  "Phones & Tablets", "Fashion", "Electronics", "Home & Furniture",
  "Health & Beauty", "Vehicles", "Computers", "Food & Groceries",
  "Sports & Outdoors", "Services"
];

const products = [
  { name: "Smartphone Android", price: "₦85,000", old: "₦100,000", category: "Phones & Tablets", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600" },
  { name: "Classic Wrist Watch", price: "₦18,500", old: "₦25,000", category: "Fashion", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" },
  { name: "Wireless Headphones", price: "₦32,000", old: "₦40,000", category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600" },
  { name: "Modern Sneakers", price: "₦27,000", old: "₦35,000", category: "Fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
  { name: "Designer Handbag", price: "₦22,000", old: "₦30,000", category: "Fashion", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
  { name: "Laptop Computer", price: "₦350,000", old: "₦400,000", category: "Computers", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600" },
  { name: "Home Sofa", price: "₦180,000", old: "₦220,000", category: "Home & Furniture", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600" },
  { name: "Digital Camera", price: "₦250,000", old: "₦280,000", category: "Electronics", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600" }
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSeller, setShowSeller] = useState(false);

  const filtered = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main>
      <div className="topbar">
        <span>Welcome to SUNNET Marketplace</span>
        <span>Buy • Sell • Advertise</span>
      </div>

      <header className="header">
        <a href="#" className="logo"><span>SUN</span>NET<span className="dot">.</span></a>

        <div className="search">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for products, brands and services..."
          />
          <button><Search size={20} /></button>
        </div>

        <div className="headerActions">
          <button className="iconBtn"><User size={20} /><span>Account</span></button>
          <button className="iconBtn"><ShoppingCart size={20} /><span>Cart</span></button>
          <button className="menuBtn" onClick={() => setMenuOpen(!menuOpen)}><Menu /></button>
        </div>
      </header>

      <nav className={menuOpen ? "nav open" : "nav"}>
        <a href="#">Home</a>
        <a href="#products">Explore Products</a>
        <a href="#categories">Categories</a>
        <a href="#sell">Sell on SUNNET</a>
        <a href="#about">About Us</a>
      </nav>

      <section className="hero">
        <div className="heroContent">
          <span className="eyebrow">YOUR MARKETPLACE, YOUR WORLD</span>
          <h1>Everything You Need.<br /><span>All in One Place.</span></h1>
          <p>Discover great deals, shop your favourites, and connect with sellers across Nigeria.</p>
          <div className="heroButtons">
            <a href="#products" className="primaryBtn">Start Shopping <ChevronRight size={18} /></a>
            <button className="secondaryBtn" onClick={() => setShowSeller(true)}>Become a Seller</button>
          </div>
          <div className="heroStats">
            <div><strong>Easy</strong><small>Shopping</small></div>
            <div><strong>Local</strong><small>Sellers</small></div>
            <div><strong>Great</strong><small>Deals</small></div>
          </div>
        </div>
        <div className="heroImage">
          <img src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1000" alt="Shopping bags and shopping items" />
          <div className="floatingCard"><span>🛍️</span><div><strong>Shop Smart</strong><small>Find what you love</small></div></div>
        </div>
      </section>

      <section className="benefits">
        <div><Package /><div><strong>Wide Selection</strong><small>Products for everyone</small></div></div>
        <div><Store /><div><strong>Local Sellers</strong><small>Shop from nearby businesses</small></div></div>
        <div><ShieldCheck /><div><strong>Simple Marketplace</strong><small>Easy buying and selling</small></div></div>
        <div><MapPin /><div><strong>Across Nigeria</strong><small>Discover sellers nationwide</small></div></div>
      </section>

      <section className="section" id="categories">
        <div className="sectionHeading">
          <div><span className="eyebrow">EXPLORE</span><h2>Shop by Category</h2></div>
          <a href="#products">View all <ChevronRight size={16} /></a>
        </div>
        <div className="categoryGrid">
          {categories.map((category, index) => (
            <button key={category} onClick={() => { setActiveCategory(category); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }}>
              <span className="categoryIcon">{["📱","👗","🎧","🛋️","💄","🚗","💻","🛒","⚽","🛠️"][index]}</span>
              <strong>{category}</strong>
            </button>
          ))}
        </div>
      </section>

      <section className="section productsSection" id="products">
        <div className="sectionHeading">
          <div><span className="eyebrow">FIND YOUR FAVOURITES</span><h2>Featured Products</h2></div>
          <span className="productCount">{filtered.length} products</span>
        </div>

        <div className="filterRow">
          {["All", ...categories].map((category) => (
            <button key={category} className={activeCategory === category ? "filter active" : "filter"} onClick={() => setActiveCategory(category)}>{category}</button>
          ))}
        </div>

        <div className="productGrid">
          {filtered.map((product, index) => (
            <article className="productCard" key={product.name}>
              <div className="productImage">
                <img src={product.image} alt={product.name} />
                <button className="favorite"><Heart size={18} /></button>
                {index < 3 && <span className="tag">Featured</span>}
              </div>
              <div className="productInfo">
                <small>{product.category}</small>
                <h3>{product.name}</h3>
                <strong className="price">{product.price}</strong>
                <del>{product.old}</del>
                <button className="viewProduct">View Product <ChevronRight size={16} /></button>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && <p className="empty">No products found. Try another search.</p>}
      </section>

      <section className="sellBanner" id="sell">
        <div><span className="eyebrow">GROW YOUR BUSINESS</span><h2>Have something to sell?</h2><p>Reach more customers by advertising your products and services on SUNNET.</p></div>
        <button onClick={() => setShowSeller(true)}>Start Selling <PlusCircle size={18} /></button>
      </section>

      <section className="section about" id="about">
        <span className="eyebrow">ABOUT SUNNET</span>
        <h2>A marketplace built for everyone.</h2>
        <p>SUNNET connects buyers and sellers in one convenient place. Discover products, explore services, and find great opportunities.</p>
      </section>

      <footer>
        <a href="#" className="logo"><span>SUN</span>NET<span className="dot">.</span></a>
        <p>Buy • Sell • Advertise</p>
        <small>© 2026 SUNNET Marketplace. All rights reserved.</small>
      </footer>

      {showSeller && (
        <div className="modalBackdrop" onClick={() => setShowSeller(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setShowSeller(false)}>×</button>
            <span className="eyebrow">SELL ON SUNNET</span>
            <h2>Start reaching more customers.</h2>
            <p>Seller registration and product posting will be available in the next setup stage.</p>
            <button className="primaryBtn" onClick={() => setShowSeller(false)}>Got it</button>
          </div>
        </div>
      )}
    </main>
  );
}
