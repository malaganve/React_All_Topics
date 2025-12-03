import { useState } from "react";
import React from 'react'

 const Destructering = () => {
    


  // Destructure state //
  const [user, setUser] = useState({ name: "Abhi", age: 26, city: "Bengaluru" });

  // Destructure properties //
  const { name, age, city } = user;

  const changeCity = () => {
    // Used spread to update state //
    setUser({
        ...user,
        city:"pune"
     });
  };

  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>City: {city}</p>
      <button onClick={changeCity}>Change City</button>
    </div>
  );
};
export default Destructering;




