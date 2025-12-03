import React, { useState } from 'react'

export const Keydownandup = () => 
    
    {
 const [message, setMessage] = useState('type something');

  const handleKeyDown = (event) => {
    setMessage(`Key down: ${ event.key}`);
    console.log(`Key down: ${ event.key}`);
  };

  const handleKeyUp = (event) => {

    setMessage(`Key up: ${event.key}`);

    console.log(`Key up: ${event.key}`);
  };

  return (
    <div>
      <h2>Keyboard Events Example</h2>
      <input type="text" placeholder="text here " onKeyDown={handleKeyDown} onKeyUp={handleKeyUp}/>
      <p>{message}</p>
    </div>
  );
};