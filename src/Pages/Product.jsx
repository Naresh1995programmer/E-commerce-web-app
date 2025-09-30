import React, { useContext } from 'react';
import { Shopcontext } from '../Context/Shopcontext';
import { useParams, useLocation } from 'react-router-dom';
import Breadcrom from '../Components/Breadcrum/Breadcrom';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox';
import RelatedProduct from '../Components/RelatedProduct/RelatedProduct';


const Product = () => {
  const { all_products, newdata_products, data_products } = useContext(Shopcontext);
  const { productId } = useParams();
  const { state } = useLocation();
  const source = state?.source;
  const productList = 'new' ? all_products  : (source === 'related'  ? data_products  : newdata_products);

const product = productList.find((e) => e.id === Number(productId));
  // console.log(all_products)) 
  console.log(productId)
  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className='product-page'>
      <Breadcrom product={product} />
      <ProductDisplay product={product} />
      <DescriptionBox />
      <RelatedProduct />


    </div>
  )
}

export default Product