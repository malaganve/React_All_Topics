import React from 'react'

export const Mouseover = () => 
    {

        const mouseover=()=>
        {
console.log("mouse hovered");
    alert("just hovered");
        

        }
  return (
    <>
        <div>Mouseover Event </div>
        <div className='mouseover'>
    <button onMouseOver={mouseover}>Mousehover</button>
    </div>
    </>

  )
}
