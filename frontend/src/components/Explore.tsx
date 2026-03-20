import React from "react";
import "../styles/Explore.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
import weekly from '@/components/JSON/weeklyFood.json';
import monthly from '@/components/JSON/monthly.json';
import { RecipeForm } from './__RecipeForm';

const ExploreMain = () => {
    return (
        <main>
            <div className="heading">
                <h2 className="heading-title">Searching for recipes</h2>
                <p className="heading-subtitle">Hey there, if there is a specific ingredient or food that you are
                    looking for their recipes, search for it here.</p>
                <div className="heading-search">
                    <input type="search"
                        placeholder="Enter here ..."
                        className="search-box"
                    ></input>
                    <i className="bi bi-search"></i>
                </div>
            </div>
            <div className="ranking">
                <h2>Ranking</h2>
                {/* Phần gạch phía dưới dùng ::after */}
                <div className="weekly">
                    <p className="sub-title">Weekly most popular food</p>

                    <div className="food-container">
                        {weekly.map((item, index) => (
                            <RecipeForm
                                key={index}
                                foodImg={item.foodImg}
                                foodName={item.foodName}
                                foodCreator={item.foodCreator}
                                score={item.score}
                                numberRating={item.numberRating} />
                        ))}
                    </div>
                </div>
                <button className="see-more-button">
                    See more
                </button>

                <div className="monthly">
                    <p className="sub-title">Monthly most popular food</p>

                    <div className="food-container">
                        {monthly.map((item, index) => (
                            <RecipeForm
                                key={index}
                                foodImg={item.foodImg}
                                foodName={item.foodName}
                                foodCreator={item.foodCreator}
                                score={item.score}
                                numberRating={item.numberRating} />
                        ))}
                    </div>
                </div>
                <button className="see-more-button">
                    See more
                </button>
            </div>


        </main>
    )
}

export default ExploreMain;