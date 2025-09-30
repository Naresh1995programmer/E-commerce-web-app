import React from 'react'
import './Footer.css';
import logo from "../Assets/logo-img/logo.jpg";
import facebook_icon from "../Assets/facebook.png";
import insta_icon from "../Assets/insta.png";
import twitter_icon from "../Assets/twitter.png";
import youtube_icon from "../Assets/youtube.png";

const Footer = () => {
    return (
        <div className='footer'>
            <div className="footer-logo">
                <img src={logo} alt="" />
                <p>SHOPPY WEAR</p>
            </div>
            <ul className='footer-links'>
                <li>Company</li>
                <li>Details</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
            <div className="footer-socialmedia-icons">
                <div className="socialmedia-icon-container">
                    <img src={facebook_icon} alt="" />
                </div>
                <div className="socialmedia-icon-container">
                    <img src={insta_icon} alt="" />
                </div>
                <div className="socialmedia-icon-container">
                    <img src={twitter_icon} alt="" />
                </div>
                <div className="socialmedia-icon-container">
                    <img src={youtube_icon} alt="" />
                </div>
            </div>
            <div className="footer-copyright">
                <hr />
                <p>Copyright @ 2025 - All rights Reserved</p>
            </div>

        </div>
    )
}

export default Footer