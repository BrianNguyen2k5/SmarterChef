import React from "react";
import '../styles/Footer.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Link from "next/link";
import { ROUTES } from "@/constants/routes";

const logo = '/LogoChefColor1.png'

const Footer = () => {
    return (
        <footer>
            <div className="content">
                <h2>Contact us</h2>
                <div className="site-follow">

                    <div className="site-link">
                        <h3>Site link</h3>
                        <div className="detail">
                            <p>Visit our website</p>
                            <ul className="link">
                                <li><Link href={ROUTES.HOME}>Home (SmarterChef AI main page)</Link></li>
                                <li><Link href={ROUTES.EXPLORE}>Explore</Link></li>
                                <li><Link href={ROUTES.ABOUT}>About us</Link></li>
                                <li><Link href={ROUTES.COMMUNITY}>Community</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="follow-us">
                        <h3>Follow us</h3>
                        <div className="detail">
                            <p>If there is something wrong for your experience, please notify it for us.</p>
                            <ul>
                                <li>Phone number:  0123 456 789</li>
                                <li>Social media:
                                    <i className="bi bi-facebook social-media"></i>
                                    <i className="bi bi-twitter-x social-media"></i>
                                    <i className="bi bi-instagram social-media"></i>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

            </div>

            <div className="location-opening content">
                <div className="location">
                    <h3>Location</h3>
                    <div className="detail">
                        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Distinctio voluptate corporis blanditiis.</p>
                    </div>
                </div>

                <div className="opening-hours">
                    <h3>Opening hours</h3>
                    <div className="detail">
                        <p>Morning: 8:00 A.M. → 11:30 A.M.</p>
                        <p>Afternoon: 1:30 P.M. → 4:00 P.M.</p>
                    </div>
                </div>
            </div>

            <div className="footer-logo">
                <img src={logo}></img>
                <span className="logo-title">SmarterChef</span>
                <span className="logo-subtitle">@SmarterChef, created in 31/07/2025</span>
            </div>
        </footer>
    )
}

export default Footer