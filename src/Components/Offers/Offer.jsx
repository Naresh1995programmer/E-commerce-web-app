import React from 'react';
import './Offer.css';
import exclusive from "../Assets/exlcusive-image.png";

const Offer = () => {
    return (
        <div className='offers'>
            <div className="offer-left">
                <h1>Exclusive</h1>
                <h1>Offers for you</h1>
                <p>Only on best seller products</p>
                <button>Check now</button>
            </div>
            <div className="offer-right">
                <img src={exclusive} alt="" />
            </div>
        </div>
    )
}

export default Offer