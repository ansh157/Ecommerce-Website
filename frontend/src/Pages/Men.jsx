import React from "react";
import { useContext } from "react";
import { ShopContext } from "../Context/Context";
import { Item } from "../Components/Item/Item";
import { Navigation } from "../Components/Navigation/Navigation"
import { Footer } from "../Components/Footer/Footer";
import "../Pages/Styles/Men.css"

export const Men = () => {
  const { products } = useContext(ShopContext);
  const menProducts = products.filter((p) => p.category === "men");

  return (
    <>
    <Navigation />
    <div className="men-main">
      <div className="men-product-display">
        {menProducts.map((i) => (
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
