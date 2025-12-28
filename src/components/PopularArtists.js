import React from "react";
import "../styles/PopularArtists.css";

const PopularArtists = () => {
  const artists = [
    { id: 1, name: "Ferhat Deniz", image: "/images/pop1.png" },
    { id: 2, name: "Sebastian", image: "/images/pop2.png" },
    { id: 3, name: "Javier Miranda", image: "/images/pop3.png" },
    { id: 4, name: "Javier Miranda", image: "/images/pop4.png" },
  ];

  return (
    <section className="popular-artists">
      <div className="section-header">
        <h2>Popular Artists</h2>
        <button className="view-all-btn">View all Artists →</button>
      </div>

      <div className="artists-grid">
        {artists.map((artist) => (
          <div key={artist.id} className="artist-card">
            <img
              src={artist.image}
              alt={artist.name}
              className="artist-avatar"
            />
            <h3>{artist.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularArtists;
