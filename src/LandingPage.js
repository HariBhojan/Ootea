import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css"; // Import the CSS file

// Import the tea estate images
import teaEstate1 from "./tea-estate-inspired.png";
import teaEstate2 from "./tea-estate-landscape1.png";

function LandingPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const backgroundImages = [teaEstate1, teaEstate2];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % backgroundImages.length
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  const teas = [
    { name: "Black Tea", price: "₹250 per 250g" },
    { name: "Green Tea", price: "₹300 per 250g" },
    { name: "White Tea", price: "₹450 per 250g" },
    { name: "Masala Chai", price: "₹200 per 250g" },
    { name: "Herbal Tea", price: "₹350 per 250g" },
  ];

  return (
    <div className="landing-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>Ootea</h2>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Products</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero Banner */}
      <div
        className="hero-banner"
        style={{
          backgroundImage: `url(${backgroundImages[currentImageIndex]})`,
        }}
      >
        <h1>Welcome to Ooty Tea Company</h1>
      </div>

      {/* History Section */}
      <section className="history">
        <h2>History of Tea</h2>
        <h3>Origin of Tea</h3>
        <p>
          Tea originated in ancient China over 4,000 years ago, initially consumed for its medicinal properties before becoming a beloved beverage. The tradition of tea drinking spread gradually through Asia via trade routes and cultural exchanges. From China, tea cultivation and culture reached Japan, India, and eventually the Western world, fundamentally shaping global beverages and social customs.
        </p>
        <h3>Indian Tea</h3>
        <p>
          India stands as one of the world's largest tea producers and consumers. Tea cultivation in India began during the British colonial period in the 19th century, transforming vast regions into thriving tea gardens. Indian teas, including Assam, Darjeeling, and the prized teas of Tamil Nadu, are renowned for their distinctive flavors and robust character, contributing significantly to India's economy and cultural heritage.
        </p>
        <h3>Ooty Tea</h3>
        <p>
          Ooty, nestled in the Nilgiri Hills of Tamil Nadu, is one of India's most prestigious tea-growing regions. The cool climate and high altitude of this region produce some of the finest teas in the world, known for their delicate floral notes and exceptional quality. Ooty tea plantations are verdant landscapes that not only produce world-class tea but also represent the rich agricultural heritage and natural beauty of South India.
        </p>
      </section>

      {/* Tea Products */}
      <section className="products">
        <h2>Our Teas</h2>
        <div className="tea-grid">
          {teas.map((tea, index) => (
            <div
              key={index}
              className="tea-card"
            >
              <div className="tea-card-overlay">
                <h3>{tea.name}</h3>
                <p className="tea-price">{tea.price}</p>
                <Link
                  to={`/product/${encodeURIComponent(tea.name)}`}
                  className="buy-btn-link"
                >
                  <button className="buy-btn">Buy Now</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Info */}
      <section className="contact">
        <h2>Contact Us</h2>
        <p>📍 Location: 123 Tea Estate Road, Ooty, Tamil Nadu, India</p>
        <p>📞 Phone: +91 98765 43210</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Ooty Tea Company. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default LandingPage;