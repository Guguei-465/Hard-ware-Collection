import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';

function Gethardware() {
  // State
  const [hardwares, setProducts] = useState([]);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  // Image base URL
  const img_url = "https://ryacksonfungo.alwaysdata.net/static/images/";

  // Navigation
  const navigate = useNavigate();

  // Fetch data
  const gethardware = async () => {
    setLoading("Please wait we are retrieving the hardwares...");
    setError("");

    try {
      const response = await axios.get(
        "https://ryacksonfungo.alwaysdata.net/api/get_product_details"
      );
      setProducts(response.data);
      setLoading("");
    } catch (err) {
      setLoading("");
      setError("Failed to load products: " + err.message);
    }
  };

  // Run on mount
  useEffect(() => {
    gethardware();
  }, []);

  return (
    <div className="row justify-content-center">

      {/* Carousel */}
      {hardwares.length > 0 && (
        <Carousel className="mb-4">
          {hardwares.slice(0, 5).map((product) => (
            <Carousel.Item key={product.id}>
              <img
                className="d-block w-100"
                src={img_url + product.product_photo}
                alt={product.product_name}
                style={{ maxHeight: "500px", objectFit: "cover" }}
              />
              <Carousel.Caption>
                <h3>{product.product_name}</h3>
                <p className="text-warning">
                  ${product.product_cost}
                </p>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      )}

      {/* Title */}
      <h3 className="text-center">AVAILABLE HARDWARE</h3>

      {/* Loading & Error */}
      {loading && <p className="text-info text-center">{loading}</p>}
      {error && <p className="text-danger text-center">{error}</p>}

      {/* Hardware Cards */}
      {hardwares.map((hardware) => (
        <div key={hardware.id} className="col-md-3 mb-4">
          <div className="card shadow">
            
            {/* Image */}
            <img
              className="card-img-top"
              src={img_url + hardware.product_photo}
              alt={hardware.product_name}
              style={{ height: "200px", objectFit: "cover" }}
            />

            {/* Details */}
            <div className="card-body">
              <h5 className="mt-2">{hardware.product_name}</h5>
              <p className="text-primary">
                {hardware.product_description}
              </p>
              <b className="text-warning">
                ${hardware.product_cost}
              </b>

              <button
                className="btn btn-dark mt-3 w-100"
                onClick={() =>
                  navigate("/makepayment", { state: { hardware } })
                }
              >
                Purchase Now
              </button>
            </div>

          </div>
        </div>
      ))}

    </div>
  );
}

export default Gethardware;