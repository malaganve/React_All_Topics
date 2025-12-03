import React from 'react'

 const EventHandling = () => {
 
    const onclick =()=>{
console.log("button was cliked ")
alert("button was clicked ")
    }

  return (
<>
 <div>Onclick Event </div>
    <button onClick={onclick}>Onclick</button>
    <br />

    </>
   
  )
}
export default  EventHandling;
