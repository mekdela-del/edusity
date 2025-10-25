import React from 'react'
import './about.css'

import play_icon from"../../assets/programs-1.png"
const About = () => {
  return (
    <div className='about'>
      <div className="about-left">
     
           <img src={play_icon} alt="" className="about-img" />
     
       
      </div>
     <div className="about-right">
         <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing tomorrow's leaders Today</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus expedita dolore facere veniam, cupiditate placeat ipsum eos quidem voluptatibus ullam nihil libero quaerat deleniti, repudiandae, minima ducimus nisi sed hic. </p>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et iure nam quaerat assumenda nulla aspernatur laborum soluta dolorem maxime rem!</p>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Culpa excepturi sint sed hic eligendi reiciendis ipsum minus quasi quod placeat? Asperiores doloribus placeat dicta deleniti iusto totam velit unde nulla?</p>
     </div>
    </div>
  )
}

export default About
