import React from 'react'
import { FaTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa6";
import logo from '../assets/Logo.svg'
const Footer = () => {
  return (
    <div className='footer-section-wrapper'>
      <div className='footer-section-one'>
        <div className='footer-logo'>
          <img src={logo} alt="" />
        </div>
        <div className='footer-icons'>
          <FaTwitter/>
          <FaLinkedin/>
          <FaYoutube/>
          <FaFacebook/>
        </div>
      </div>
      <div className='footer-section-two'>
        <div className='footer-section-col'>
          <span>Quality</span>
          <span>Help</span>
          <span>Share</span>
          <span>Carrers</span>
          <span>Testimonials</span>
          <span>Work</span>
        </div>
        <div className='footer-section-col'>
          <span>123-456-789</span>
          <span>hello@food.com</span>    
          <span>akshata@food.com</span>
          <span>contact@food.com</span>
        </div>
        <div className='footer-section-col'>
          <span>Terms & Conditions</span>
          <span>Pivacy Policy</span>
        </div>
      </div>
    </div>
  )
}

export default Footer
