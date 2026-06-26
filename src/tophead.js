import React from "react";
import { Outlet ,Link } from "react-router";
import { useSelector,useDispatch } from "react-redux";


export default function TopHead(){
    let {totalcount}= useSelector((state)=>state.cartslice);
    
    function Header(){
        return (
            <>
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="font-extrabold text-[#ff5200] text-2xl md:text-3xl">Swiggy</div>
            <div className="flex items-center gap-8 font-medium">
            <div className="hidden md:flex items-center gap-6">
                <a href="" target="_blank">Swiggy Corporate</a>
                <a href="" target="_blank">Search</a>
                <a href="" target="_blank">Offers</a>
                <a href="" target="_blank">Help</a>
                <a href="" target="_blank">Sign in</a>
            </div>
            <div className="flex justify-end items-center font-medium">
                <Link to="/cart">
                <button  className="bg-[#ff5200] text-white px-4 py-2 rounded-lg">Cart ({totalcount})</button>
                </Link>
            </div>
            </div>
            
            </div>
            </>
        )
    }

    return (
        <>
        <Header/>
        <Outlet/>
        </>
    )
}