import React from "react";
import FoodRecipes from "@/components/__FoodRecipes";
import Footer from "@/components/__Footer";
import NavBar from "@/components/__Navbar";
import BoxChatMini from "@/components/__BoxChatMini";
import OtherFood from "@/components/__OtherFood";

export default function DETAILS() {
    return (
        <div>
            <NavBar type="full" />
            <FoodRecipes />
            <OtherFood />
            <Footer />
            <BoxChatMini />
        </div>
    );
}