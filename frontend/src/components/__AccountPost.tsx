import React from "react";
import "@/styles/__AccountPost.css";
import post from "@/components/JSON/post.json";
import "bootstrap-icons/font/bootstrap-icons.css";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import StarScoreRow from "@/components/__StarScoreRow";

type RecipeFormType = {
    foodImg: string;
    foodName: string;
    foodCreator: string;
    score: number;
    numberRating: number;
};

function AccountFoodCard({ foodImg, foodName, foodCreator, score, numberRating }: RecipeFormType) {
    return (
        <Link href={ROUTES.DETAILS} className="account-food-card">
            <img src={foodImg} className="account-food-img" alt={foodName} />
            <div className="account-food-describe">
                <div className="account-food-detail">
                    <p>{foodName}</p>
                </div>
                <div className="account-food-rating">
                    <StarScoreRow score={score} />
                    <p className="account-rating-count">{numberRating} ratings</p>
                </div>
            </div>
        </Link>
    );
}

const AccountPost = () => {
    return (
        <main>
            <div className="account-posts">
                <h2 className="account-heading-title">Your recent posts on community page</h2>
                <div className="account-food-container">
                    {post.map((item, index) => (
                        <AccountFoodCard
                            key={index}
                            foodImg={item.foodImg}
                            foodName={item.foodName}
                            foodCreator={item.foodCreator}
                            score={item.score}
                            numberRating={item.numberRating}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
};

export default AccountPost;
