import React from 'react'
import CategoryList from "../components/CategoryList"
import BannerProduct from "../components/BannerProduct"
import HorizontalCardProduct from "../components/HorizontalCardProduct"
import VerticalCardProduct from "../components/VerticalCardProduct"

const Home = () => {

  return (
    
    <div>
      <CategoryList />
      <BannerProduct />
      <HorizontalCardProduct category={"airpodes"} heading={"Tops Airpodes"} />
      
      <HorizontalCardProduct category={"earphones"} heading={"Populars Earphones"} />
        <HorizontalCardProduct category={"mouse"} heading={"Computer Mouse"} />
      <HorizontalCardProduct category={"watches"} heading={"Popular Watches"} />
      <HorizontalCardProduct category={"processor"} heading={"Modern processor"} />
      <HorizontalCardProduct category={"refrigerator"} heading={"Top refrigerator models"} />
    <VerticalCardProduct category={"mobiles"} heading={"Mobiles"}/>
      <VerticalCardProduct category={"camera"} heading={"Cameras & Photography"} />
      <VerticalCardProduct category={"televisions"} heading={"Television Media"} />
      <VerticalCardProduct category={"speakers"} heading={"Sound System"} />
      <VerticalCardProduct category={"printers"} heading={"Office printer"} />
    </div>
  )
}

export default Home
