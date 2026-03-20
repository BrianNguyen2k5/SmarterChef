"use client";
import React, { useState } from "react";
import weekly from '@/components/JSON/weeklyFood.json';
import '@/styles/__DetailRecipe.css';
import '@/app/globals.css';
import { ROUTES } from "@/constants/routes";
import Link from "next/link";

type RecipeFormType = {
    foodImg: string;
    foodName: string;
    foodCreator: string;
    score: number;
    numberRating: number;
};

function RecipeCard({ foodImg, foodName, foodCreator, score, numberRating }: RecipeFormType) {
    const numberOfStars = () => {
        const max = 5;
        const stars = [];
        for (let i = 1; i <= max; i++) {
            if (score >= i) {
                stars.push(<i key={i} className="bi bi-star-fill"></i>);
            } else if (i - 1 < score && score < i) {
                stars.push(<i key={i} className="bi bi-star-half"></i>);
            } else {
                stars.push(<i key={i} className="bi bi-star"></i>);
            }
        }
        return stars;
    };

    return (
        <Link href={ROUTES.DETAILS} className="recipe-food-link">
            <div className="recipe-food-describe">
                <div className="recipe-food-detail">
                    <p>{foodName}</p>
                </div>
                <p className="recipe-food-creator">{foodCreator}</p>
                <div className="recipe-rating">
                    <div className="recipe-stars-row">
                        {numberOfStars()}
                        <span className="recipe-score">{score.toFixed(1)}</span>
                    </div>
                    <p className="recipe-rating-count">{numberRating} ratings</p>
                </div>
            </div>
        </Link>
    );
}

const InforRecipe: React.FC = () => {
    const [centerIndex, setCenterIndex] = useState(0);

    const handleNext = () => {
        setCenterIndex((prev) => (prev + 1) % weekly.length);
    };

    const handlePrev = () => {
        setCenterIndex((prev) => (prev - 1 + weekly.length) % weekly.length);
    };

    const getIndex = (index: number) => {
        return (index + weekly.length) % weekly.length;
    };

    return (
        <div className="recipe-container">
            <h2 className="recipe-title">Your saved recipes ({weekly.length})</h2>
            <div className="recipe-carousel">
                <button className="recipe-arrow-btn left" onClick={handlePrev}>&#10094;</button>
                <div className="recipe-food-save">
                    {/* Món bên trái */}
                    <div className="recipe-food-card side">
                        <img src={weekly[getIndex(centerIndex - 1)].foodImg} className="recipe-food-img" alt="" />
                        <RecipeCard {...weekly[getIndex(centerIndex - 1)]} />
                    </div>

                    {/* Món ở giữa */}
                    <div className="recipe-food-card center">
                        <img src={weekly[centerIndex].foodImg} className="recipe-food-img" alt="" />
                        <RecipeCard {...weekly[centerIndex]} />
                    </div>

                    {/* Món bên phải */}
                    <div className="recipe-food-card side">
                        <img src={weekly[getIndex(centerIndex + 1)].foodImg} className="recipe-food-img" alt="" />
                        <RecipeCard {...weekly[getIndex(centerIndex + 1)]} />
                    </div>
                </div>
                <button className="recipe-arrow-btn right" onClick={handleNext}>&#10095;</button>
            </div>
            <button className="recipe-see-more-btn __green-button">See more</button>
        </div>
    );
};

export default InforRecipe;
