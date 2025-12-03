import React, { useEffect, useState } from 'react';



const PracticeButtons = () => {
  const [counter, setCounter] = useState(0); 
    let [message, setmessage] = useState("Press buttons");

  const increment = () => {
    setCounter(counter + 1);
  };

  const decrement = () => {
    setCounter(counter - 1);
  };

  let doubleclick=()=>{
    console.log("mouse double click ")
    alert("double clicked")

  }
  const onMouseEnter=()=>{
    alert("moouse entered")
      console.log("Mouse Entered element");

  }
  const onMouseLeave=()=>{
    alert("mouse leave")
       console.log("Mouse left element");

  }
  const Mouseover=()=>{
    alert("mouse hoverd ")
    console.log("mouse hover")

  }
 
    const handleKeyDown = (event) => {
    setmessage(`Key is pressed: ${event.key}`);
    console.log(`Key is pressed: ${event.key}`);
  };

  const handleKeyUp = (event) => {
    setmessage(`Key is released: ${event.key}`);
    console.log(`Key is released: ${event.key}`);
  };

  useEffect(() => {
  console.log("counter changed:", counter);
}, [counter]);

return (
    <>
      <div className="allbuttons">PracticeButtons
      <div>Counter: {counter}</div>
      <button onClick={increment}>Increment</button>

      <button onClick={decrement}>Decrement</button>
      <br />
      <button onDoubleClick={doubleclick}>Doubleclick</button>
      <br />
     
        <button
        onMouseEnter={onMouseEnter}
         onMouseLeave={onMouseLeave}
        >
             Hover over me
            </button>

      <br />
     

      <button onMouseOver={Mouseover}>Mouseover</button>
      <br />

      <input type='text' placeholder='text something here ' onKeyDown={handleKeyDown} onKeyUp={handleKeyUp}/>
       
       <div>{message}</div>

      </div>
    </>
)
};
export default PracticeButtons;
