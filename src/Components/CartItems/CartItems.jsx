import React, { useContext, useEffect, useState } from 'react'
import './CartItems.css';
import { Shopcontext } from '../../Context/Shopcontext';
import delete_icon from "../Assets/delete.png";
import cart_icon from "../Assets/cart.png";
import { useNavigate } from 'react-router-dom';

const CartItems = () => {
    const { all_products, addToCart, cartItem, removeFromCart, getTotalCartAmount, fetchCartDataFromBackend, discountedCartAmount, setDiscountedCartAmount } = useContext(Shopcontext);

    const [promocode, setPromocode] = useState("");
    const [promocheck, setPromocheck] = useState('NEW_CUSTOMER');
    const [ispromocodeApplied, setIspromocodeApplied] = useState(false);
     
    // console.log(cartItem)
    // console.log(getTotalCartAmount()[0]);


    useEffect(() => {
        // console.log("Cart items updated:", cartItem);
    }, []);

    const navigate = useNavigate();

    const handleCheckOut = () => {
        if (getTotalCartAmount()[0] <= 0 && !discountedCartAmount ) {
            
            alert("There is no cart Items to checkout, please add the product")

        } else {
            navigate('/payment');
        }


    }
    const handlepromocode = () => {
        if (promocheck === promocode) {
            alert("5% discount will be applied in your total amount")
            setDiscountedCartAmount(getTotalCartAmount()[0] - getTotalCartAmount()[0] * 0.05);
            setPromocheck("NEW_CUSTOMER");
            setIspromocodeApplied(true)

        } else {
            alert("Your promocode is invalid")
            setIspromocodeApplied(false)
        }

    }


    useEffect(() => {
        const fetchData = async () => {
            await fetchCartDataFromBackend();
        };
        fetchData();
    });


    return (
        <div className='cartitems'>
            <div className="cartItems-format-main">
                <p>Product</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
                <p>Add item</p>
            </div>
            <hr />
            {all_products.map((e) => {
                // console.log(cartItem[e.id] > 0);
                if (cartItem[e.id] > 0) {
                    return <div key={e.id} className="cartitem-container">
                        <div className="cartitems-format cartItems-format-main">
                            <img src={e.image} className='cartitems-image' alt="main-image" />
                            <p>{e.name}</p>
                            <p>${e.new_price}</p>
                            <button className='cartItem-quantity'>{cartItem[e.id]}</button>
                            <p> {cartItem[e.id] * e.new_price}</p>
                            <img className='remove-cart' src={delete_icon} onClick={() => { removeFromCart(e.id) }} alt="" />
                            <img className='add-item-quantity' src={cart_icon} onClick={() => addToCart(e.id)} alt="" />
                        </div>
                        <hr />
                    </div>
                }
                return null;
            })}
            <div className="cartitems-down">
                <div className="cartitems-total">
                    <h1>Cart Item</h1>
                    <div className="cartitems-total-box">
                        <p>Sub-total</p>
                        <p> {ispromocodeApplied? discountedCartAmount  : `$${getTotalCartAmount()[0]}` }</p>
                    </div>
                    <div className="cartitems-total-box">
                        <p>Shipping fee</p>
                        <p>FREE</p>
                    </div>
                    <div className="cartitems-total-box">
                        <h3>Total-amount</h3>
                        <p>{ispromocodeApplied? discountedCartAmount  : `$ ${getTotalCartAmount()[0]}` }  </p>

                    </div>
                    {ispromocodeApplied &&
                        (<p style={{ color: "red", fontSize: "16px" }}>
                            5% Discount is applied in your total amount ${getTotalCartAmount()[0]}
                        </p>)}

                    <button onClick={handleCheckOut}>Proceed to checkout</button>
                </div>
                <div className="cartitems-promocode">
                    <h2>PromoCode</h2>
                    <p>If you have promocode, please enter here</p>
                    <div className="cartitems-promocode-box">
                        <input type="text" placeholder='Your Promo code' onChange={(e) => { setPromocode(e.target.value) }} />
                        <button onClick={() => handlepromocode(promocode)}>Submit</button>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default CartItems