import React, { useState } from 'react'

 const  Practiceclss =()=>{
    let [counter ,setcounter]= useState(0)

const buttons=()=>{

setcounter( counter = counter +1)
console.log(`button clicked ${counter} times`)
}

return(
    <>
      <div>Practiceclss</div>

    <button onClick={buttons}>click</button>
    <div> counter:{counter}</div>
    </>
  
)
 }
export default Practiceclss



