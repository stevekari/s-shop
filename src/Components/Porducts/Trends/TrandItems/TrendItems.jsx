import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./TrendItems.css";
import { kidProducts } from "../../../../data";
import { useLanguage } from "../../../../context/LanguageContext";

export default function TrendItems() {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [animated, setAnimated] = useState(false);
  const [currentTrendIndex, setCurrentTrendIndex] = useState(0);
  const navigate = useNavigate();
  const { t, translateProduct } = useLanguage();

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
      id: 101,
      title: "ANIMAL PRINT",
      itemName: "Animal Print Ruffle Dress",
      image:
        "https://media.istockphoto.com/id/465066991/es/foto/beb%C3%A9-joven-modelo-posando.jpg?s=612x612&w=0&k=20&c=8cWoAh3wwajhCVq44WRCW7ZaqoupRJe2Vz8xOQuA2fk=",
      description:
        "Add a little fun to their wardrobe with animal prints dresses, long sleeve tops tights and more.",
      mes: "Playful leopard and cheetah print cotton dress with ruffled hem.",
      newPrice: "24",
      oldPrice: "48",
      discount: 50,
      category: "Dresses",
      color: "#FF6B6B",
    },
    {
      id: 102,
      title: "COLD WEATHER ESSENTIALS",
      itemName: "Sherpa Padded Winter Coat",
      image:
        "https://cdn.pixabay.com/photo/2018/12/31/01/11/girl-3904263_1280.jpg",
      description:
        "Perfect styles for chilly days, keep them cosy in padded coats, super soft accessories and more.",
      mes: "Super-insulated quilted snow jacket with detachable faux fur hood.",
      newPrice: "42",
      oldPrice: "85",
      discount: 50,
      category: "Outerwear",
      color: "#4ECDC4",
    },
    {
      id: 103,
      title: "GINGHAM",
      itemName: "Gingham Check Trousers & Top Set",
      image:
        "https://cdn.pixabay.com/photo/2022/05/07/11/30/boy-7180054_1280.jpg",
      description:
        "From statement dresses and lightweight trousers, these are the pieces they'll want to check out.",
      mes: "Classic monochrome check relaxed trousers with breathable cotton crewneck.",
      newPrice: "28",
      oldPrice: "52",
      discount: 46,
      category: "Sets",
      color: "#FFD166",
    },
  ];

  const brandItems = [
    {
      id: 201,
      name: "Lipsy Girls",
      itemName: "Lipsy Girls Sparkle Party Dress",
      image:
        "https://cdn.pixabay.com/photo/2023/08/28/13/02/little-girl-8219152_1280.jpg",
      description: "Designer shimmer tulle party dress with satin waist bow.",
      mes: "Signature Lipsy occasion wear featuring premium tiered sequins and soft lining.",
      newPrice: "45",
      oldPrice: "90",
      discount: 50,
      category: "Brands",
    },
    {
      id: 202,
      name: "BAKER BY TED BAKER",
      itemName: "Ted Baker Quilted Floral Jacket",
      image:
        "https://cdn.pixabay.com/photo/2021/08/13/13/11/kid-6543096_1280.jpg",
      description: "Iconic gold zip trim floral print outerwear.",
      mes: "Luxury showerproof coat with rose gold metallic detailing and fleece lining.",
      newPrice: "55",
      oldPrice: "110",
      discount: 50,
      category: "Brands",
    },
    {
      id: 203,
      name: "LITTLE BIRD BY JOOLS OLIVER",
      itemName: "Little Bird Rainbow Stripe Knit",
      image:
        "https://cdn.pixabay.com/photo/2015/12/21/05/45/girl-1102086_1280.jpg",
      description: "Retro 70s inspired pure cotton rainbow crewneck knit.",
      mes: "Vintage cheerful rainbow colorway crafted from 100% sustainable organic yarn.",
      newPrice: "26",
      oldPrice: "50",
      discount: 48,
      category: "Brands",
    },
  ];

  useEffect(() => {
    // Trigger animations on mount
    const timer = setTimeout(() => setAnimated(true), 50);

    // Auto rotate trending categories
    const interval = setInterval(() => {
      setCurrentTrendIndex((prev) => (prev + 1) % trendCategories.length);
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const handleOpenItemToBuy = (item) => {
    const productData = {
      id: item.id || 100,
      itemName: item.itemName || item.title || item.name,
      mes: item.mes || item.description || "Premium boutique collection piece made with comfortable, luxury materials.",
      newPrice: item.newPrice || "29",
      oldPrice: item.oldPrice || "55",
      discount: item.discount || 45,
      category: item.category || "Featured Collection",
      imgPth: item.image || item.imgPth,
      rating: item.rating || 5,
      reviews: item.reviews || 95,
    };
    navigate("/single", { state: { product: productData } });
  };

  const handleProductClick = (product) => {
    navigate("/single", { state: { product } });
  };

  return (
    <div className="Trends-Container">
      {/* Trending Now Section */}
      <div className="trending-header slide-in">
        <h3>{t.trendingNow || "Trending Now"}</h3>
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

      {/* Featured Items Grid */}
      <div className="Img-Items">
        {featuredItems.map((item, index) => {
          const tp = translateProduct(item);
          return (
            <div
              className={`Text-Img ${animated ? "animate" : ""}`}
              key={index}
              style={{ animationDelay: `${index * 0.2}s` }}
              onClick={() => handleOpenItemToBuy(tp)}
              role="button"
              tabIndex={0}
              aria-label={`Buy ${tp.itemName || tp.title}`}
              onKeyDown={(e) =>
                e.key === "Enter" && handleOpenItemToBuy(tp)
              }
            >
              <div className="img-wrapper">
                <img src={item.image} alt={tp.itemName || tp.title} loading="lazy" />
                <div
                  className="img-overlay"
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="trending-tag">{t.trendingNow?.toUpperCase() || "TRENDING"}</span>
              </div>
              <div className="content">
                <h3>{tp.itemName || tp.title}</h3>
                <p>{tp.mes || tp.description}</p>
                <button
                  className="explore-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenItemToBuy(tp);
                  }}
                >
                  {t.shopNow} • €{item.newPrice} <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Character Shop Banner */}
      <div className={`Trending-Charater ${animated ? "animate" : ""}`}>
        <div className="Text-Mgs">
          <h2>
            {t.characterShop || "The Character Shop"}
            <div className="title-decoration"></div>
          </h2>
          <p className="subtitle">
            {t.characterSubtitle || "Discover magical outfits for your little ones"}
          </p>
          <button
            className="shop-now-btn"
            onClick={() => navigate("/")}
          >
            {t.shopNow} <i className="fa-solid fa-arrow-right"></i>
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
        <h1>{t.trendingNow || "Featured"}</h1>
        <a href="/featured" className="view-all-link">
          {t.all} <i className="fa-solid fa-arrow-right"></i>
        </a>
      </div>

      <div className="T-Featured">
        {featuredItems.map((item, index) => {
          const tp = translateProduct(item);
          return (
            <div
              className={`Text-Imgs ${animated ? "animate" : ""}`}
              key={index}
              style={{
                animationDelay: `${index * 0.3}s`,
                "--featured-color": item.color,
              }}
              onMouseEnter={() => setHoveredItem(`featured-${index}`)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => handleOpenItemToBuy(tp)}
              role="button"
              tabIndex={0}
              aria-label={`View ${tp.itemName || tp.title} collection`}
              onKeyDown={(e) =>
                e.key === "Enter" && handleOpenItemToBuy(tp)
              }
            >
              <div className="featured-image-wrapper">
                <img src={item.image} alt={tp.itemName || tp.title} />
                <div
                  className="color-overlay"
                  style={{ backgroundColor: `${item.color}20` }}
                ></div>
                {hoveredItem === `featured-${index}` && (
                  <div className="featured-hover-content">
                    <button className="featured-shop-btn">{t.buyNow} €{item.newPrice}</button>
                  </div>
                )}
              </div>
              <div className="featured-content">
                <h3>{tp.itemName || tp.title}</h3>
                <p>{tp.mes || tp.description}</p>
                <div className="featured-tags">
                  <span className="featured-tag">★ 4.9</span>
                  <span className="featured-tag">{t.sale}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Occasion Shop */}
      <div className="occasion-header">
        <h2>{t.shopByOccasion || "Shop by Occasion"}</h2>
        <p>Perfect outfits for every special moment</p>
      </div>

      <div className="Occassion-shop">
        {kidProducts.slice(0, 5).map((product, index) => {
          const tp = translateProduct(product);
          return (
            <div
              className={`Occassion ${animated ? "animate" : ""}`}
              key={product.id}
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredItem(`occasion-${index}`)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => handleProductClick(tp)}
              role="button"
              tabIndex={0}
              aria-label={`View ${tp.itemName}`}
              onKeyDown={(e) => e.key === "Enter" && handleProductClick(tp)}
            >
              <div className="occasion-image-wrapper">
                <img src={product.imgPth} alt={tp.itemName} />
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
                <h4>{tp.itemName}</h4>
                <div className="occasion-tag">
                  <i className="fa-solid fa-calendar"></i>{" "}
                  {tp.category || "Everyday"}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Brand Section */}
      <div className="brand-header">
        <h2>{t.featuredBrands || "Featured Brands"}</h2>
        <p>Discover our most loved collections</p>
      </div>

      <div className="Img-Items brand-items">
        {brandItems.map((brand, index) => {
          const tp = translateProduct(brand);
          return (
            <div
              className={`Text-Img brand-item ${animated ? "animate" : ""}`}
              key={index}
              style={{ animationDelay: `${index * 0.2}s` }}
              onMouseEnter={() => setHoveredItem(`brand-${index}`)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => handleOpenItemToBuy(tp)}
              role="button"
              tabIndex={0}
              aria-label={`View ${tp.itemName || brand.name} brand`}
              onKeyDown={(e) => e.key === "Enter" && handleOpenItemToBuy(tp)}
            >
              <div className="brand-image-wrapper">
                <img src={brand.image} alt={tp.itemName || brand.name} />
                <div className="brand-overlay"></div>
                {hoveredItem === `brand-${index}` && (
                  <div className="brand-hover-content">
                    <button className="brand-shop-btn">
                      {t.buyNow} • €{brand.newPrice}
                    </button>
                  </div>
                )}
              </div>
              <div className="brand-content">
                <h4>{tp.itemName || brand.name}</h4>
                <p style={{ fontSize: "0.82rem", color: "#64748b", margin: "4px 0 8px 0" }}>{tp.mes || brand.description}</p>
                <div className="brand-rating">
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star-half"></i>
                  <span className="rating-text">4.9</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
