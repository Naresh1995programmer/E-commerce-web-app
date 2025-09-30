import React from 'react'
import './RelatedProduct.css';
import data_products from '../Assets/Data/data.js';
import Item from '../Item/Item';



const RelatedProduct = (props) => {
    return (
        <div className='relatedProduct'>
            <h1>Related Product</h1>
            <hr />
            <div className="relatedProduct-item">
                {data_products.map((item, i) => {
                   return <Item key={i} id={item.id} image={item.image} name={item.name} new_price={item.new_price} old_price={item.old_price}/>
                })}
            </div>

        </div>
    )
}

export default RelatedProduct