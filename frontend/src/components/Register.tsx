"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import "../styles/Register.css";
import { ROUTES } from "../constants/routes";

const Register = () => {
    const router = useRouter();
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        console.log("Submitting form:", form);

        try {
            const res = await fetch("http://localhost:3000/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const data = await res.json();
            console.log("Response:", res.status, data);

            if (!res.ok) {
                alert(data.message || "Registration failed"); // alert lỗi từ BE
                return;
            }

            alert("Đăng ký thành công!"); // alert thành công
            router.push(ROUTES.LOGIN);
        } catch (err) {
            console.error("Fetch error:", err);
            alert("Something went wrong, please try again."); // alert lỗi network
        }
    };

    return (
        <div className="register-page">
            <div className="register-curve-wrapper">
                <svg
                    viewBox="0 0 1440 382"
                    preserveAspectRatio="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M0 0L80.4 42.4444C159.6 84.8889 320.4 169.778 480 183.926C639.6 198.074 800.4 141.481 960 148.556C1119.6 155.63 1280.4 226.37 1359.6 261.741L1440 297.111V382H1359.6C1280.4 382 1119.6 382 960 382C800.4 382 639.6 382 480 382C320.4 382 159.6 382 80.4 382H0V0Z"
                        fill="#DFF9D9"
                    />
                </svg>
            </div>

            <div className="register-container">
                <h2 className="register-title">Register</h2>

                <form className="register-form" onSubmit={handleRegister}>
                    <label className="register-label">• Username</label>
                    <input
                        type="text"
                        name="username"
                        className="register-input"
                        value={form.username}
                        onChange={handleChange}
                        required
                    />

                    <label className="register-label">• Email</label>
                    <input
                        type="email"
                        name="email"
                        className="register-input"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <label className="register-label">• Password</label>
                    <input
                        type="password"
                        name="password"
                        className="register-input"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" className="register-button">
                        Register
                    </button>
                </form>

                <div className="google-signin-wrapper">
                    <p className="google-text">Or sign up with</p>
                    <a href="#" className="google-button">
                        <img
                            src="/google-logo.png"
                            alt="Google"
                            className="google-logo"
                        />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Register;
