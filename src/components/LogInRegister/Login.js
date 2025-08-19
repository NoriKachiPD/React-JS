import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './LoginRegister.scss';

const LogIn = () => {
  const [formData, setFormData] = useState({ Username: "", Password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.get("https://676a0a7c863eaa5ac0dd326f.mockapi.io/User");
      const user = data.find(
        (u) => u.Username === formData.Username && u.Password === formData.Password
      );

      if (user) {
        // Lưu Username vào localStorage để sử dụng trong Navbar
        localStorage.setItem("username", user.Username); 
        window.alert("Đăng nhập thành công!");
        if (user.Role === "Admin") {
          const choice = window.confirm("Bạn muốn vào trang quản lý người dùng?");
          if (choice) navigate("/Admin");
          else navigate("/home");
        } else {
          navigate("/home");
        }
      } else {
        window.alert("Sai Username hoặc Password!");
      }
    } catch (error) {
      console.error(error);
      window.alert("Đăng nhập thất bại, vui lòng thử lại.");
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <h2 className="form-title">Login</h2>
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
        <button type="submit" className="submit-btn">Login</button>
        <p className="switch-link">Chưa có tài khoản? <a href="/register">Đăng ký</a></p>
      </form>
    </div>
  );
};

export default LogIn;