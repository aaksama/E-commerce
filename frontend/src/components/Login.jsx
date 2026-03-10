import React, { useState } from "react";
// import loginUser  from "../apis/authApi";

const Login = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setLoginData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await loginUser(loginData);
    setMessage(result?.isPresent?.name || "Login successful");
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>

        <input type="email" name="email" placeholder="Email Address" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} />

        <button type="submit">Login</button>

        {message && <p className="success-msg">{message}</p>}
      </form>
    </div>
  );
};

export default Login;