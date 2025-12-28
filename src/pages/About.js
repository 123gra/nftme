import React from "react";
import Footer from "../components/Footer";
import "../styles/About.css";

const About = () => {
  return (
    <div>
      <section className="about-hero">
        <h1>About NFTme</h1>
        <p>Building the future of digital art and NFTs</p>
      </section>

      <section className="about-content">
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            NFTme is committed to democratizing digital art and NFT creation.
            We empower artists and creators to share their work globally and
            collectors to discover rare pieces from emerging and established
            artists.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Vision</h2>
          <p>
            We envision a world where digital art is valued equally with
            traditional art, where creators maintain ownership and control of
            their work, and where communities thrive around shared appreciation
            for creative expression.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value">
              <h3> Creativity</h3>
              <p>Supporting artists and creators at all levels</p>
            </div>
            <div className="value">
              <h3> Decentralization</h3>
              <p>Empowering creators with blockchain technology</p>
            </div>
            <div className="value">
              <h3> Quality</h3>
              <p>Curating the finest digital art and NFTs</p>
            </div>
            <div className="value">
              <h3> Community</h3>
              <p>Building strong, supportive communities</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
