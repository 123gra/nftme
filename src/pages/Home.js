import React from "react";
import Hero from "../components/Hero";
import TrendingSection from "../components/TrendingSection";
import BitcoinArt from "../components/BitcoinArt";
import PopularArtists from "../components/PopularArtists";
import CommunitySection from "../components/CommunitySection";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div>
      <Hero />
      <BitcoinArt />
      <TrendingSection />
      <PopularArtists />
      <CommunitySection />
      <Footer />
    </div>
  );
};

export default Home;
