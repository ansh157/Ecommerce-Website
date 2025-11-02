import "./ProductComp.css";
import { useContext } from "react";
import { ShopContext} from "../../Context/Context"

export const ProductComp = (prop) => {

    const {addToCart} = useContext(ShopContext);

    return (
        <>
            <div className="product-main">
                <div className="product-img">
                    <img src={prop.image} alt="product-img" />
                </div>
                <div className="product-details">
                    <h2>{prop.name}</h2>
                    <h3>{prop.description}</h3>
                    <h1>{prop.price}</h1>
                    <button onClick={()=>{addToCart(prop.id)}}>Add to Cart</button>
                </div>
            </div>
        </>
    )
}