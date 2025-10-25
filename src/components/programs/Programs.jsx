import React from 'react'
import'./programs.css'
 import program_1 from'../../assets/programs-1.png'
 import program_2 from'../../assets/programs-2.png'
 import program_3 from'../../assets/programs-3.png'
 import program_icon from '../../assets/menu-line.png'
  import program_iconi from '../../assets/p.png'



function Programs() {
  return (
    <div className='programs'>
        <div className='program'>
        <img src={program_1} alt=""/>
        <div className="caption">
          <img src={program_iconi} alt=''/>
             <p>Graduation Degree</p>
        </div>
      </div>
       <div className='program'>
        <img src={program_2} alt=""/>
        <div className="caption">
           <img src={program_icon} alt=''/>
             <p>Master Degree</p>
         </div>
        </div>  
        <div className='program'> 
           <img src={program_3}alt=""/>
        <div className="caption">
          <img src={program_icon} alt=''/>
            <p>Post graduations</p>
        </div>
        </div> 
    
    </div>
  )
}

export default Programs;