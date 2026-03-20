import React from "react";
import '@/styles/__InforNavbar.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { ROUTES } from '../constants/routes';
import Link from 'next/link';

const logoChef = '/LogoChefColor2.png';

const NavBar = () => {
    return (
        <header>
            <div className="nav-logo-after">
                <img src={logoChef} className="logo-img logo-size"></img>
                <h3>SmarterChef</h3>
            </div>

            <input type="checkbox" id="menu-toggle" hidden />
            <label htmlFor="menu-toggle" className="menu-logo">
                <i className="bi bi-list"></i>
            </label>

            <div className="navigate">
                <div className="nav-logo">
                    <img src={logoChef} className="logo-img logo-size"></img>
                    <h3>SmarterChef</h3>
                </div>
                <div className="nav-menu">
                    <Link href={ROUTES.HOME}>Home</Link>
                    <Link href={ROUTES.EXPLORE}>Explore</Link>
                    <Link href={ROUTES.ABOUT}>About us</Link>
                    <Link href={ROUTES.COMMUNITY}>Community</Link>
                </div>

            </div>
        </header>
    )
}

export default NavBar