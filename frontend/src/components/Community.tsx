"use client";
import React, { useState, useEffect } from 'react';
import '../styles/Community.css'; 
import '../styles/Explore.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import ForumForm from './__ForumForm';
import { RecipeForm } from './__RecipeForm';
import 'bootstrap-icons/font/bootstrap-icons.css';
import HelperNotification from './__HelperNotification';
import SubmitForm from './__SubmitForm';

export default function Community() {
    const RecipesList = [
        {
            RecipeID: 1,
            RecipeName: "Spaghetti Carbonara",
            RecipeAuthor: "Chef Mario",
            AverageRating: 4.5,
            NumberRating: 120,
            RecipeImage: "/LogoChefColor2.png",
            Description: "A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper."
        },

        {
            RecipeID: 2,
            RecipeName: "Chicken Curry",
            RecipeAuthor: "Chef Priya",
            AverageRating: 4.7,
            NumberRating: 200,
            RecipeImage: "/LogoChefColor2.png",
            Description: "A spicy and flavorful chicken dish cooked with a blend of spices and coconut milk."
        },

        {
            RecipeID: 3,
            RecipeName: "Vegetable Stir Fry",
            RecipeAuthor: "Chef Li",
            AverageRating: 4.2,
            NumberRating: 95,
            RecipeImage: "/LogoChefColor2.png",
            Description: "A quick and easy vegetable stir fry recipe that's perfect for a weeknight dinner."
        },
        {
            RecipeID: 4,
            RecipeName: "Beef Tacos",
            RecipeAuthor: "Chef Carlos",
            AverageRating: 4.6,
            NumberRating: 150,
            RecipeImage: "/LogoChefColor2.png",
            Description: "Delicious beef tacos topped with fresh salsa and avocado."
        },
    ]

    const LogoImage = "/LogoChefColor2.png";
    const [isSeeMoreForum, setIsSeeMoreForum] = useState(false);
    const [isSeeMorePosted, setIsSeeMorePosted] = useState(false);
    const [isHelper, setIsHelper] = useState(false);
    const [showSubmitForm, setShowSubmitForm] = useState(false);
    
    // Logic for displaying recipes based on see more state
    const displayedRecipes = isSeeMorePosted ? RecipesList : RecipesList.slice(0, 3);

    const handleSeeMoreForum = () => {
        setIsSeeMoreForum(!isSeeMoreForum);
    };

    const handleSeeMorePosted = () => {
        setIsSeeMorePosted(!isSeeMorePosted);
    };

    return (
        <>
            {/* Submit Form Modal */}
            <SubmitForm 
                isOpen={showSubmitForm} 
                onClose={() => setShowSubmitForm(false)} 
            />
            
            <div className="Community">
                
            <div className="Community-content">
                <p className="Community-content-title1">
                    Cooking Community
                </p>

                <p className="Community-content-title2">
                    A place to share your cooking knowledge and recipes to the world
                </p>

                <div className="Community-content-bar">
                    <div className="Community-content-bar-item SearchBar">
                        <input
                            type="text"
                            placeholder="Search in community"
                            className="Community-content-bar-input"
                        />
                    </div>


                </div>
            </div>

            <div className="Community-forum">
                <div className="CommunityForumForm-header">
                    <p className="CommunityForumForm-header-text">Community Forum</p>
                    <button 
                        className="helper" 
                        onClick={() => setIsHelper(!isHelper)}
                    >
                            <p className="helper-text">What is this</p>
                            <i className="bi bi-question-circle helper-icon"></i>
                    </button>
                    {isHelper && (
                        <HelperNotification 
                            type='community-forum' 
                            onClose={() => setIsHelper(false)}
                        />
                    )}
                </div>

                <ForumForm type="your" />
                <ForumForm type="posted" />
            </div>

            <div className="Community-posted">
                <div className="CommunityForumForm-header">
                    <p className="CommunityForumForm-header-text">Posted Recipes</p>
                    <button 
                        className="helper" 
                        onClick={() => setIsHelper(!isHelper)}
                    >
                        <p className="helper-text">What is this</p>
                        <i className="bi bi-question-circle helper-icon"></i>
                    </button>

                    {isHelper && (
                        <HelperNotification 
                            type='posted-recipes' 
                            onClose={() => setIsHelper(false)}
                        />
                    )}
                </div>

                <div className="Community-posted-recipes">
                    <div className="Community-post-your-recipe">
                        <p className="Community-post-your-recipe-title">Post your recipe</p>
                        <div className="post-recipe-header">
                            <img src={LogoImage} alt="User Avatar" className="post-recipe-avatar" />
                            <p className="post-recipe-name">Brian Nguyen</p>
                        </div>
                        <div className="Community-post-your-recipe-content">
                            <p className="post-recipe-text">Share your recipes with community here!</p>
                            <button 
                                className="__green-button"
                                onClick={() => setShowSubmitForm(true)}
                            >
                                Submit my recipe
                            </button>
                        </div>
                    </div>

                    <div className="Community-other-recipes">
                        <p className="other-recipes-title">Other users latest recipe</p>
                        <div className="recipes-grid">
                            {displayedRecipes.map((recipe) => (
                                <RecipeForm
                                    key={recipe.RecipeID}
                                    foodImg={recipe.RecipeImage}
                                    foodName={recipe.RecipeName}
                                    foodCreator={recipe.RecipeAuthor}
                                    score={recipe.AverageRating}
                                    numberRating={recipe.NumberRating}
                                />
                            ))}
                        </div>
                    </div>

                    <button className='Community-see-more __green-button' onClick={handleSeeMorePosted}>
                        {isSeeMorePosted ? 'See less' : 'See more'}
                    </button>
                </div>
            </div>
        </div>
        </>
    );
}
