import React from "react";
import { Navigation } from "../Components/Navigation/Navigation"
import { Hero } from "../Components/Hero/Hero";
import { MenHero } from "../Components/MenHero/MenHero";
import { SaleBanner } from "../Components/SaleBanner/SaleBanner"; 
import { Footer } from "../Components/Footer/Footer";
import { Newsletter } from "../Components/Newsletter/Newsletter";

export const Home = () => {
    return (
        <div>
            <Navigation/>
            <Hero />
            <MenHero/>
            <SaleBanner />
            <Newsletter />
            <Footer />
        </div>
    )
}