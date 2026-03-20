'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import '../styles/__HeaderMainBeforeLogin.css';
import logo from '/LogoChefColor2.png';


export default function HeaderMainBeforeLogin() {
    return (
        <div className="header">
            {/* Logo */}
            <Link href={ROUTES.HOME} className="logo">
                {/* Chef Icon */}
                <img src={logo.src} className="logo__icon" />
                {/* SmarterChef Text */}
                <div className="logo__text">SmarterChef</div>
            </Link>

            {/* Navigation Menu */}
            <div className="nav">
                {/* Home Button with underline */}
                <Link href={ROUTES.HOME} className="home">Home</Link>

                {/* About Us */}
                <Link href={ROUTES.ABOUT} className="about-us">About Us</Link>

                {/* Login Button */}
                <Link href={ROUTES.LOGIN} className="login">
                    <div className="login__button">
                        <span className="login__text">Login</span>
                    </div>
                </Link>
            </div>
        </div>
    );
}