import React from "react";

 const Sum = () => {
  const a = [1, 2, 3, 4, 5, 6, 7];
  let sum = 0;

  for(let i = 0; i < a.length; i++) {
    sum += a[i];
  }

  console.log("Sum of array:", sum);

  return (
    <>
      <div>Sum</div>
      <div>{sum}</div>
    </>
  );
};
export default Sum
