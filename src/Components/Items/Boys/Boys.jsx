import React, { useEffect, useRef, useState } from "react";
import { productsBoys } from "../../../data";
import BigCards from "../../Porducts/BigCards/BigCards";
import "./Boys.css";

export default function Boys() {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems(
              (prev) => new Set([...prev, entry.target.dataset.index])
            );
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    const cards = document.querySelectorAll(".card-item");
    cards.forEach((card) => {
      if (observerRef.current) {
        observerRef.current.observe(card);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div className="Boys-Page">
      <div className="page-header">
        <h1>Boys Collection</h1>
        <p className="page-subtitle">Discover our latest styles for boys</p>
      </div>

      <div className="Boys-Grid">
        {productsBoys && productsBoys.length > 0 ? (
          productsBoys.map((product, index) => (
            <div
              key={product.id}
              className={`card-item ${
                visibleItems.has(String(index)) ? "visible" : ""
              }`}
              data-index={index}
            >
              <BigCards {...product} />
            </div>
          ))
        ) : (
          <div className="no-products">
            <p>No products available</p>
          </div>
        )}
      </div>
    </div>
  );
}
