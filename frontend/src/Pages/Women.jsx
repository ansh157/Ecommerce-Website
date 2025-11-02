import React from "react";
import { useContext } from "react";
import { ShopContext } from "../Context/Context";
import { Item } from "../Components/Item/Item";
import { Navigation } from "../Components/Navigation/Navigation"
import { Footer } from "../Components/Footer/Footer";
import "../Pages/Styles/Women.css"

export const Women = () => {
  const { products } = useContext(ShopContext);
  const womenProducts = products.filter((p) => p.category === "women");

  return (
    <>
    <Navigation />
    <div className="women-main">
      <div className="women-product-display">
        {womenProducts.map((i) => (
          <Item
            key={i.id}
            id={i.id}
            image={i.image}
            name={i.name}
            price={i.price}
          />
        ))}
      </div>
    </div>
    <Footer />
    </>
  );
};
