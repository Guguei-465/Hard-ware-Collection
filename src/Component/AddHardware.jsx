import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Addproduct() {
  const [product_name, setproductName] = useState("");
  const [product_description, setproductDescription] = useState("");
  const [product_cost, setproductCost] = useState("");
  const [product_photo, setproductPhoto] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handlesubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const formData = new FormData();
      formData.append("product_name", product_name);
      formData.append("product_description", product_description);
      formData.append("product_cost", product_cost);
      formData.append("product_photo", product_photo);

      const response = await axios.post(
        "https://ryacksonfungo.alwaysdata.net/api/add_product",
        formData
      );

      setSuccess(response.data.success);
      setLoading(false);

    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow m-2 p-4 bg-light'>
        <h1>ADD YOUR CHOICE</h1>

        {loading && <p className="text-info">Please wait...</p>}
        {error && <p className="text-danger">{error}</p>}
        {success && <p className="text-success">{success}</p>}

        <nav>
          <Link to="/" className="btn btn-primary w-75">Get All Hardware</Link>
        </nav>

        <form onSubmit={handlesubmit}>

          <input type="text"
            placeholder='Enter product name'
            className='form-control'
            onChange={(e) => setproductName(e.target.value)}
            required />
          <br />

          <textarea
            name="product_description"
            className='form-control'
            placeholder='Enter Description'
            onChange={(e) => setproductDescription(e.target.value)}>
          </textarea>
          <br />

          <input type="number"
            placeholder='Enter Amount'
            className='form-control'
            onChange={(e) => setproductCost(e.target.value)}
            required />
          <br />

          <input type="file"
            className='form-control'
            onChange={(e) => setproductPhoto(e.target.files[0])}
            required />
          <br />

          <input
            type="submit"
            value={loading ? "Adding..." : "Add Hardware"}
            disabled={loading}
            className='btn btn-primary w-75'
          />
        </form>
      </div>
    </div>
  );
}

export default Addproduct;