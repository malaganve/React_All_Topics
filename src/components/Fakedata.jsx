import React, { useEffect, useState } from 'react';
import axios from 'axios';

 const Fakedata = () => {
  const [posts, setPosts] = useState([]);
  const [err, setErr] = useState(null);    

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(response => {
        setPosts(response.data);
      })
      .catch(error => {
        setErr(error.message);
      });
  }, []);

  if (err) {
    return <div>Error fetching data: {err}</div>;
  }

  return (
    <> 
      <div>Fakedata</div>
      <h1>Posts</h1>
      <h2>Ordered List </h2>
      <div >
        {posts.map(postData => (
          <div key={postData.id}  className='post‐item'>
            
             <ol>
 
            <li><p>ID:{postData.id}</p></li>
            <li><h2>Title:{postData.title}</h2></li>
            <li><p>Price:${postData.price}</p></li>
            </ol> 
            
           
          </div>
        ))}
      </div>
    </>
  );
};
export default  Fakedata
