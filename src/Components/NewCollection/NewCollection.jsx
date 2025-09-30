import React, { useContext } from 'react'
import './NewCollection.css';
// import new_collection from "../Assets/NewcollectionData/newData.js";
import Item from '../Item/Item';
import { Shopcontext } from '../../Context/Shopcontext.jsx';
import { Link } from 'react-router-dom';


const NewCollection = () => {
  const { newdata_products } = useContext(Shopcontext);

  return (
    <div className='newCollections'>
      <h1>New Collections</h1>
      <hr />
      <div className="all-collections">
        {newdata_products.map((item, i) => {
            return <Link to={`/product/${item.id}`} state={{ source: 'new' }} key={i} style={{ textDecoration: 'none', color: 'inherit' }}>
              <Item key={i} id={item.id} image={item.image} name={item.name} new_price={item.new_price} old_price={item.old_price} />
          </Link>
        }
        )}



      </div>

    </div>
  )
}

export default NewCollection;