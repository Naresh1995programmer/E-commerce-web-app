import React from 'react'
import hand_icon from "../Assets/hand_icon.png";
import latest_dress from "../Assets/latestDress.jpg";
import arrow_icon from "../Assets/arrow_icon.png";
import "./Hero.css"

const Hero = () => {
    return (
        <div className='Hero-container'>
            <div className="Hero-left">
                <div>
                    <h2>New Arrivals Only</h2>
                    <div className="Hand-icon">
                        <p>New</p>
                        <img src={hand_icon} alt="" />
                    </div>
                    <p>Collections</p>
                    <p>EveryOne</p>
                </div>

                <div className="latest-collection">
                    <div>Latest Collection</div>
                    <img src={arrow_icon} alt="" />
                </div>

            </div>

            <div className="Hero-right">
                <img src={latest_dress} alt="" />

            </div>

        </div>
    )
}

export default Hero