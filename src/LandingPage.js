import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css"; // Import the CSS file

// Import the tea estate images
import teaEstate1 from "./tea-estate-1.jpg";
import teaEstate2 from "./tea-estate-2.jpg";
import teaEstate3 from "./tea-estate-3.jpg";

// Import tea product images
import blackTeaImg from "./black-tea.webp";
import masalaTeaImg from "./masala-tea.png";
import whiteTeaImg from "./white-tea.png";

function LandingPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const backgroundImages = [teaEstate1, teaEstate2, teaEstate3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % backgroundImages.length
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  const teas = [
    { name: "Black Tea", price: "₹250 per 250g", image: blackTeaImg },
    { name: "Green Tea", price: "₹300 per 250g", image: null },
    { name: "White Tea", price: "₹450 per 250g", image: whiteTeaImg },
    { name: "Masala Chai", price: "₹200 per 250g", image: masalaTeaImg },
    { name: "Herbal Tea", price: "₹350 per 250g", image: null },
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
        <p>
          Tea has a rich history dating back thousands of years. Originating in
          China, it spread across Asia and eventually to Europe and the rest of
          the world. In India, the Nilgiri hills of Ooty became famous for their
          unique tea plantations, producing aromatic blends cherished worldwide.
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
              style={
                tea.image
                  ? {
                      backgroundImage: `url(${tea.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }
                  : {}
              }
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