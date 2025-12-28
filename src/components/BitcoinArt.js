import React from "react";
import "../styles/BitcoinArt.css";

const BitcoinArt = () => {
  return (
    <section className="bitcoin-art">
      <div className="bitcoin-art-container">
        <div className="bitcoin-art-image">
          <img src="/images/bitcoin.png" alt="Bitcoin Art" />
        </div>

        <div className="bitcoin-art-content">
          <h2>Bitcoin Art Work</h2>
          <p className="artist">Created by Jonathan Borba</p>

          <div className="bid-section">
            <div className="bid-info">
              <div className="bid-item">
                <p className="label">Current Bid</p>
                <p className="value">1.09 ETH</p>
                <p className="usd">$1,835</p>
              </div>
              <div className="divider"></div>
              <div className="bid-item">
                <p className="label">Auction Ends in</p>
                <div className="countdown">
                  <div className="time-box">
                    <span>18</span>
                    <p>Hours</p>
                  </div>
                  <div className="time-box">
                    <span>57</span>
                    <p>Minutes</p>
                  </div>
                  <div className="time-box">
                    <span>14</span>
                    <p>Seconds</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button className="view-art-btn">View Art Work →</button>
        </div>
      </div>
    </section>
  );
};

export default BitcoinArt;
