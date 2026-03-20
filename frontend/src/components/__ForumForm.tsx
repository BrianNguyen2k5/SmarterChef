import React from 'react';
import { useState } from 'react';
import '../styles/Community.css';
import postedList from '@/components/JSON/PostedForum.json';

// There are 2 types of forms: "your" and "posted"

export default function CommunityForumForm({ type }: { type: "your" | "posted" }) {
    const Avatar = "/LogoChefColor2.png"; 
    const [isSeeMoreComment, setIsSeeMoreComment] = useState(false);

    const displayPostedList = postedList.slice(0, isSeeMoreComment ? postedList.length : 1);

    return (
        <div className="CommunityForumForm">
            {type === "your" && (
                <div className="CommunityForumForm-your">
                    <div className="ForumForm-header">
                        <img src={Avatar} alt="Avatar" className="ForumForm-avatar" />
                        <p className="ForumForm-userName">Brian Nguyen</p>
                    </div>    

                    <div className="ForumForm-content">
                        <div className="ForumForm-input-row">
                            <input
                                className="ForumForm-input"
                                type="text"
                                placeholder="What is on your mind? ..."
                            />
                            
                            <button type="submit" className="btn btn-primary ForumForm-submit-button">
                                <i className="bi bi-send"></i>
                            </button>
                        </div>
                        
                        <div className="ForumForm-bottom">
                            <div className="ForumForm-actions">
                                <button className="ForumForm-action-button emotionButton" title="Emotion">
                                    <i className="bi bi-emoji-smile"></i>
                                </button>
                                <button className="ForumForm-action-button imageButton" title="Image">
                                    <i className="bi bi-image"></i>
                                </button>
                                <button className="ForumForm-action-button linkButton" title="Link">
                                    <i className="bi bi-link-45deg"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {type === "posted" && (
                <div className="CommunityForumForm-posted">
                    {displayPostedList.map((post, idx) => (
                        <div 
                            key={idx} 
                            className="ForumForm-posted-item"
                        >
                            <div className="ForumForm-posted-header">
                                <img src={Avatar} alt="Avatar" className="ForumForm-posted-avatar" />
                                <div className="ForumForm-posted-userInfo">
                                    <p className="ForumForm-posted-userName">{post.author}</p>
                                    <p className="ForumForm-posted-date">{post.date}</p>
                                </div>
                            </div>

                            <div className="ForumForm-posted-content">
                                <p className="ForumForm-posted-text">
                                    {post.title}
                                </p>
                                {post.image && (
                                    post.image.map((imgSrc: string, imgIdx: number) => (
                                        <img
                                            key={imgIdx}
                                            src={imgSrc}
                                            alt={`Post Image ${imgIdx + 1}`}
                                            className="ForumForm-posted-image"
                                        />
                                    ))
                                )}
                                <div className="ForumForm-posted-reactions">
                                    <button className="ForumForm-reaction-button like-button">
                                        <i className="bi bi-hand-thumbs-up"></i>
                                        <span className="reaction-count">({post.liked})</span>
                                    </button>
                                    <button className="ForumForm-reaction-button comment-button">
                                        <i className="bi bi-chat"></i>
                                        <span className="reaction-count">({post.comments})</span>
                                    </button>
                                </div>
                            </div>

                            <div className="ForumForm-posted-comments">
                                {post["comments-list"].map((comment, cidx) => (
                                    <div key={cidx} className="ForumForm-comment">
                                        <img src={Avatar} alt="Commenter Avatar" className="ForumForm-comment-avatar" />
                                        <div className="ForumForm-comment-content">
                                            <div className="ForumForm-comment-header">
                                                <span className="ForumForm-comment-userName">{comment.user}</span>
                                                {post.author && (
                                                    <>
                                                        <span className="ForumForm-comment-arrow">→</span>
                                                        <span className="ForumForm-comment-targetUser">{post.author}</span>
                                                    </>
                                                )}
                                                <span className="ForumForm-comment-date">{comment.date}</span>
                                            </div>
                                            <p className="ForumForm-comment-text">
                                                {comment.content}
                                            </p>
                                            <div className="ForumForm-comment-reactions">
                                                <button className="ForumForm-comment-reaction like-button">
                                                    <i className="bi bi-hand-thumbs-up"></i>
                                                    <span className="reaction-count">({comment.liked})</span>
                                                </button>
                                                <button className="ForumForm-comment-reaction comment-button">
                                                    <i className="bi bi-chat"></i>
                                                    <span className="reaction-count">({comment.reply || 0})</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    {postedList.length > 1 && (
                        <button className="ForumForm-see-more __green-button" onClick={() => setIsSeeMoreComment(!isSeeMoreComment)}>
                            {isSeeMoreComment ? "See less" : "See more"}
                        </button>
                    )}
                </div>
            )}
        </div>
   )
}