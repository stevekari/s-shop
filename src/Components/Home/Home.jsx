import React from "react";
import Cards from "../Porducts/Cards/Cards";
import { Link } from "react-router-dom";
import { products } from "../../data";

export default function Home() {
  return (
    <div>
      {products.map((product, id) => (
        <Cards key={id} {...product} />
      ))}

      {/* <Items /> */}
    </div>
  );
}
