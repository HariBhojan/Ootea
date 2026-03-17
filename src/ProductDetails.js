import React from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductDetails.css"; // Import the CSS file

// Import tea product images
import blackTeaImg from "./black-tea.png";
import masalaTeaImg from "./masala-tea.png";
import whiteTeaImg from "./white-tea.png";
import greenTeaImg from "./green-tea.png";
import herbalTeaImg from "./herbal-tea.png";

function ProductDetails() {
  const { teaName } = useParams();

  // Mock data for tea details - in a real app, this would come from an API or database
  const teaDetails = {
    "Black Tea": {
      name: "Black Tea",
      price: "₹250 per 250g",
      image: blackTeaImg,
      description: "Our premium black tea is sourced from the finest estates in Ooty. Known for its bold flavor and rich aroma, it's perfect for a traditional cuppa.",
      origin: "Nilgiri Hills, Ooty",
      caffeine: "High",
      benefits: ["Boosts metabolism", "Rich in antioxidants", "Improves focus"],
      brewing: "Steep 1 tsp in 200ml hot water (90°C) for 3-5 minutes."
    },
    "Green Tea": {
      name: "Green Tea",
      price: "₹300 per 250g",
      image: greenTeaImg,
      description: "Fresh and vibrant green tea leaves picked at their peak. Offers a delicate flavor with numerous health benefits.",
      origin: "Nilgiri Hills, Ooty",
      caffeine: "Medium",
      benefits: ["Supports weight management", "High antioxidant content", "Promotes relaxation"],
      brewing: "Steep 1 tsp in 180ml water at 80°C for 2-3 minutes."
    },
    "White Tea": {
      name: "White Tea",
      price: "₹450 per 250g",
      image: whiteTeaImg,
      description: "The rarest and most delicate of all teas. Hand-picked young leaves and buds, minimally processed to retain maximum nutrients.",
      origin: "High-altitude plantations, Ooty",
      caffeine: "Low",
      benefits: ["Powerful antioxidant properties", "Anti-aging effects", "Supports heart health"],
      brewing: "Steep 1 tsp in 200ml water at 75°C for 4-5 minutes."
    },
    "Masala Chai": {
      name: "Masala Chai",
      price: "₹200 per 250g",
      image: masalaTeaImg,
      description: "Aromatic blend of black tea with traditional Indian spices. Warm, comforting, and full of flavor.",
      origin: "Nilgiri Hills, Ooty",
      caffeine: "Medium",
      benefits: ["Aids digestion", "Boosts immunity", "Warm and comforting"],
      brewing: "Boil 1 tsp with 200ml milk/water, add spices, simmer for 5 minutes."
    },
    "Herbal Tea": {
      name: "Herbal Tea",
      price: "₹350 per 250g",
      image: herbalTeaImg,
      description: "Caffeine-free herbal infusion made from local herbs and flowers. Naturally soothing and beneficial.",
      origin: "Organic gardens, Ooty region",
      caffeine: "None",
      benefits: ["Caffeine-free relaxation", "Natural detox", "Supports sleep"],
      brewing: "Steep 1 tsp in 200ml hot water for 5-7 minutes."
    }
  };

  const tea = teaDetails[teaName];

  if (!tea) {
    return (
      <div className="product-details-container">
        <h1>Tea Not Found</h1>
        <p>Sorry, we couldn't find details for this tea.</p>
        <Link to="/" className="back-link">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="product-details-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>Ootea</h2>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li>About</li>
          <li>Products</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Product Details */}
      <div className="product-details">
        <h1>{tea.name}</h1>
        <div className="product-content">
          <img src={tea.image} alt={tea.name} className="product-image" />
          <div className="product-info">
            <div className="product-description">
              <h2>Description</h2>
              <p>{tea.description}</p>
            </div>

            <div className="product-specs">
              <h2>Details</h2>
              <div className="spec-item">
                <strong>Price:</strong> {tea.price}
              </div>
              <div className="spec-item">
                <strong>Origin:</strong> {tea.origin}
              </div>
              <div className="spec-item">
                <strong>Caffeine Content:</strong> {tea.caffeine}
              </div>
            </div>

            <div className="product-benefits">
              <h2>Health Benefits</h2>
              <ul>
                {tea.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </div>

            <div className="brewing-instructions">
              <h2>Brewing Instructions</h2>
              <p>{tea.brewing}</p>
            </div>

            <div className="product-actions">
              <button className="buy-btn">Add to Cart - {tea.price}</button>
              <Link to="/" className="back-link">Back to Products</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Ooty Tea Company. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default ProductDetails;