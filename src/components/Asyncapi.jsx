import React, { useEffect, useState } from 'react'
import axios from 'axios'

 const Asyncapi = () => {


const[product , setproduct]=useState([])
const[error, seterror]=useState(null)


const   asyncfun = async()=>{
    try {
        
        const  response= await axios.get('https://fakestoreapi.com/products')
        setproduct(response.data)
        console.log(response.data)

    } 
    catch (err) 
    {
        seterror(err.message)
    }
}
useEffect(()=>{

  asyncfun();
} ,[])
 

 if (error) {
    return <div>Error: {error}</div>;
 }

  return (
    <>
      <div className='apiclass'>Asyncapi
      {product.map(item => (

        <div key={item.id}>
          <h2>Id: {item.id}</h2>
          <h3>Price: ${item.price}</h3>
          <p>Title: {item.title}</p>
          
 <img src={item.image} alt={item.title} />
          
         
        </div>
      ))}
      </div>
    </>
  );
}
export default Asyncapi
