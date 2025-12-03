import React from 'react'

 const Temeplatelit = () => {

const info = {
    name:"Abhi",
    age:"26",
    place:"benagaluru",
    Eductaion:"BE"
    
}
const decription= `My name is ${info.name}, I'm ${info.age} years old, from ${info.place}, and I studied ${info.Eductaion}.`
  console.log(decription);


  return (
    <>
    <div>Temeplatelit</div>
    <div>{decription}</div>
   
    </>
    
  )
}
export default  Temeplatelit
