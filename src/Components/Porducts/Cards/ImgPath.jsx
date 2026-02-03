import React from "react";

export default function ImgPath({ imgPath, title }) {
  return (
    <div className="img-path-container">
      <img src={imgPath} alt={title || "Product image"} loading="lazy" />
    </div>
  );
}
