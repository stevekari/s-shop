import React, { useState, useEffect } from "react";
import "./Navigation.css";

export default function Navigation() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="Navigation-Container">
      <div className="Products fade-in">
        <h2>
          Products Found <span>(31797)</span>
        </h2>
        <div className="Navi-Select">
          <div className="Nav-Input">
            <input type="checkbox" name="sale" id="sale" />
            <label htmlFor="sale">Sale (31797)</label>
          </div>

          {!isMobile ? (
            <div className="Select-Section">
              <select name="size" className="select-animation">
                <optgroup label="Size">
                  <option value="">Size</option>
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                </optgroup>
              </select>
              <select name="category" className="select-animation">
                <optgroup label="Category">
                  <option value="">Category</option>
                  <option value="Trousers">Trousers</option>
                  <option value="Leggings">Leggings</option>
                  <option value="Shorts">Shorts</option>
                </optgroup>
              </select>
              <select name="color" className="select-animation">
                <optgroup label="Color">
                  <option value="">Color</option>
                  <option value="Blue">Blue</option>
                  <option value="Red">Red</option>
                  <option value="Brown">Brown</option>
                </optgroup>
              </select>
              <select name="pattern" className="select-animation">
                <optgroup label="Pattern">
                  <option value="">Pattern</option>
                  <option value="Plain">Plain</option>
                  <option value="Print">Print</option>
                </optgroup>
              </select>
              <select name="use" className="select-animation">
                <optgroup label="Use">
                  <option value="">Use</option>
                  <option value="Casual">Casual</option>
                  <option value="Holiday">Holiday</option>
                  <option value="Sportwear">Sportwear</option>
                </optgroup>
              </select>
              <select name="more" className="select-animation">
                <optgroup label="More">
                  <option value="">More</option>
                  <option value="Casual">Casual</option>
                  <option value="Holiday">Holiday</option>
                  <option value="Sportwear">Sportwear</option>
                </optgroup>
              </select>
              <select name="sort" className="select-animation">
                <optgroup label="Sort">
                  <option value="">Sort</option>
                  <option value="Price">Price</option>
                  <option value="Popularity">Popularity</option>
                  <option value="Newest">Newest</option>
                </optgroup>
              </select>
            </div>
          ) : (
            <div className="mobile-filters slide-in">
              <select className="mobile-select">
                <option value="">Filter & Sort</option>
                <option value="size">Size</option>
                <option value="category">Category</option>
                <option value="color">Color</option>
                <option value="pattern">Pattern</option>
                <option value="use">Use</option>
                <option value="sort">Sort By</option>
              </select>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
