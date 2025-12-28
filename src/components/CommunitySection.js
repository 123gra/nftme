import React from "react";
import "../styles/CommunitySection.css";

const CommunitySection = () => {
  return (
    <section className="community-section">
      <div className="community-container">
        <div className="community-image">
          <img src="/images/cta img.png" alt="Community" />
        </div>

        <div className="community-content">
          <h2>Join The Community And Get The Best NFT Collection</h2>
          <p>
            Be part of our vibrant community of artists and collectors. Discover
            rare NFTs, connect with creators, and grow your digital collection.
          </p>
          <button className="join-btn">JOIN COMMUNITY</button>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
