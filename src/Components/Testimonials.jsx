import React from 'react'
import { FaStar } from "react-icons/fa";
import profileImg from '../assets/john-doe-image.png'

const Testimonials = () => {
  return (
    <div className='work-section-container' id='testimonial'>
      <div className='work-section-top'>
        <p className='primary-subheading' >Testimonials</p>
        <h1 className='primary-heading' style={{textAlign:"center"}}>What they are saying</h1>
        <p className='primary-text'>See why our customers love our fresh food and fast delivery.</p>
      </div>
      <div className='testimonials-section-bottom'>
        <img src={profileImg} alt="" />
        <p>Fresh, tasty, and delivered right on time. I loved the delicious food, great quality, and excellent service. I will definitely order again!</p>
        <div className='testimonials-star'>
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
        </div>
        <h2>David Lee</h2>
      </div>
    </div>
  )
}

export default Testimonials
