import React from "react";

const SpreadOp = () => {
  const array1 = [1, 2, 3];
  const array2 = [4, 5, 6];
  const array3 = [7, 8, 9];

  const s1 = ["xyz", "xyx", "abc"];
  const s2 = ["xyz", "xyx", "abc"];
  const s3 = ["xyz", "xyx", "abc"];

  
  const arraymerge = () => {
    return [...array1, ...array2, ...array3];
  };

 
  const mergedNumbers = arraymerge();
  console.log("Merged array", mergedNumbers);

  const stringmerge = [...s1, ...s2, ...s3];
  console.log("String merge", stringmerge);

  return (
    <>
      <div>SpreadOp</div>
      <div>arrayformat: {mergedNumbers.join(", ")}</div>
      <div>Stringformat: {stringmerge.join(", ")}</div>
    </>
  );
};

export default SpreadOp;
