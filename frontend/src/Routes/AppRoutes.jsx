import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import {Home} from '../Pages/Home'
import {Login} from '../Pages/Login'
import {Signup} from '../Pages/Signup'
import {Cart} from '../Pages/Cart'
import {Men} from '../Pages/Men'
import {Women} from '../Pages/Women'
import { ProductPage } from "../Pages/ProductPage";

export const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/login' element={<Login/>}/>
                <Route path='/signup' element={<Signup/>}/>
                <Route path='/cart' element={<Cart/>}/>
                <Route path='/men' element={<Men/>}/>
                <Route path='/women' element={<Women/>}/>
                <Route path= '/product/:id' element={<ProductPage />}/>
            </Routes>
        </BrowserRouter>
    )
}