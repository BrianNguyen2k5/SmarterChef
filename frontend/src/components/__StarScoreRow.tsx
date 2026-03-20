import React from "react";
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@/styles/__StarScoreRow.css';

type StarScoreRowProps = {
    score: number;
    max?: number; // mặc định 5 sao
};

const StarScoreRow: React.FC<StarScoreRowProps> = ({ score, max = 5 }) => {
    const numberOfStars = () => {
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
        <div className="account-stars-row">
            {numberOfStars()}
            <span className="account-score">{score.toFixed(1)}</span>
        </div>
    );
};

export default StarScoreRow;
