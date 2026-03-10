import React, { useState } from "react";
import registerUser from "../apis/authApi";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(formData.password === formData.confirmPassword){
        console.log("paswword matched")
        const result = await registerUser(formData);
        console.log(result);
    }else
        console.log("password invalid")
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input type="text" name="name" placeholder="Full Name" onChange={handleChange} value={formData.name} />
        <input type="number" name="phone" placeholder="Phone Number" onChange={handleChange} value={formData.phone}/>
        <input type="password" name="password" placeholder="Password" onChange={handleChange} value={formData.password}/>
        <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} value={formData.confirmPassword}/>
        <button type="submit">Register</button>

        {message && <p className="success-msg">{message}</p>}
      </form>
    </div>
  );
};

export default Register;