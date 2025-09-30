import React from 'react'
import './Breadcrum.css';
import arrow_icon from "../Assets/arrow_icon.png";

const Breadcrom = (props) => {
    const { product } = props;
    return (
        <div className='breadcrum'>
            Shop <img src={arrow_icon} alt="" /> products <img src={arrow_icon} alt="" /> {product.category} <img src={arrow_icon} alt="" /> {product.name} <img src={arrow_icon} alt="" />
        </div>
    )
}

export default Breadcrom;