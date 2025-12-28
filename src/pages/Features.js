import React from "react";
import Footer from "../components/Footer";
import "../styles/Features.css";

const Features = () => {
  const features = [
    {
      id: 1,
      icon: "🎨",
      title: "Create NFTs",
      description: "Upload your digital artwork and mint NFTs in minutes with our simple interface",
    },
    {
      id: 2,
      icon: "🔍",
      title: "Discover Collections",
      description: "Browse thousands of unique NFT collections from artists around the world",
    },
    {
      id: 3,
      icon: "💳",
      title: "Secure Payments",
      description: "Buy and sell with confidence using blockchain-verified transactions",
    },
    {
      id: 4,
      icon: "📊",
      title: "Analytics Dashboard",
      description: "Track your NFT performance and sales with detailed analytics",
    },
    {
      id: 5,
      icon: "🌍",
      title: "Global Marketplace",
      description: "Connect with collectors and artists from across the globe",
    },
    {
      id: 6,
      icon: "🛡️",
      title: "Smart Contracts",
      description: "Royalties and ownership rights protected by smart contracts",
    },
  ];

  return (
    <div>
      <section className="features-hero">
        <h1>Powerful Features for Creators</h1>
        <p>Everything you need to create, sell, and manage your NFTs</p>
      </section>

      <section className="features-grid-section">
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Features;
