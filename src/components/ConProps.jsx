
import React from 'react';

const ConProps = (props) => {

  console.log(props.name);

  return (
    <h2> my Name is {props.name}</h2>
  );
};

export default ConProps;
