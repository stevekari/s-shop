import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Girls.css";

import { nextProducts } from "../../../data";
import TrendItems from "../../Porducts/Trends/TrandItems/TrendItems";
import { seasonThemes } from "../../Cart/IconItems";
import SeasonHero from "./Components/SeasonHero";
import ProductCarousel from "./Components/ProductCarousel";



export default function Girls() {
  const [currentSeason, setCurrentSeason] = useState("Spring 2024");
  const navigate = useNavigate();

  const handleShopNow = () =>
    navigate("/new-season", {
      state: { season: currentSeason, theme: seasonThemes[currentSeason] }
    });

  const handleProductClick = (p) =>
    navigate(`/product/${p.id}`, { state: { product: p } });

  return (
    <div className="girls-page">
      <SeasonHero
        currentSeason={currentSeason}
        setCurrentSeason={setCurrentSeason}
        theme={seasonThemes[currentSeason]}
        onShop={handleShopNow}
      />

      <ProductCarousel
        products={nextProducts}
        onProductClick={handleProductClick}
      />

      <div className="trend-section-wrapper">
        <TrendItems />
      </div>
    </div>
  );
}