import { useParams } from "react-router-dom"
import { ShopContext } from "../Context/Context"
import { useContext } from "react"
import { ProductComp } from "../Components/Product/ProductComp"
import { Navigation } from "../Components/Navigation/Navigation"
import { Footer } from "../Components/Footer/Footer"

export const ProductPage = () => {
    const { products } = useContext(ShopContext);
    const { id } = useParams(); // extracting the id param from the url
    const product = products.find((p) => p.id === Number(id)); 
    // we get the param in string format we convert it into our required format
    if(!product) return <div>Product not found!</div>
    return (
        <>
            <Navigation />
            <ProductComp image={product.image} price={product.price} name={product.name} description={product.description}/>
            <Footer />
        </>
    )
}