 import React from 'react'
 import { useState } from 'react'
 import axios from 'axios'
 import{Link, useNavigation} from 'react-router-dom'

 
 function Addproduct() {
  // declaring state variables
  const[product_name,setproductName] = useState("")
  const[product_description,setproductDescription] = useState("")
  const[product_cost,setproductCost ] = useState("")
  const[product_photo,setproductPhoto] = useState("")

  // status message
  const[loading,setLoading] = useState("")
  const[error,setError] = useState("")
  const[success,setSuccess] = useState("")
  

  // function to add product to database
  const handlesubmit = async(e)=>{
    e.preventDefault()
    setLoading("please wait...")
    try{
      // retrieveproduct details
      const formData = new FormData();
      formData.append("product_name",product_name)
      formData.append("product_description",product_description)
      formData.append("product_cost",product_cost)
      formData.append("product_photo",product_photo)

    // adding the base url to post data
    const response= await axios.post("https://ryacksonfungo.alwaysdata.net/api/add_product",formData)
    setSuccess(response.data.success)
    setLoading("")
    }catch (error){
      setError(error.message)

    }

  }

   return (
     <div className='row justify-content-center'>
      <div className='col-md-6 card shardow m-2 p-4 bg-light'>
        <h1>ADD YOUR CHOICE</h1>
        {loading}
        {error}
        {success}
        
        <nav>
          <Link to="/" className="btn btn-primary w-75">Get All product</Link><br /><br />
        </nav>
        <form action="" onSubmit={handlesubmit}
        required>

        <input type="text" 
        placeholder='Enter product name'
        className='form-control' 
        onChange={(e)=>setproductName(e.target.value)}
        required/>
        <br /> 

        <textarea name="product desctiption" 
        className='form-control'
        placeholder='Enter Description'
        onChange={(e)=>setproductDescription(e.target.value)}>
        </textarea><br />

        <input type="number"
        placeholder='Enter Amount' 
        className='form-control'
        onChange={(e)=>setproductCost(e.target.value)}
        required/>
        <br/>
        <input type="file" 
        className='form-control'
        onChange={(e=>setproductPhoto(e.target.files[0]))}
        required/>
        <br/>

         <input type="submit" 
         value={loading? "login...":"Add product"} 
          disabled={loading}
         className='btn btn-primary w-75'
         required/>
        </form>
      </div>
     </div>
   )
 }
 
 export default Addproduct
 
