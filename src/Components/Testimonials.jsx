import React from 'react'
import { FaStar } from "react-icons/fa";
import profileImg from '../assets/john-doe-image.png'

const Testimonials = () => {
  return (
    <div className='work-section-container' id='testimonial'>
      <div className='work-section-top'>
        <p className='primary-subheading' >Testimonials</p>
        <h1 className='primary-heading' style={{textAlign:"center"}}>What they are saying</h1>
        <p className='primary-text'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ea officia natus, earum quidem quia ipsa aliquam veritatis obcaecati, inventore facilis minus debitis aperiam qui nobis perferendis laboriosam et minima temporibus.</p>
      </div>
      <div className='testimonials-section-bottom'>
        <img src={profileImg} alt="" />
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Asperiores libero adipisci quod unde sequi ipsam commodi impedit eos.</p>
        <div className='testimonials-star'>
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
        </div>
        <h2>John Doe</h2>
      </div>
    </div>
  )
}

export default Testimonials
