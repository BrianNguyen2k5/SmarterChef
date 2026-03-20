'use client';
import React, { useState, useContext } from "react";
import { useRouter } from "next/navigation";
import "../styles/Login.css";
import { ROUTES } from "../constants/routes";
import { AuthContext } from "@/context/authContext";

const Login = () => {
    const router = useRouter();
    const { login } = useContext(AuthContext);
    const [form, setForm] = useState({ identifier: "", password: "" });
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("http://localhost:3000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Login failed");
                setLoading(false);
                return;
            }

            // Lưu token
            localStorage.setItem("accessToken", data.accessToken);
            localStorage.setItem("refreshToken", data.refreshToken);

            alert(data.message || "Login successful");

            // cập nhật trạng thái login toàn cục
            login();

            router.push(ROUTES.HOME);
        } catch (err: any) {
            alert(err.message || "Something went wrong");
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-curve-wrapper">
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

            <div className="login-container">
                <h2 className="login-title">Login</h2>

                <form className="login-form" onSubmit={handleLogin}>
                    <label className="login-label">• Username/ Email</label>
                    <input
                        type="text"
                        className="login-input"
                        value={form.identifier}
                        onChange={(e) =>
                            setForm({ ...form, identifier: e.target.value })
                        }
                        required
                    />

                    <label className="login-label">• Password</label>
                    <input
                        type="password"
                        className="login-input"
                        value={form.password}
                        onChange={(e) =>
                            setForm({ ...form, password: e.target.value })
                        }
                        required
                    />

                    <button type="submit" className="login-button" disabled={loading}>
                        Login
                    </button>
                </form>

                <div className="google-signin-wrapper">
                    <p className="google-text">Or sign in with</p>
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

export default Login;
