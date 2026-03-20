'use client';
import React, { useContext } from "react";
import '@/styles/Navbar.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import MessageWindow from "./__PopupNotification";
import { AuthContext } from "@/context/authContext"; // đường dẫn tới AuthContext
import { usePathname } from "next/navigation";

const logoChef = "/LogoChefColor2.png";

function navRightText(pageType: string) {
    if (pageType === "register") {
        return (<p>Already have account? <Link href={ROUTES.LOGIN} className="sign-text">Sign in</Link> here</p>);
    }
    if (pageType === "login") {
        return (<p>Don't have account yet? <Link href={ROUTES.REGISTER} className="sign-text">Sign up</Link> now</p>);
    }
    return null;
}

export default function Navbar() {
    const { isLoggedIn } = useContext(AuthContext);
    const pathname = usePathname();
    const [showPopUpNoti, setPopUpNoti] = React.useState(false);

    // quyết định kiểu navbar dựa vào login status + pathname
    let type: string;
    if (isLoggedIn) type = "full";
    else if (pathname === ROUTES.LOGIN) type = "login";
    else if (pathname === ROUTES.REGISTER) type = "register";
    else type = "beforeLogin";

    // render dựa theo type
    if (type === "full") {
        return (
            <header>
                <Link href={ROUTES.HOME} className="nav-logo-after">
                    <img src={logoChef} className="logo-img logo-size" />
                    <h3>SmarterChef</h3>
                </Link>
                <input type="checkbox" id="menu-toggle" hidden />
                <label htmlFor="menu-toggle" className="menu-logo">
                    <i className="bi bi-list"></i>
                </label>

                <div className="nav-mummy"></div>
                <div className="navigate">
                    <Link href={ROUTES.HOME} className="nav-logo">
                        <img src={logoChef} className="logo-img logo-size" />
                        <h3>SmarterChef</h3>
                    </Link>
                    <div className="nav-menu">
                        <Link href={ROUTES.HOME}>Home</Link>
                        <Link href={ROUTES.EXPLORE}>Explore</Link>
                        <Link href={ROUTES.ABOUT}>About us</Link>
                        <Link href={ROUTES.COMMUNITY}>Community</Link>
                    </div>
                    <div className="nav-account">
                        <i className="bi bi-bell-fill" onClick={() => setPopUpNoti(prev => !prev)}></i>
                        <Link href={ROUTES.PROFILE} className="account-link">
                            <i className="bi bi-person-circle"></i>
                            <div className="account-text">
                                <p>Brian Nguyen</p>
                                <p>Rank: User</p>
                            </div>
                        </Link>
                    </div>
                </div>
                {showPopUpNoti && <MessageWindow />}
            </header>
        );
    } else if (type === "login" || type === "register") {
        return (
            <header>
                <Link href={ROUTES.HOME} className="nav-logo-after">
                    <img src={logoChef} className="logo-img logo-size" />
                    <h3>SmarterChef</h3>
                </Link>
                <input type="checkbox" id="menu-toggle" hidden />
                <label htmlFor="menu-toggle" className="menu-logo">
                    <i className="bi bi-list"></i>
                </label>

                <div className="nav-mummy"></div>
                <div className="navigate">
                    <Link href={ROUTES.HOME} className="nav-logo">
                        <img src={logoChef} className="logo-img logo-size" />
                        <h3>SmarterChef</h3>
                    </Link>
                    <div className="nav-menu"></div>
                    <div className="nav-account">
                        {navRightText(type)}
                    </div>
                </div>
            </header>
        );
    } else {
        // beforeLogin
        return (
            <header>
                <Link href={ROUTES.HOME} className="nav-logo-after">
                    <img src={logoChef} className="logo-img logo-size" />
                    <h3>SmarterChef</h3>
                </Link>
                <input type="checkbox" id="menu-toggle" hidden />
                <label htmlFor="menu-toggle" className="menu-logo">
                    <i className="bi bi-list"></i>
                </label>

                <div className="nav-mummy"></div>
                <div className="navigate">
                    <Link href={ROUTES.HOME} className="nav-logo">
                        <img src={logoChef} className="logo-img logo-size" />
                        <h3>SmarterChef</h3>
                    </Link>
                    <div className="nav-menu">
                        <Link href={ROUTES.HOME}>Home</Link>
                        <Link href={ROUTES.ABOUT}>About us</Link>
                    </div>
                    <Link className="nav-login" href={ROUTES.LOGIN}>
                        <button className="__green-button">Login</button>
                    </Link>
                </div>
            </header>
        );
    }
}
