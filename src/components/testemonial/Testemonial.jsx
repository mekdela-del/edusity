import React, { useRef } from 'react'
import './testemonial.css'
import gallery_1 from '../../assets/programs-2.png'
import gallery_2 from '../../assets/programs-1.png'
import gallery_3 from '../../assets/programs-3.png'
import gallery_4 from '../../assets/p.png'

const Testemonial = () => {
  
const slider=useRef();
let tx =0;

const slideForward = () =>{
    if(tx <0){
        tx+=25;
       }
       slider.current.style.transform=`translateX(${tx}%)`
}
    const slideBackward = ()=>{
       
    }
  return (
    <div className='testemonial'>
      <div className="slider">
        <ul ref={slider}>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={gallery_1}alt="" />
                        <div>
                            <h3>
                                william jakson
                            </h3>
                            <span>Edusity,usa</span>
                        </div>
                    </div>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis architecto placeat tenetur itaque dolorem distinctio eius rem explicabo corrupti accusantium dicta aut, consequatur autem veniam debitis natus iste magnam quia quibusdam odit! Labore consectetur repellat itaque nemo culpa nisi at veritatis nesciunt cupiditate voluptatibus, harum expedita qui, praesentium, doloremque fugit.</p>
                </div>
            </li>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={gallery_2} alt="" />
                        <div>
                            <h3>
                                william jakson
                            </h3>
                            <span>Edusity,usa</span>
                        </div>
                    </div>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis architecto placeat tenetur itaque dolorem distinctio eius rem explicabo corrupti accusantium dicta aut, consequatur autem veniam debitis natus iste magnam quia quibusdam odit! Labore consectetur repellat itaque nemo culpa nisi at veritatis nesciunt cupiditate voluptatibus, harum expedita qui, praesentium, doloremque fugit.</p>
                </div>
            </li>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={gallery_3} alt="" />
                        <div>
                            <h3>
                                william jakson
                            </h3>
                            <span>Edusity,usa</span>
                        </div>
                    </div>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis architecto placeat tenetur itaque dolorem distinctio eius rem explicabo corrupti accusantium dicta aut, consequatur autem veniam debitis natus iste magnam quia quibusdam odit! Labore consectetur repellat itaque nemo culpa nisi at veritatis nesciunt cupiditate voluptatibus, harum expedita qui, praesentium, doloremque fugit.</p>
                </div>
            </li>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={gallery_4} alt=""/>
                        <div>
                            <h3>
                                william jakson
                            </h3>
                            <span>Edusity,usa</span>
                        </div>
                    </div>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis architecto placeat tenetur itaque dolorem distinctio eius rem explicabo corrupti accusantium dicta aut, consequatur autem veniam debitis natus iste magnam quia quibusdam odit! Labore consectetur repellat itaque nemo culpa nisi at veritatis nesciunt cupiditate voluptatibus, harum expedita qui, praesentium, doloremque fugit.</p>
                </div>
            </li>
        </ul>
      </div>
    </div>
  )
}

export default Testemonial
