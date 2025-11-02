import React from "react";
import { Navigation } from "../Components/Navigation/Navigation"
import { Footer } from "../Components/Footer/Footer"
import { SignupForm } from "../Components/SignupForm/SignupForm"

export const Signup = () => {
    return (
        <>  
            <Navigation />
            <SignupForm />
            <Footer />
        </>
    )
}