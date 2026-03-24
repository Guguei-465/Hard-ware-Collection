import React, { useEffect, useState } from 'react'
import image from '../logo.svg'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Gethardware() {

//  declaring state variables
const[hardwares, setProcucts]=useState([]);
const[loading,setLoading]=useState("");
const[error,setError]=useState("")

// image url
const img_url="https://ryacksonfungo.alwaysdata.net/static/images/"
// navigation
const navigate = useNavigate()


// function to get hardwares from database
const gethardware =async ()=>{
  setLoading("Please wait we are retrieving the hardwares...")
  try{
     const response = await axios.get("https://ryacksonfungo.alwaysdata.net/api/get_product_details")
     setProcucts(response.data)
     setLoading("")
  }catch(error){
    setError(error.message)
  } 
}
useEffect(()=>{
  gethardware()
},[])
  return (
      <div className='row justify-content-center'>
      <h3>AVAILABLE HARD-WARE</h3>
      {loading}
      {error}
 

      {/* hardwares card design */}

      {hardwares.map( (hardware)=>(
      <div className='col-md-3 justify-center mb-6'>
        <div className='card shardow card-margin'>
          {/* hardware image */}
          
          {/* hardwares details */}
          <img className="hardware_img"
           src={img_url + hardware.product_photo} 
           alt={hardware.product_photo} />

          <div className='card-body'>

          <h5 className='mt-2'> {hardware.product_name}</h5>
          <p className='text-primary'>{hardware.product_description}</p>
          <b className='text-warning'>${hardware.product_cost}</b>

          <button className='btn btn-dark mt-2 w-100' 
          onClick={()=>navigate("/makepayment",{state:{hardware}})}>Purchase Now
          </button>
          </div>
        </div>
      </div>
      ))}
    </div>
  )
}

export default Gethardware