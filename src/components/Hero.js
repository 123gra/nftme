import React from "react";
import "../styles/Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Discover Rare Collections Of Art & NFT's</h1>
        <p>Create, Explore, & Collect Digital Art NFTs</p>
        <button className="explore-btn">EXPLORE</button>
      </div>

      <div className="hero-image">
        <img
          src="/images/hero image wrapper.png"
          alt="NFT Art Collections"
        />
      </div>

      <div className="hero-stats">
        <div className="stat">
          <h3>32k+</h3>
          <p>Artwork</p>
        </div>
        <div className="stat">
          <h3>20k+</h3>
          <p>Auctions</p>
        </div>
        <div className="stat">
          <h3>10k+</h3>
          <p>Artists</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
