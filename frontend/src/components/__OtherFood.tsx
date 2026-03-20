import React from "react";
import '@/styles/OtherFood.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import otherFoodData from './JSON/OtherFood.json';
import { RecipeForm } from "./__RecipeForm";

const OtherFood = () => {
    return (
        <div className="advertising">
            <h2>Other food you might want to check out</h2>
            <div className="advertise-container">
                <div className="row3-ad">
                    {/* mapping to otherFood */}
                    {otherFoodData.slice(0, 3).map((food, index) => (
                        <RecipeForm key={index} type="other" side={"left"} foodImg={food.foodImg} foodName={food.foodName} foodCreator={food.foodCreator} score={0} numberRating={0} foodSubtitle={food.subtitle} foodDate={food.date} />
                    ))}
                </div>
                <div className="ad1-food">
                    <RecipeForm type="other" side={"right"} foodImg={otherFoodData[3].foodImg} foodName={otherFoodData[3].foodName} foodCreator={otherFoodData[3].foodCreator} score={0} numberRating={0} foodSubtitle={otherFoodData[3].subtitle} foodDate={otherFoodData[3].date} />
                </div>
            </div>
        </div>
    )
}

export default OtherFood