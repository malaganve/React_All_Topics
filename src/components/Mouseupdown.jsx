import {useState ,React} from 'react'

  export const Mouseupdown = () => {


   const [message, setmessage] = useState('Click and release the button');

  const handlemousedown = () => {
    setmessage('Mouse button is pressed down');
    console.log('Mouse Down');
  };

  const handlemouseup = () => {
    setmessage('Mouse button is released');
    console.log('Mouse Up');
  };

  return (
    <>
      <h2>Mouse Events</h2>
      <button onMouseDown={handlemousedown}>prees down </button>
     <button onMouseUp={handlemouseup}> Press up</button>
<br />
     <span>{message}</span> 
    

    </>

  )
}

