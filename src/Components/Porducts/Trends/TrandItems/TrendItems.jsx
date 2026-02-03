import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./TrendItems.css";
import { kidProducts } from "../../../../data";

export default function TrendItems() {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [animated, setAnimated] = useState(false);
  const [currentTrendIndex, setCurrentTrendIndex] = useState(0);
  const navigate = useNavigate();

  const trendCategories = [
    {
      title: "OutWear",
      image:
        "https://cdn.pixabay.com/photo/2020/03/11/10/08/camera-4921646_1280.jpg",
      count: 45,
      link: "/category/outwear",
    },
    {
      title: "Top Picks",
      image:
        "https://cdn.pixabay.com/photo/2021/08/11/11/54/kid-6538294_1280.jpg",
      count: 32,
      link: "/category/top-picks",
    },
    {
      title: "OutWear",
      image:
        "https://cdn.pixabay.com/photo/2022/01/17/16/08/boy-6945158_1280.jpg",
      count: 28,
      link: "/category/outwear",
    },
  ];

  const featuredItems = [
    {
      title: "ANIMAL PRINT",
      image:
        "https://media.istockphoto.com/id/465066991/es/foto/beb%C3%A9-joven-modelo-posando.jpg?s=612x612&w=0&k=20&c=8cWoAh3wwajhCVq44WRCW7ZaqoupRJe2Vz8xOQuA2fk=",
      description:
        "Add a little fun to their wardrobe with animal prints dresses, long sleeve tops tiahts and more",
      link: "/category/animal-print",
      color: "#FF6B6B",
    },
    {
      title: "COLD WEATHER ESSENTIALS",
      image:
        "https://cdn.pixabay.com/photo/2018/12/31/01/11/girl-3904263_1280.jpg",
      description:
        "Perfect styles for chilly days, ke y days, keep the, cosy in padded coats, super soft accessories and more",
      link: "/category/winter",
      color: "#4ECDC4",
    },
    {
      title: "GINGHAM",
      image:
        "https://cdn.pixabay.com/photo/2022/05/07/11/30/boy-7180054_1280.jpg",
      description:
        "From statement dresses and lightweight trousers, these are the pieces they'll want to check out",
      link: "/category/gingham",
      color: "#FFD166",
    },
  ];

  const brandItems = [
    {
      name: "Lipsy Girls",
      image:
        "https://cdn.pixabay.com/photo/2023/08/28/13/02/little-girl-8219152_1280.jpg",
      link: "/brand/lipsy",
    },
    {
      name: "BAKER BY TED BAKER",
      image:
        "https://cdn.pixabay.com/photo/2021/08/13/13/11/kid-6543096_1280.jpg",
      link: "/brand/ted-baker",
    },
    {
      name: "LITTLE BIRD BY JOOLS OLIVER",
      image:
        "https://cdn.pixabay.com/photo/2015/12/21/05/45/girl-1102086_1280.jpg",
      link: "/brand/jools-oliver",
    },
  ];

  useEffect(() => {
    // Trigger animations on mount
    const timer = setTimeout(() => setAnimated(true), 100);

    // Auto rotate trending categories
    const interval = setInterval(() => {
      setCurrentTrendIndex((prev) => (prev + 1) % trendCategories.length);
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const handleCategoryClick = (link) => {
    navigate(link);
  };

  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className="Trends-Container">
      {/* Trending Now Section */}
      <div className="trending-header slide-in">
        <h3>Trending Now</h3>
        <div className="trending-indicator">
          {trendCategories.map((_, index) => (
            <span
              key={index}
              className={`indicator-dot ${
                currentTrendIndex === index ? "active" : ""
              }`}
              onClick={() => setCurrentTrendIndex(index)}
            ></span>
          ))}
        </div>
      </div>
      <hr className="animated-hr" />

      <div className="Img-Items">
        {trendCategories.map((category, index) => (
          <div
            className={`Text-Img ${animated ? "animate" : ""}`}
            key={index}
            style={{ animationDelay: `${index * 0.2}s` }}
            onMouseEnter={() => setHoveredItem(`trend-${index}`)}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={() => handleCategoryClick(category.link)}
            role="button"
            tabIndex={0}
            aria-label={`Browse ${category.title} category`}
            onKeyDown={(e) =>
              e.key === "Enter" && handleCategoryClick(category.link)
            }
          >
            <div className="image-wrapper">
              <img
                src={category.image}
                alt={category.title}
                className={currentTrendIndex === index ? "active-trend" : ""}
              />
              <div className="image-overlay"></div>
              {hoveredItem === `trend-${index}` && (
                <div className="hover-content">
                  <span className="item-count">{category.count} items</span>
                  <button className="explore-btn">
                    Explore Collection{" "}
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              )}
            </div>
            <div className="text-content">
              <h3>{category.title}</h3>
              <span className="trending-badge">
                <i className="fa-solid fa-fire"></i> Trending
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Character Shop Banner */}
      <div className={`Trending-Charater ${animated ? "animate" : ""}`}>
        <div className="Text-Mgs">
          <h2>
            The <span className="highlight">Character</span> Shop
            <div className="title-decoration"></div>
          </h2>
          <p className="subtitle">
            Discover magical outfits for your little ones
          </p>
          <button
            className="shop-now-btn"
            onClick={() => navigate("/character-shop")}
          >
            Shop Now <i className="fa-solid fa-arrow-right"></i>
          </button>
          <div className="character-stats">
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Characters</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2K+</span>
              <span className="stat-label">Outfits</span>
            </div>
          </div>
        </div>
        <div className="Trending-Img">
          <img
            src="https://media.istockphoto.com/id/2218430944/photo/schoolkids-embracing-diversity-and-friendship-looking-up-at-the-sky.jpg?s=612x612&w=0&k=20&c=1ZiPV3_l5a73KGElOgoq598FmjnfyqzIfl_nkywXcDQ="
            alt="Character Shop Collection"
          />
          <div className="character-badges">
            <span className="character-badge">Superhero</span>
            <span className="character-badge">Princess</span>
            <span className="character-badge">Animal</span>
            <span className="character-badge">Fantasy</span>
          </div>
        </div>
      </div>

      {/* Featured Section */}
      <div className="featured-header">
        <h1>Featured</h1>
        <a href="/featured" className="view-all-link">
          View All <i className="fa-solid fa-arrow-right"></i>
        </a>
      </div>

      <div className="T-Featured">
        {featuredItems.map((item, index) => (
          <div
            className={`Text-Imgs ${animated ? "animate" : ""}`}
            key={index}
            style={{
              animationDelay: `${index * 0.3}s`,
              "--featured-color": item.color,
            }}
            onMouseEnter={() => setHoveredItem(`featured-${index}`)}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={() => handleCategoryClick(item.link)}
            role="button"
            tabIndex={0}
            aria-label={`View ${item.title} collection`}
            onKeyDown={(e) =>
              e.key === "Enter" && handleCategoryClick(item.link)
            }
          >
            <div className="featured-image-wrapper">
              <img src={item.image} alt={item.title} />
              <div
                className="color-overlay"
                style={{ backgroundColor: `${item.color}20` }}
              ></div>
              {hoveredItem === `featured-${index}` && (
                <div className="featured-hover-content">
                  <button className="featured-shop-btn">Shop Collection</button>
                </div>
              )}
            </div>
            <div className="featured-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="featured-tags">
                <span className="featured-tag">New Arrival</span>
                <span className="featured-tag">Popular</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Occasion Shop */}
      <div className="occasion-header">
        <h2>Shop by Occasion</h2>
        <p>Perfect outfits for every special moment</p>
      </div>

      <div className="Occassion-shop">
        {kidProducts.slice(0, 5).map((product, index) => (
          <div
            className={`Occassion ${animated ? "animate" : ""}`}
            key={product.id}
            style={{ animationDelay: `${index * 0.1}s` }}
            onMouseEnter={() => setHoveredItem(`occasion-${index}`)}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={() => handleProductClick(product)}
            role="button"
            tabIndex={0}
            aria-label={`View ${product.itemName}`}
            onKeyDown={(e) => e.key === "Enter" && handleProductClick(product)}
          >
            <div className="occasion-image-wrapper">
              <img src={product.imgPth} alt={product.itemName} />
              {product.discount && (
                <div className="occasion-discount">-{product.discount}%</div>
              )}
              <div className="occasion-overlay"></div>
              {hoveredItem === `occasion-${index}` && (
                <div className="occasion-hover-content">
                  <span className="occasion-price">€{product.newPrice}</span>
                  <button className="quick-view-btn">
                    <i className="fa-solid fa-eye"></i>
                  </button>
                </div>
              )}
            </div>
            <div className="occasion-content">
              <h4>{product.itemName}</h4>
              <div className="occasion-tag">
                <i className="fa-solid fa-calendar"></i>{" "}
                {product.occasion || "Everyday"}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Brand Section */}
      <div className="brand-header">
        <h2>Featured Brands</h2>
        <p>Discover our most loved collections</p>
      </div>

      <div className="Img-Items brand-items">
        {brandItems.map((brand, index) => (
          <div
            className={`Text-Img brand-item ${animated ? "animate" : ""}`}
            key={index}
            style={{ animationDelay: `${index * 0.2}s` }}
            onMouseEnter={() => setHoveredItem(`brand-${index}`)}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={() => navigate(brand.link)}
            role="button"
            tabIndex={0}
            aria-label={`View ${brand.name} brand`}
            onKeyDown={(e) => e.key === "Enter" && navigate(brand.link)}
          >
            <div className="brand-image-wrapper">
              <img src={brand.image} alt={brand.name} />
              <div className="brand-overlay"></div>
              {hoveredItem === `brand-${index}` && (
                <div className="brand-hover-content">
                  <button className="brand-shop-btn">
                    Shop {brand.name.split(" ")[0]}
                  </button>
                </div>
              )}
            </div>
            <div className="brand-content">
              <h4>{brand.name}</h4>
              <div className="brand-rating">
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star-half"></i>
                <span className="rating-text">4.5</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
