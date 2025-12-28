import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <span className="footer-logo">NFTme</span>
        </div>

        <nav className="footer-nav">
          <a href="#">Explore</a>
          <a href="#">Marketplace</a>
          <a href="#">Artists</a>
          <a href="#">Contact</a>
        </nav>

        <div className="footer-social">
          <button className="footer-icon">
            <img src="/images/ig.png" alt="Social 1" />
          </button>
          <button className="footer-icon">
            <img src="/images/fb.png" alt="Social 2" />
          </button>
          <button className="footer-icon">
            <img src="/images/twitter.png" alt="Social 3" />
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          Privacy policy&nbsp;&nbsp;|&nbsp;&nbsp;Copyright © Kartik Bansal 2022.
          All rights reserved.&nbsp;&nbsp;|&nbsp;&nbsp;Terms of service
        </p>
      </div>
    </footer>
  );
};

export default Footer;
