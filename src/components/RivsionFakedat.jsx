import axios from 'axios'
import React, { useEffect, useState } from 'react'

 const RivsionFakedat = () =>

{

 const  [data, setdata] = useState([])

 const  [err, seterror]=useState(null)
useEffect(()=>{
    axios.get('https://fakestoreapi.com/products')
    .then(response=>{
       setdata(response.data) 
    })
    .catch(err=>{
        seterror(err.message)

    })
   

},[])

 if(err){
        return <div>Error: {err}</div>
    }

  return (
    <>
     <div>RivsionFakedat</div>
     <h1>Object Format</h1>
            <li>
           <ol>
            <div className='revisionContainer'>
            {data.map(alldata =>(
                <div  key={alldata.id}  className='revisionItem'>
                   <h2>Id:{alldata.id}</h2> 
                    <h3>Price$:{alldata.price}</h3>
                    <p><h3>Title:</h3>{alldata.title}</p>
                    <img  className ="imagclass" src={alldata.image} alt={alldata.title} />:
                </div> 
                
            ))}
            </div>
            </ol>
            </li>
            

         
    
        </>
   
  )
}
export default RivsionFakedat

