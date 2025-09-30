import React from 'react'
import Item from '../Item/Item.jsx';
import Data from "../Assets/Data/data.js";
import './Popular.css';
const Popular = () => {
    return (
        <div className='popular'>
            <h1>POPULAR IN WOMEN</h1>
            <hr />
            <div className='popular-item'>
                {Data.map((item, i) => {
                    return <Item key={i} image={item.image} name={item.name} new_price={item.new_price} old_price={item.old_price} />
                })}

            </div>


        </div>
    )
}

export default Popular