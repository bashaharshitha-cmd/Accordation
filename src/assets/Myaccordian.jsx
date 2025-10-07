
import React, { useState } from 'react'
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function Myaccordian({items}) {
  const[openIndex,setOpenIndex]=useState(null);

  const handleToggle=(index)=>{
    setOpenIndex(openIndex == index ? null: index)
  }

  return (
    <div className="accordian">
       { items.map((item,index)=>{
        return <div key={index} className="accordian-item"> 
        <button className= "accordian-tittle" onClick={()=>
          handleToggle(index)
          
        }> 
          {item.tittle}
          {openIndex==index ? <FaChevronUp className="right"/> :<FaChevronDown className="right"/>}
        </button>
        {openIndex===index && <div className="accordian-content">
          {item.content}
      
          </div>}
          
      

        </div>
        

       }

        )}

        
    </div>
  )
}

export default Myaccordian