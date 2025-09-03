import { useState, useEffect } from "react";
import styles from "./register.module.css";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function validate() {
    const newErr = {};
    if (!formData.name.trim()) newErr.name = "Ism kiritish majburiy!";
    if (!formData.address.trim()) newErr.address = "Address kiritish majburiy!";
    if (!formData.phone.trim())
      newErr.phone = "Telefon raqam kiritish majburiy!";
    if (!formData.email.includes("@"))
      newErr.email = "Email notog'ri kiritilgan!";
    if (formData.password.trim().length < 6)
      newErr.password = "Parol kamida 6ta belgi bo'lishi kerak";
    if (formData.password != formData.confirmPassword)
      newErr.confirmPassword = "Parollar mos emas!";
    return newErr;
  }

  function saveUser() {
    try {
      fetch("https://6894a49bbe3700414e13f96c.mockapi.io/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData }),
      })
        .then((res) => res.json())
        .then((data) => console.log(data));
    } catch (error) {
      console.log(error);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errValidation = validate();
    if (Object.keys(errValidation).length > 0) {
      console.log("salom");
      setErrors({ ...errValidation });
    } else {
      saveUser();
      toast.success("Ro'yxatdan o'tildi!!")
      setFormData({
        name: "",
        address: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });
      // navigate("/auth/login");
    }
  }
  return (
    <div className={styles.body}>
      <div className={styles.registerBox}>
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <div>
            {errors.name && (
              <label htmlFor="name" style={{ color: "red", fontSize: "20px" }}>
                {errors.name}
              </label>
            )}
            <br />
            <input
              type="text"
              placeholder="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div>
            {errors.email && (
              <label htmlFor="email" style={{ color: "red", fontSize: "20px" }}>
                {errors.email}
              </label>
            )}
            <br />
            <input
              type="email"
              placeholder="Email address"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div>
            {errors.address && (
              <label
                htmlFor="address"
                style={{ color: "red", fontSize: "20px" }}
              >
                {errors.address}
              </label>
            )}
            <br />
            <input
              type="text"
              placeholder="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
            />
          </div>
          <div>
            {errors.phone && (
              <label htmlFor="phone" style={{ color: "red", fontSize: "20px" }}>
                {errors.phone}
              </label>
            )}
            <br />
            <input
              type="text"
              placeholder="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <div>
            {errors.password && (
              <label
                htmlFor="password"
                style={{ color: "red", fontSize: "20px" }}
              >
                {errors.password}
              </label>
            )}
            <br />
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <div>
            {errors.confirmPassword && (
              <label
                htmlFor="confirmPassword"
                style={{ color: "red", fontSize: "20px" }}
              >
                {errors.confirmPassword}
              </label>
            )}
            <br />
            <input
              type="password"
              placeholder="Confirm Password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>
          <button className={styles.btn} type="submit">
            Register
          </button>
          <ToastContainer position="top-right" autoClose={2000}></ToastContainer>
        </form>

        <p>
          Already have an account? <a href="/auth/login">Login</a>
        </p>
      </div>
    </div>
  );
}

export default Register;
