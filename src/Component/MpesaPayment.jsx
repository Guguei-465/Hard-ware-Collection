
import React, { useEffect, useState } from 'react'
import image from '../logo.svg'
import { useLocation } from 'react-router-dom'
import axios from 'axios';

const MpesaPayment = () => {
  // declaring state variables
  const{product} = useLocation().state || {};
  const[phone,setPhone] = useState("")

  // status message
  const[loading,setLoading] = useState("")
  const[success,setSuccess] = useState("")
  const[error,setError] = useState("")

  //image url
const img_url="https://ryacksonfungo.alwaysdata.net/static/images/"

  //function to make payment
  const handleSubmit = async(e)=>{
    e.preventDefault()
    setLoading("Please wait as we process the transation...")
    try{
  //  retrieve user and product details
     const formData = new FormData();
     formData.append("phone",phone)
     formData.append("amount",product.product_cost)

    //  adding base url to make request
    const response =await axios.post("https://modcom2026.alwaysdata.net/api/mpesa_payment",formData)
    setSuccess(response.data.message)
    setLoading("")
    }catch(error){
       setError(error.message)
    }
  }


  

  useEffect(()=>{
     console.log(product)
  },[])

  
  return (
    <div className='row justify-content-center'>
      <h3>LIPA NA M-PESA</h3>
      {phone}
      
      {success}
      {error}
      {/* mpesa payment obdy */}
      <div className='col-md-6 card shardow mt-2 bg-info'>
         <img src ={img_url + product.product_photo} alt={product.product_photo} />
         <div>
          <h5>product Name:  {product.product_name}</h5>
          <p>product cost: {product.product_cost}</p>
          <form action="" onSubmit={handleSubmit}>
            <input 
            type="tel" 
            placeholder="Enter phone number"
            className='form-control'
            onChange={(e)=> setPhone(e.target.value)}
            />
            <button className='btn btn-dark m-2'>Make payment</button>
          </form>
         </div>
      </div>
    </div>
  )
}

export default MpesaPayment
