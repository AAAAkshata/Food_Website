import React from 'react'
import meals from '../assets/pick-meals-image.png'
import choose from '../assets/choose-image.png'
import delivery from '../assets/delivery-image.png'
import Navbar from '../Components/Navbar'

const Work = () => {
  let worlInfo=[
    {
      image:meals,
      title:"Peak Meals",
      text:"Choose your favourite meals from our delicious menu."
    },
    {
      image:choose,
      title:"Choose How Often",
      text:"Select when and how often you want your meals delivered."
    },
    {
      image:delivery,
      title:"Fast Delivery",
      text:"Sit back and enjoy fresh, hot meals delivered to your doorstep."
    },
  ]
  return (
    <div className='work-section-container' id='work'>
      <div className='work-section-top'>
        <p className='primary-subheading' >Work</p>
        <h1 className='primary-heading' style={{textAlign:"center"}}>How It Works</h1>
        <p className='primary-text'>Choose your meals, select your delivery schedule, and enjoy fresh food delivered to your doorstep.</p>
      </div>
      <div className='work-section-bottom'>
        {worlInfo.map((data)=>{
          return <div className='work-section-info'>
            <div>
              <img src={data.image} alt="" />
            </div>
            <h1>{data.title}</h1>
            <p>{data.text}</p>
            </div>
        })}
      </div>
    </div>
  )
}

export default Work
