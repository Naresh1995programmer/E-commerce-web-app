import React, { useContext, useEffect, useRef, useState } from 'react';

import Item from '../Components/Item/Item';
import './CSS/ShopCategory.css';
import arrow_down from "../Components/Assets/arrow_icon.png";
import { Shopcontext } from '../Context/Shopcontext';


const ShopCategory = (props) => {

  const { all_products } = useContext(Shopcontext);
  const [visibleProduct, setVisibleProduct] = useState(16);
  const lastItemRef = useRef(null);

  const filteredProducts = all_products.filter(item => item.category === props.category);
  const visibleProducts = filteredProducts.slice(0, visibleProduct);
  console.log(all_products);

  useEffect(() => {
    if(lastItemRef.current  && visibleProduct > 16){
    lastItemRef.current.scrollIntoView({behavior:"smooth"})
    }

    }, [visibleProduct])

  


  return (
    <div className='shop-category'>
      <img className="shop-category-banner" src={props.banner} alt="banner-image" />
      <div className="results">
        <p> <span>Showing results of 1- 12</span> out of 36 products </p>
        <div className="downarrow-icon">
          <img src={arrow_down} alt="" />
        </div>
      </div>

      <div className="shopcategory-products-sort">

        {visibleProducts.map((item, i) => {

          return <Item
            key={i}
            id={item.id}
            image={item.image}
            name={item.name}
            new_price={item.new_price}
            old_price={item.old_price} />

        })}

      </div>

      <div className="explore-more">
        {visibleProduct< filteredProducts.length && <button onClick={() => setVisibleProduct(prev => prev + 16)}>Explore More</button> }
        {/* <button>Explore More</button> */}
      </div>


    </div>
  )
}

export default ShopCategory;