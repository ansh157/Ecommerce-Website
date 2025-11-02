import "./SaleBanner.css"
import saleImg from "../../assets/saleimg.jpg"

export const SaleBanner = () => {
    return (
        <div className="sale-banner-main">
            <div className="sale-img">
                <img src={saleImg} alt="" />
            </div>
            <div className="sale-text">
                <h2>PAYDAY <br /> SALE NOW</h2>
                <p>30% off on order above ₹3999/-</p>
            </div>
        </div>
    )
}