import React from 'react'

 const EventDbclick = () => {


const dbclick =()=>{
console.log("button was double cliked ")
alert("button was double  clicked ")
}

  return (

<>

    <h2>Event Double click </h2>
      <button onDoubleClick={dbclick}>OnDbClick</button>
</>

  )
}

export default EventDbclick;
