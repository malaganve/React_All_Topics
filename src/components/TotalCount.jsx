import React from 'react'

export const TotalCount = () => {

const s = "abhinandan";

 
  const charArray = [...s]; 
  const totalChars = charArray.length;

  console.log("Characters:", charArray);
  console.log("Total character count:", totalChars);

  return (
    <div>
      <p>String:{s}</p>
      <p>Total characters: {totalChars}</p>
    </div>
  );
};

 
