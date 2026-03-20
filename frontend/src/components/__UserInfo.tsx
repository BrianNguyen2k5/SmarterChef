"use client";
import React, { useState } from "react";
import "../styles/__UserInfo.css"; // đường dẫn tương đối từ components -> styles
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@/app/globals.css';

const coverPhoto = '/Food1.webp'; // Đường dẫn ảnh bìa
const avatarImage = '/FoodSorbet.png'; // Đường dẫn ảnh đại diện

const InforAccount: React.FC = () => {
    const [username, setUsername] = useState("Brian Nguyen");
    const [email, setEmail] = useState("thisisamail2000@gmail.com");
    const [password, setPassword] = useState("********");
    const [phone, setPhone] = useState("0123 456 789");

    const handleUpdate = () => {
        console.log("Updated info:", { username, email, password, phone });
        alert("Account information updated!");
    };

    return (
        <div className="account-container">
            {/* Ảnh bìa */}
            <div className="cover-photo">
                <img src={coverPhoto} alt="Cover" />
            </div>

            {/* Phần thông tin user */}
            <div className="profile-section">
                <div className="avatar-section">
                    <img className="avatar" src={avatarImage} alt="Avatar" />
                    <button className="account-btn">Your account</button>
                </div>

                <div className="profile-info">
                    <h2 className="username">{username}</h2>
                    <div className="bio-box">
                        <p>
                            I'm a Vietnamese guy that loves cooking, you can DM me and we can
                            be friends
                        </p>
                        <i className="bi bi-vector-pen"></i>
                    </div>
                </div>
            </div>

            {/* Thông tin tài khoản */}
            <div className="account-info">
                <div className="double-line">
                    <h3>Account information</h3>

                    <div className="form-row">
                        <label>User name</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div className="form-row">
                        <label>E-mail</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-row">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="form-row">
                        <label>Phone number</label>
                        <input
                            type="text"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>

                    <button className="update-btn __green-button" onClick={handleUpdate}>
                        Update
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InforAccount;
