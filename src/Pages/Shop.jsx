import React from 'react'
import Hero from '../Components/Hero/Hero'
import Popular from '../Components/Popular/Popular'
import Offer from '../Components/Offers/Offer'
import NewCollection from '../Components/NewCollection/NewCollection'
import Newsletter from '../Components/NewsLetter/Newsletter'
// import Footer from '../Components/Footer/Footer'
// import new_collection from "../Assets/NewcollectionData/newData.js";
// import { Shopcontext } from '../Context/Shopcontext.jsx'
// import { useParams } from 'react-router-dom'

const Shop = () => {
  
  return (
    <div>
        <Hero/>
        <Popular/>
        <Offer/>
        <NewCollection />
        <Newsletter/>
        
    </div>
  )
}

export default Shop