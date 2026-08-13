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
      text:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non at adipisci deleniti perspiciatis, illum nulla veritatis"
    },
    {
      image:choose,
      title:"Choose How Often",
      text:"Lorem ipsum dolor sit amet, consectetur adipisicing"
    },
    {
      image:delivery,
      title:"Fast Delivery",
      text:"Lorem ipsum dolor sit amet, consectetur adipisicing"
    },
  ]
  return (
    <div className='work-section-container' id='work'>
      <div className='work-section-top'>
        <p className='primary-subheading' >Work</p>
        <h1 className='primary-heading' style={{textAlign:"center"}}>How It Works</h1>
        <p className='primary-text'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ea officia natus, earum quidem quia ipsa aliquam veritatis obcaecati, inventore facilis minus debitis aperiam qui nobis perferendis laboriosam et minima temporibus.</p>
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
