import React, { useContext } from 'react';
import './ProductDisplay.css';
import star from "../Assets/star.png";
import star_ratingicon from "../Assets/star-rating.png";
import { Shopcontext } from '../../Context/Shopcontext';
import axios from 'axios';

const ProductDisplay = (props) => {

    const {addToCart} = useContext(Shopcontext);
    const { product } = props;

    const handleAddToCart = async () => {
        console.log("API Base URL:", process.env.REACT_APP_API_BASE_URL);

        addToCart(product.id)
        let username = localStorage.getItem('username');
        try {
            const response = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/addtocart`, {
                username,
                productId:`${product.id}`
            })
            if(response.data.success){
                alert("Product added to cart!");
            }else{
                alert("failed to add product to cart")
            }
        } catch (error) {
            alert("Unable to fetch cart details");
            console.error(error);
        }

    }

    return (
        <div className='product-display'>
            <div className="product-display-left">
                <div className="productdisplay-img-list">
                    <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                </div>
                <div className="productdisplay-img">
                    <img className='productdisplay-main-img' src={product.image} alt="" />

                </div>

            </div>
            <div className="product-display-right">
                <h1>{product.name}</h1>
                <div className="productdisplay-right-staricon">
                    <img src={star} alt="" />
                    <img src={star} alt="" />
                    <img src={star} alt="" />
                    <img src={star} alt="" />
                    <img src={star_ratingicon} alt="" />
                    <p>(122)</p> <p style={{fontSize:"18px", fontWeight:"700"}}>100+ bought in <span style={{fontWeight:"200"}}>past month</span></p>
                </div>
                
                <div className="productdisplay-right-prices">
                    
                    <div className='productdisplay-price-new'> <p><span>-24%</span> Rs.</p>{product.new_price}</div>
                    <div className='productdisplay-price-old'>M.R.P.: {product.old_price} <div className="taxes"> inclusive of all taxes</div></div>

                </div>
                <div className="productdisplay-right-description">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Dolores quas sint omnis rerum minima culpa at quod explicabo
                    qui architecto vero, officiis neque totam natus modi, veniam blanditiis.
                    Corporis, asperiores!

                </div>
                <div className="productdisplay-right-size">
                    <h1>Select size</h1>
                    <div className="productdisplay-right-selectsize">
                        <div>S</div>
                        <div>M</div>
                        <div>L</div>
                        <div>XL</div>
                        <div>XXL</div>
                    </div>
                </div>
                <button onClick={() => handleAddToCart()}>Add to cart</button>
                <p className="productDisplay-right-category"><span>Category :</span> women, mens, croptop</p>
                <p className="productDisplay-right-tags"><span>Tags :</span> modern, Latest</p>


            </div>

        </div>
    )
}

export default ProductDisplay