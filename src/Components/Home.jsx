    import React from 'react'
import Navbar from '../Components/Navbar'
import banner_background from '../assets/home-banner-background.png'
import banner_image from '../assets/home-banner-image.png'
import { FaArrowRight } from "react-icons/fa";

const Home = () => {
  return (      
    <div className='home-container' id='home'>
      <Navbar/>
      <div className='home-banner-container'>
        <div className='home-banner-image-container'>
            <img src={banner_background} alt="" />
        </div>
        <div className='home-text-section'>
            <h1 className='primary-heading'>Favourite Food Delivered Hot and Fresh</h1>
            
            <p className='primary-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt est beatae quod, animi quia tenetur saepe ipsam, sit sapiente illum aut fuga nulla facere assumenda tempore aliquam? Illum, asperiores ex?</p>
            <button className='secondary-button'>Order Now <FaArrowRight /></button>
        </div>
        <div className='home-image-section'>
            <img src={banner_image} alt="" />
        </div>
      </div>
    </div>
  )
}

export default Home
