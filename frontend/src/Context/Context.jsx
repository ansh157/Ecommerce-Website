import { createContext, useState} from "react";

import {products} from "../assets/products"; 
// products is an array of objects having details of all the products.

export const ShopContext = createContext(null);

const getDefaultCart = () => {
    let cart = {}; // empty cart object.
    for(let i = 0; i<products.length; i++){
        cart[products[i].id] = 0;
    }
    return cart;
} // returning a default cart having all the indexs of the products set as 0, that is the count of the product in the cart

export const ContextProvider = (props) => {
    const [cartItem, setCartItem] = useState(getDefaultCart());
    // by calling a function inside the useState the empty cart that the funciton is returning will be set as the cartItem
    
    // adding item to the cart function.
    const addToCart = (itemId) => {
        setCartItem((prev) => ({...prev, [itemId]:prev[itemId]+1}));
    }
    console.log(cartItem);

    const removeFromCart = (itemId) => {
        setCartItem((prev) => ({ ...prev, [itemId]:prev[itemId]-1}));
    }

    const getTotalAmount = () => {
        let totalAmount = 0;
        for(const item in cartItem){
            // itrerating over an object.
            if(cartItem[item] > 0){
                let itemInfo = products.find((product)=>product.id === Number(item))
                totalAmount += itemInfo.price * cartItem[item];
            }
        }
        return totalAmount;
    }
    
    const contextValue = {products, cartItem, addToCart, removeFromCart, getTotalAmount};
    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}