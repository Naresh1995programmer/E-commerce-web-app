// frontend/src/Pages/PaymentPage.js

// import React from 'react';
import './PaymentPage.css';
import { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import visa from "../Assets/visa.jpg"
import master from "../Assets/master.jpg"
import discover from "../Assets/master.jpg";
import amex from "../Assets/amex.png"
import { Shopcontext } from '../../Context/Shopcontext';

const PaymentPage = () => {
    const navigate = useNavigate();
    const {  discountedCartAmount, getTotalCartAmount } = useContext(Shopcontext);
    const [userName, setuserName] = useState('');

    useEffect(() => {
        window.scrollTo(0, 0);
        const fetchusernameFromDatabase = async () => {
            const email = localStorage.getItem('email')
            try {
                const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/getUserDetails`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({email})
                })
                const data = await response.json();
                if (data.success) {
                    setuserName(data.username);
                    console.log(data.username)
                }

            } catch (error) {
                console.error("failed to fetch user details", error);

            }

        }

        fetchusernameFromDatabase();
    }, []);

    const handleMockPayment = () => {
        // Simulate payment success
        alert('Payment Successful!');
        navigate('/'); // Redirect to homepage or order summary
    };

    return (
        <div className="payment-page">
            <h1>CHECKOUT PAGE</h1>
            <hr />
            <p>This website uses information from your account to place this order</p>
            <div className="payment-page-layout">
                <div className="payment-left">
                    <div className="payment-address">
                        <h1>SHIPPING ADDRESS</h1>
                        <h2>Address</h2>
                        <h3>{userName || "Guest"}</h3>
                        <div className="select-addres">
                            <p>11 th Street, venis Island,<br /> Chicago norst east link road, china - 234</p>
                            <input type="radio" />
                        </div>

                        <p>+91-7865454555</p>
                    </div>
                    <hr />
                    <div className="payment-methods">
                        <h1>PAYMENT</h1>
                        <h3>Select Payment Method</h3>
                        <button className="mock-pay-button" onClick={handleMockPayment}>
                            Pay UPI
                        </button>
                        <div className="credit-debit-pay" onClick={handleMockPayment}>
                            <button className="mock-pay-button">Credit & Debit card</button>
                            <div className="payment-images">
                                <img src={visa} alt="" />
                                <img src={master} alt="" />
                                <img src={amex} alt="" />
                                <img src={discover} alt="" />
                            </div>
                        </div>
                        <button className="mock-pay-button" onClick={handleMockPayment}>
                            Net banking
                        </button>
                        <button className="mock-pay-button" onClick={handleMockPayment}>
                            EMI
                        </button>
                        <button className="mock-pay-button" onClick={handleMockPayment}>
                            Cash on Delivery
                        </button>
                    </div>
                </div>
                <div className="payment-right">
                    <div className="payment-summery">
                        <div className="cartitems-total">
                            <h1>Cart Item</h1>
                            <div className="cartitems-total-box">
                                <p>Sub-total</p>
                                <p>{discountedCartAmount ? `$${discountedCartAmount}` : `$${getTotalCartAmount()[0]}`}</p>
                            </div>
                            <div className="cartitems-total-box">
                                <p>Shipping fee</p>
                                <p>FREE</p>
                            </div>
                            <div className="cartitems-total-box">
                                <p>Total-amount</p>
                                <p>{discountedCartAmount ? `$${discountedCartAmount}` : `$${getTotalCartAmount()[0]}`}</p>
                            </div>
                            <button>Pay Now</button>
                        </div>
                        
                    </div>
                </div>
            </div>

        </div>
    );
};

export default PaymentPage;
