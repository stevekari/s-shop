import React from "react";
import { seasons } from "../../../Cart/IconItems";


export default function SeasonHero({ currentSeason, setCurrentSeason, theme, onShop }) {
    return (
        <div className="Girls-Container animate-fade-in" style={{
            "--season-gradient": theme.gradient,
            "--season-color": theme.color
        }}>
            <div className="Girls-Img">
                <div className="season-tag">
                    <i className="fa-solid fa-leaf"></i>
                    <span>{currentSeason}</span>
                </div>

                <img src={theme.image} alt={currentSeason} className="hero-gif" />

                <div className="gradient-overlay"></div>

                <div className="floating-elements">
                    <div className="floating-icon dress"><i className="fa-solid fa-tshirt"></i></div>
                    <div className="floating-icon shoes"><i className="fa-solid fa-shoe-prints"></i></div>
                    <div className="floating-icon accessories"><i className="fa-solid fa-gem"></i></div>
                </div>

                <div className="Shop-Now">
                    <div className="shop-content">
                        <h2>{currentSeason.split(" ")[0]} <span className="highlight">Collection</span></h2>
                        <p>Discover the latest trends and styles for your little princess</p>

                        <div className="season-indicators">
                            {seasons.map(s => (
                                <span
                                    key={s}
                                    className={`season-dot ${currentSeason === s ? "active" : ""}`}
                                    onClick={() => setCurrentSeason(s)}
                                ></span>
                            ))}
                        </div>

                        <button className="shop-now-btn" onClick={onShop}>
                            <span>Shop Now <i className="fa-solid fa-arrow-right"></i></span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}