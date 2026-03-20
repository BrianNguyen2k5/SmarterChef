'use client';
import React, { useState, useRef, useMemo } from 'react';
import '../styles/__FoodRecipes.css';

// Interfaces
interface Comment {
    author: string;
    time: string;
    text_star: string;
    content: string;
}

interface FoodData {
    title: string;
    author: string;
    date: string;
    description: string;
    rating: number;
    ratingsCount: number;

    category: string;
    cookingTime: string;

    ingredients: string[];
    steps: { number: number; description: string }[];
    images: string[];
}

// Components
const StarRating = ({
    rating,
    isClickable = false,
    onRatingChange
}: {
    rating: number;
    isClickable?: boolean;
    onRatingChange?: (rating: number) => void;
}) => {
    const stars = [];
    const maxStars = 5;

    for (let i = 1; i <= maxStars; i++) {
        let starClass = 'bi ';

        if (rating >= i) {
            starClass += 'bi-star-fill';
        } else if (i - 1 < rating && rating < i) {
            starClass += 'bi-star-half';
        } else {
            starClass += 'bi-star';
        }

        if (isClickable) {
            starClass += ' clickable-star';
        } else {
            starClass += ' stars-icon';
        }

        stars.push(
            <i
                key={i}
                className={starClass}
                onClick={isClickable ? () => {
                    const newRating = rating === i ? 0 : i;
                    onRatingChange?.(newRating);
                } : undefined}
            />
        );
    }

    return <>{stars}</>;
};

const RatingDisplay = ({ rating, ratingsCount }: { rating: number; ratingsCount: number }) => (
    <div className="details-rating">
        <div className="details-rating-stars">
            <StarRating rating={rating} />
            <span className="details-rating-number">{rating}</span>
        </div>
        <p className="details-rating-count">{ratingsCount} ratings</p>
    </div>
);

const CommentItem = ({ comment }: { comment: Comment }) => (
    <div className="comment">
        <div className="comment-name">
            <strong className='comment-author'>{comment.author}</strong>
            <span className="comment-time">• {comment.time}</span>
            <span className='comment-star'>
                <i className='bi bi-star-fill comment-star-icon'></i>
                {comment.text_star}
            </span>
        </div>
        <p className='comment-desc'>{comment.content}</p>
    </div>
);

const FoodGallery = ({ images, altPrefix }: { images: string[]; altPrefix: string }) => (
    <div className="food-images">
        {images.map((image, index) => (
            <img
                key={index}
                className="food-image"
                src={image}
                alt={`${altPrefix} ${index + 1}`}
            />
        ))}
    </div>
);

const IngredientsList = ({ ingredients }: { ingredients: string[] }) => (
    <div className="ingredients-section">
        <h3 className='ingredient-title'>Ingredients</h3>
        <ul className="ingredients-list">
            {ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
            ))}
        </ul>
    </div>
);

const CookingSteps = ({ steps }: { steps: { number: number; description: string }[] }) => (
    <div className="cooking-steps">
        <h3 className='cooking-step-title'>Cooking steps</h3>
        <div className="steps-list">
            {steps.map((step) => (
                <div className="step" key={step.number}>
                    <h4 className='step-number'>Step {step.number}</h4>
                    <p className='step-desc'>{step.description}</p>
                </div>
            ))}
        </div>
    </div>
);


export default function FoodRecipes() {
    const [saved, setSaved] = useState(false);

    const handleSaveClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setSaved(!saved);
    };
    // Mock data - có thể chuyển thành props hoặc fetch từ API
    const foodData: FoodData = useMemo(() => ({
        title: "Chef John's Succotash",
        author: "John Mitzewich",
        date: "22/06/2025",
        description: "This may be America's oldest vegetable recipe, coming from a Narragansett Indian word, 'msickquatash,' which, according to the Merriam-Webster Dictionary, means 'boiled corn kernels.' When most of you hear the word succotash, you probably don't think of a delicious vegetable side dish, you probably think of the catchphrase, 'Sufferin' succotash!' But succotash really is a great and very underrated recipe.",
        rating: 4.5,
        ratingsCount: 230,
        category: "món mặn",
        cookingTime: "30 phút",
        images: ["/Food6.webp", "/Food62.png", "/Food63.png"],
        ingredients: [
            "1 tablespoon, olive oil",
            "1 ½ teaspoons, butter",
            "½ yellow onion, diced",
            "salt and freshly ground black pepper",
            "½ red bell pepper, diced",
            "1 jalapeno pepper, sliced",
            "3 cloves garlic, minced",
            "½ cup diced tomatoes",
            "½ teaspoon ground cumin",
            "1 pinch cayenne pepper",
            "2 green zucchinis, cut into cubes",
            "4 ounces fresh green beans, cut into 1/2-inch pieces",
            "¼ cup water",
            "1 ½ cups corn",
            "1 cup frozen baby lima beans, thawed"
        ],
        steps: [
            { number: 1, description: "Heat olive oil and butter in a skillet over medium-high heat." },
            { number: 2, description: "Cook and stir onions with a pinch of salt in hot butter and oil until onions is softened and slightly browned, about 5 minutes." },
            { number: 3, description: "Add red bell pepper, jalapeno, and garlic, cook and stir until peppers are fragrant and softened, 3 to 4 minutes." },
            { number: 4, description: "Stir tomatoes, cumin, black pepper, and cayenne pepper into onion mixture; cook and stir until heated through, 1 to 2 minutes." },
            { number: 5, description: "Add zucchini, green beans, water, and a pinch of salt; cook until zucchini are almost tender, 3 to 5 minutes." },
            { number: 6, description: "Stir corn and lima beans into zucchini mixture until heated through. Remove from heat; stir until heating stops, about 1 minute more. Season with salt." }
        ]
    }), []);

    const comments: Comment[] = useMemo(() => [
        {
            author: "Brian Nguyen",
            time: "1 month ago",
            text_star: "4/5",
            content: "I like to make the marinade, portion it out with serving-size salmon cuts and then freeze individually in Ziploc bags. I can then set one out to thaw during the day and it's ready to cook up for a dinner. I live alone and this makes for a healthy meal and reduced prep time, plus I can buy a bigger cut of fish which is more economical in terms of cost.",
        },
        {
            author: "Khanh Chung",
            time: "1 month ago",
            text_star: "3/5",
            content: "What did you serve it with? Making this for mother's Day brunch.",
        },
        {
            author: "User 3",
            time: "2 weeks ago",
            text_star: "2/5",
            content: "This recipe is so easy and delicious!",
        },
        {
            author: "User 4",
            time: "1 week ago",
            text_star: "4/5",
            content: "My kids loved it!",
        },
        {
            author: "User 5",
            time: "2 days ago",
            text_star: "5/5",
            content: "Will make again for sure.",
        },
    ], []);

    // State
    const [visibleComments, setVisibleComments] = useState(2); // trạng thái: số lượng comment hiển thị, ban đầu chỉ hiện 2 comment
    const [userRating, setUserRating] = useState(0); // trạng thái: lưu rating, ban đầu 0 sao, khi click cập nhật rating

    // Refs
    const commentSectionRef = useRef<HTMLDivElement>(null); // con trỏ tham chiếu đến phần comment

    // Handlers
    const handleSeeMore = () => {
        setVisibleComments(prev => Math.min(prev + 2, comments.length)); // click vào seemore, hiện thêm 2 comment
    };

    const scrollToComments = () => {
        commentSectionRef.current?.scrollIntoView({ behavior: 'smooth' }); // khi click vào comment -> scroll xuống phần comment
    };

    return (
        <div className="page-container">
            <div id="content">
                {/* Food Detail Header */}
                <div className="food-detail-header">
                    <h1 className='food-detail-title'>Food detail</h1>
                    <div className="orange-decoration"></div>
                </div>

                {/* Main Food Card */}
                <div className="main-food-card-wrapper">
                    <div className="main-food-card">
                        <div className="food-info">
                            <div className="food-text">
                                <div className="text-top">
                                    <h2 className='food-text-title'>{foodData.title}</h2>
                                    <p className="food-text-author">By: {foodData.author}</p>
                                    <p className="food-text-date">{foodData.date}</p>
                                </div>
                                <p className="food-description">{foodData.description}</p>
                            </div>
                            <RatingDisplay rating={foodData.rating} ratingsCount={foodData.ratingsCount} />
                        </div>
                        <div className="food-image">
                            <img src={foodData.images[0]} alt="Hình món ăn chính" className='food-image-src' />
                        </div>
                    </div>
                    <div className="green-decoration"></div>
                </div>

                {/* Food Images Gallery */}
                <div className="food-block">
                    <div className="green-bar"></div>
                    <FoodGallery images={foodData.images} altPrefix="Món ăn" />
                    <hr />
                    <div className="food-info">
                        <div className="food-meta">
                            <p><strong>Loại món ăn:</strong> {foodData.category}</p>
                            <p><strong>Thời gian nấu:</strong> {foodData.cookingTime}</p>
                        </div>
                        <div className="food-actions">
                            <button className="food-info-btn comment-btn" onClick={scrollToComments}>Comment</button>
                            <button
                                onClick={handleSaveClick}
                                className={`food-info-btn save-btn ${saved ? "saved" : ""}`}
                            >
                                {saved ? "Saved" : "Save"}
                            </button>

                        </div>
                    </div>
                </div>

                {/* Ingredients and Steps */}
                <div className="recipe-content">
                    <IngredientsList ingredients={foodData.ingredients} />
                    <CookingSteps steps={foodData.steps} />
                </div>

                {/* Comments Section */}
                <div className="comments-section" ref={commentSectionRef}>
                    <h3>Comments ({comments.length})</h3>
                    <div className="orange-decoration"></div>
                    <h4>What do you think about this recipe?</h4>

                    <div className='Comment-container'>
                        <div className='comment-text'>
                            <div className="comment-form">
                                <div className="comment-input-section">
                                    <input type="text" placeholder="Enter here..." className='comment-input' />
                                    <button className='comment-input-btn'>
                                        <i className="bi bi-send-fill comment-input-sent"></i>
                                    </button>
                                </div>

                                <div className="comment-options">
                                    <div className="input-icons">
                                        <i className="bi bi-emoji-smile comment-icon"></i>
                                        <i className="bi bi-image comment-icon"></i>
                                    </div>

                                    <div className="details-rating-section">
                                        <span className='text-details-rating'>Your rating?</span>
                                        <div className="star-details-rating">
                                            <StarRating
                                                rating={userRating}
                                                isClickable={true}
                                                onRatingChange={setUserRating}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="comment-list">
                                <div className='comment-sort'>
                                    <span>Sort by</span>
                                    <i className="bi bi-arrow-down"></i>
                                </div>

                                {comments.slice(0, visibleComments).map((comment, idx) => (
                                    <CommentItem key={idx} comment={comment} />
                                ))}
                            </div>

                            {visibleComments < comments.length && (
                                <button className="__green-button" onClick={handleSeeMore}>
                                    See more
                                </button>
                            )}
                        </div>

                        <div className="overall-details-rating">
                            <span className='overtall-details-title'>Overall ratings</span>
                            <RatingDisplay rating={foodData.rating} ratingsCount={foodData.ratingsCount} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}