import React, { useState } from "react";
import "./Hero.css"
import heroimg1 from  "../../assets/hero-model-1.jpg"
import heroimg2 from  "../../assets/hero-model-2.jpg"
import heroimg3 from  "../../assets/hero-model-3.jpg"
import {Link} from "react-router-dom"

export const Hero = () => {
    const [coupon, setCoupon] = useState(false);
    const couponHandler = () => {
        setCoupon(true);
        setTimeout(()=>{
            setCoupon(false);
        }, 5000)
    }
    return (
        <div className="hero-main">
            <div className="hero-text">
                <h3>NEW ARRIVAL ONLY</h3>
                <h1>new <br /> collections <br /> for everyone</h1>
                <div className="coupon" onClick={couponHandler}> {coupon ?<span>NEWUSER</span> :<span>Click for Coupon!</span>}</div>
            </div>
            <div className="hero-img">
                <img id="hero-img-1" src={heroimg1} alt="" />
                <img id="hero-img-2" src={heroimg2} alt="" />
                <img id="hero-img-3" src={heroimg3} alt="" />
            </div>
        </div>
    )
}