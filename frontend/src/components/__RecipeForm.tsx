'use client';
import { useState } from "react";
import '@/styles/OtherFood.css';
import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import StarScoreRow from "@/components/__StarScoreRow"; // ⬅️ import component bạn có sẵn

type RecipeFormType = {
    type?: string; // if other use for OtherFood else use as Default of RecipeForm
    side?: 'left' | 'right'; // only use when type is other, define 2 side left and right

    foodImg: string;
    foodName: string;
    foodCreator: string;
    score: number;
    numberRating: number;
    foodSubtitle?: string;
    foodDate?: string;
    key?: number; // add key as type number for mapping
};

function RecipeForm({
    type,
    side,
    foodImg,
    foodName,
    foodCreator,
    score,
    numberRating,
    foodSubtitle,
}: RecipeFormType) {
    const [saved, setSaved] = useState(false);

    const handleSaveClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();   // ⛔ chặn Link chuyển trang
        e.stopPropagation();  // ⛔ chặn lan sự kiện ra ngoài
        setSaved(!saved);
    };

    return (
        <>
            {type === "other" ? (
                <Link href={ROUTES.DETAILS} className="link-card">
                    <div className={side === "left" ? "ad3-food" : "ad1-food"}>
                        <img src={foodImg} alt={foodName} />
                        <div className="ad_food_description">
                            <p className="ad_food_title">{foodName}</p>
                            <p className="ad_food_creator">By: {foodCreator}</p>
                            <p className="ad_food_subtitle">{foodSubtitle}</p>
                        </div>
                    </div>
                </Link>
            ) : (
                <Link href={ROUTES.DETAILS} className="food link-card">
                    <img src={foodImg} className="picture-size" alt={foodName} />
                    <div className="food-describe">
                        <div className="food-detail">
                            <p>{foodName}</p>
                            <p className="food-creator">{foodCreator}</p>
                        </div>
                        <div className="rating">
                            <StarScoreRow score={score} />
                            <p>{numberRating} ratings</p>
                        </div>

                        <button
                            onClick={handleSaveClick}
                            className={`save-button ${saved ? "saved" : ""}`}
                        >
                            <i className={saved ? "bi bi-bookmark-fill" : "bi bi-bookmark"}></i>
                            {saved ? "Saved" : "Save"}
                        </button>
                    </div>
                </Link>
            )}
        </>
    );
}

export { RecipeForm };
export type { RecipeFormType };

