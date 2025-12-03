import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Ffakedata = () => {
  const [dataa, setData] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(response => {
        setData(response.data)
      })
      .catch(err => {
        setError(err.message)
      })
  }, [])

  if (error) {
    return <div>Error: {error}</div>
  }

  return (
    <>
      <h2>Fake API Data</h2>
      <h2>Table Format </h2>
      <table border="1" cellPadding="5" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Price</th>
            <th>Title</th>
          </tr>
        </thead>
        <tbody>
          {dataa.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>${item.price}</td>
              <td>{item.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default Ffakedata
