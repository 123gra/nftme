import React from "react";
import "../styles/TrendingSection.css";

const TrendingSection = () => {
  const items = [
    { id: 1, name: "Sebastian", role: "Golden Flower", price: "2.3 ETH", image: "/images/sebastian.png" },
    { id: 2, name: "Ferhat Deniz", role: "Golden Flower", price: "2.3 ETH", image: "/images/ferhart.png" },
    { id: 3, name: "Javier Miranda", role: "Golden Flower", price: "2.3 ETH", image: "/images/javier.png" },
    { id: 4, name: "Polina Kondrashova", role: "Golden Flower", price: "2.3 ETH", image: "/images/polina.png" },
    { id: 5, name: "Milad Fakurian", role: "Golden Flower", price: "2.3 ETH", image: "/images/milad.png" },
    { id: 6, name: "Erick Butler", role: "Golden Flower", price: "2.3 ETH", image: "/images/erik.png" },
  ];

  const leftItems = items.slice(0, 3);
  const rightItems = items.slice(3, 6);

  return (
    <section className="trending">
      <div className="trending-header">
        <h2>Trending This Week</h2>
        <p>
          Discover amazing digital artworks that are attracting the most
          attention this week.
        </p>
      </div>

      <div className="trending-columns">
        <div className="trending-column left-column">
          {leftItems.map((item) => (
            <div key={item.id} className="trending-card">
              <div className="card-image">
                <img src={item.image} alt={item.name} />
              </div>
              <h3>{item.name}</h3>
              <p className="artist-role">{item.role}</p>
              <p className="price">{item.price}</p>
            </div>
          ))}
        </div>

        <div className="trending-column right-column">
          {rightItems.map((item) => (
            <div key={item.id} className="trending-card">
              <div className="card-image">
                <img src={item.image} alt={item.name} />
              </div>
              <h3>{item.name}</h3>
              <p className="artist-role">{item.role}</p>
              <p className="price">{item.price}</p>
            </div>
          ))}

          <button className="explore-more-btn">
            Explore More →
          </button>
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;
