import React, { createContext, useEffect, useState } from 'react'
// import all_products from "../Components/Assets/All-products/all-product";
import newdata_products from "../Components/Assets/NewcollectionData/newData";
import data_products from '../Components/Assets/Data/data';
// import { useNavigate } from 'react-router-dom'
import axios from "axios";


export const Shopcontext = createContext(null);







const ShopcontextProvider = (props) => {

    const [all_products, setAll_products] = useState([]);
    // console.log(all_products);

    const cartDefaultValue = () => {
        const cart = {};
        for (let i = 0; i < all_products.length + 1; i++) {
            cart[i] = 0;
        }
        return cart;
    }

    const [cartItem, setCartItem] = useState(cartDefaultValue());


    

    const fetchAllProductsFromdatabase = async () => {
        // console.log("API Base URL:", process.env.REACT_APP_API_BASE_URL);
        try {
            const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/allproducts`);
            // console.log("Response status:", response.status);
            const data = await response.json();
            // console.log("Data:", data);

            setAll_products(data);


        } catch (error) {
            console.log("Error: ", error)


        }
    }
    // console.log(all_products);

    useEffect(() => {
        fetchAllProductsFromdatabase();
    }, [])




    // console.log(cartItem);

    const fetchCartDataFromBackend = async () => {

        const username = localStorage.getItem("username");
        if (!username) return;
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/getCart`, { username })

            if (res.data.success) {
                let cartData = res.data.cartData || {};

                let normalizedData = {};
                for (let key in cartData) {
                    normalizedData[parseInt(key)] = cartData[key];
                }
                setCartItem(normalizedData)

            }

        } catch (error) {
            console.log("Error fetching log from backend", error);

        }

    }

    useEffect(() => {
    fetchCartDataFromBackend();
}, []);




    const addToCart = (itemId) => {
        const username = localStorage.getItem("username");
        if (!username) return;

        // Update state immediately
        setCartItem((prev) => {
            const updatedCart = { ...prev, [itemId]: (prev[itemId] || 0) + 1 };

            // Send update to backend
            axios.post(`${process.env.REACT_APP_API_BASE_URL}/addtocart`, { username, productId: itemId })
                .catch((err) => console.error("Failed to sync cart:", err));

            return updatedCart;
        });

    }
    const removeFromCart = (itemId) => {
        const username = localStorage.getItem("username");
        if (!username) return;

        setCartItem((prev) => {
            const updatedCart = { ...prev, [itemId]: Math.max((prev[itemId] || 0) - 1, 0) };

            // Sync to backend (you should create a `removefromcart` route)
            axios.post(`${process.env.REACT_APP_API_BASE_URL}/removefromcart`, { username, productId: itemId })
                .catch((err) => console.error("Failed to sync cart:", err));

            return updatedCart;
        });
    }
    const getTotalCartAmount = () => {
        let totalAmount = 0;
        let count = 0;
        for (const item in cartItem) {
            if (cartItem[item] > 0) {
                let cartProduct = all_products.find((product) => product.id === Number(item));
                totalAmount += cartProduct.new_price * cartItem[item];
                count += 1;
            }
        }
        return [totalAmount, count];

    }



    const [discountedCartAmount, setDiscountedCartAmount] = useState(null);

    // console.log("cart item", cartItem);

    const productContext = {
        all_products,
        newdata_products,
        data_products,
        cartItem,
        discountedCartAmount,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        fetchCartDataFromBackend,
        setDiscountedCartAmount
    };


    return (
        <Shopcontext.Provider value={productContext}>
            {props.children}
        </Shopcontext.Provider>
    )
}

export default ShopcontextProvider;