import React, { useState } from 'react';

const SumOfnumber = () => {
  const [data] = useState([1, 2, 3, 4, 5, 6, 7]);

  const getallsum = () => {
    return data.reduce((a, b) => a + b, 0);
  };

  return (
    <div>
          <div>SumOfnumber</div>
      <h2>sum of All Number is : {getallsum()}</h2>
    
    </div>
  );
};

export default SumOfnumber;
