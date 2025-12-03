
import { useState } from 'react'

 const ButtonPropconcepts = (props) => {


    const [name , setname] = useState("suresh")
    const [salary , setsalary] =useState("20000")
    const [age , setgae] =useState("26")

    const setdetails =()=>{
setname(props.name)
setsalary(props.salary)
setgae(props.age)


}
  return (
    <>
     <div> UseState and props</div>
    <button className='buttonclas' onClick={setdetails}>Click Here</button>
   

    <div className='details'>
       <h1>My Name is: {name}</h1>
     <h2>My Salary is:{salary}</h2>
     <h3>My Age is :{age}</h3>
    </div>



   </>
    
  
  )
}
export default  ButtonPropconcepts
