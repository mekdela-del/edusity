import React from 'react'
import './campus.css'
import gallery_1 from '../../assets/programs-2.png'
import gallery_2 from '../../assets/programs-1.png'
import gallery_3 from '../../assets/programs-3.png'
import gallery_4 from '../../assets/p.png'
const Campus = () => {
  return (
    <div className='campus'>
      <div className="gallery">
        <img src={gallery_1} alt="" />
         <img src={gallery_2} alt="" />
          <img src={gallery_3} alt="" />
           <img src={gallery_4} alt="" />
      </div>
      <button className='btn dark-btn'>See more here</button>
    </div>
  )
}

export default Campus
