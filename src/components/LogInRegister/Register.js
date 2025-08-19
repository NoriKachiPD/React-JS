import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './LoginRegister.scss';

const Register = () => {
  const [formData, setFormData] = useState({
    Username: "",
    Password: "",
    Note: "",
    Role: "User",
    Avatar: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://676a0a7c863eaa5ac0dd326f.mockapi.io/User", formData);
      window.alert("Đăng ký thành công!");
      
      navigate("/login");
    } catch (error) {
      console.error(error);
      window.alert("Đăng ký thất bại, vui lòng thử lại.");
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <h2 className="form-title">Register</h2>
        <div className="input-group">
          <input
            type="text"
            name="Username"
            placeholder="Username"
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-group">
          <input
            type="password"
            name="Password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-group">
          <input
            type="text"
            name="Note"
            placeholder="Note"
            onChange={handleChange}
          />
        </div>
        <div className="input-group">
          <input
            type="text"
            name="Avatar"
            placeholder="Avatar URL"
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="submit-btn">Register</button>
        <p className="switch-link">Đã có tài khoản? <a href="/login">Đăng nhập</a></p>
      </form>
    </div>
  );
};

export default Register;