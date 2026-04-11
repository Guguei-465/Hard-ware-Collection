 import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // status messages
  const [loading, setLoading] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // function to signin
  const handleSignin = async (e) => {
    e.preventDefault();
    setLoading("Loading...");
    setError("");
    setSuccess("");

    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);

      const response = await axios.post(
        "https://ryacksonfungo.alwaysdata.net/api/signin",
        formData
      );

      if (response.data.user) {
        setSuccess(response.data.message);

        // save user
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        setLoading("");

        // redirect
        navigate("/");
      } else {
        setLoading("");
        setError(response.data.message || "Login failed");
      }

    } catch (err) {
      setLoading("");
      setError("Something went wrong: " + err.message);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 card shadow m-2 p-4 bg-light">

        <h1 className="text-center">SIGN IN</h1>

        {/* Messages */}
        {loading && <p className="text-info">{loading}</p>}
        {error && <p className="text-danger">{error}</p>}
        {success && <p className="text-success">{success}</p>}

        <form onSubmit={handleSignin}>

          <input
            type="email"
            placeholder="Enter Email"
            className="form-control"
            required
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />

          <input
            type="password"
            placeholder="Enter Password"
            className="form-control"
            required
            onChange={(e) => setPassword(e.target.value)}  
          />
          <br />

          <input
            type="submit"
            value={loading ? "Signing in..." : "Sign In"}
            className="btn btn-primary w-100"
          />
          <br /><br />

          <p>
            You have no account?{" "}
            <Link to="/Signup" className="text-primary">
              Sign up
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Signin;