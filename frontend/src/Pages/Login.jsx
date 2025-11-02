import React from "react";
import { LoginForm } from "../Components/LoginForm/LoginForm";
import { Navigation } from "../Components/Navigation/Navigation"
import { Footer } from "../Components/Footer/Footer"

export const Login = () => {
    return (
        <>
            <Navigation />
            <LoginForm />
            <Footer />
        </>
    )
}