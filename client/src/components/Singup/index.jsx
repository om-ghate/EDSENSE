import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import styles from "./styles.module.css";

const Signup = () => {
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    std: "",
    school: "",
    email: "",
    password: "",
    age: "",
  });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = ({ currentTarget: input }) => {
    setData({ ...data, [input.name]: input.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = "https://edsensebackend.onrender.com/api/users";
      const { data: res } = await axios.post(url, data);
      navigate("/login");
      console.log(res.message);
    } catch (error) {
      if (
        error.response &&
        error.response.status >= 400 &&
        error.response.status <= 500
      ) {
        setError(error.response.data.message);
      }
    }
  };

  return (
    <div className={styles.auth_page}>
      <div className={styles.auth_card}>
        {/* Left Brand Panel */}
        <div className={styles.brand_section}>
          <div className={styles.brand_content}>
            <span className={styles.gold_pill}>Welcome Back</span>
            <h2>Already Have an Account?</h2>
            <p>
              Sign in to continue your assessments, review visual performance
              analytics, and download your reports.
            </p>
            <Link to="/login" className={styles.outline_btn}>
              Sign In
            </Link>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className={styles.form_section}>
          <div className={styles.top_nav_row}>
            <Link to="/" className={styles.brand}>
              <span className={styles.brand_badge}>ES</span>
              <span className={styles.brand_text}>ED-SENSE</span>
            </Link>
            <Link to="/" className={styles.back_home_link}>
              &larr; Back to Home
            </Link>
          </div>

          <div className={styles.heading_group}>
            <h1>Create Account</h1>
            <p>Fill in your student details below to get started with ED-SENSE.</p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.two_col_row}>
              <div className={styles.input_group}>
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  type="text"
                  placeholder="First Name"
                  name="firstName"
                  onChange={handleChange}
                  value={data.firstName}
                  required
                  className={styles.input}
                />
              </div>

              <div className={styles.input_group}>
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  type="text"
                  placeholder="Last Name"
                  name="lastName"
                  onChange={handleChange}
                  value={data.lastName}
                  required
                  className={styles.input}
                />
              </div>
            </div>

            <div className={styles.two_col_row}>
              <div className={styles.input_group}>
                <label htmlFor="std">Standard (I to IV)</label>
                <input
                  id="std"
                  type="text"
                  placeholder="Enter Standard (I to IV)"
                  name="std"
                  onChange={handleChange}
                  value={data.std}
                  required
                  className={styles.input}
                />
              </div>

              <div className={styles.input_group}>
                <label htmlFor="age">Age</label>
                <input
                  id="age"
                  type="number"
                  min="4"
                  max="18"
                  placeholder="Enter Age"
                  name="age"
                  onChange={handleChange}
                  value={data.age}
                  required
                  className={styles.input}
                />
              </div>
            </div>

            <div className={styles.input_group}>
              <label htmlFor="school">School Name</label>
              <input
                id="school"
                type="text"
                placeholder="Enter School Name"
                name="school"
                onChange={handleChange}
                value={data.school}
                required
                className={styles.input}
              />
            </div>

            <div className={styles.input_group}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                name="email"
                onChange={handleChange}
                value={data.email}
                required
                className={styles.input}
              />
            </div>

            <div className={styles.input_group}>
              <label htmlFor="password">Password</label>
              <div className={styles.password_wrapper}>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  name="password"
                  onChange={handleChange}
                  value={data.password}
                  required
                  className={styles.input}
                />
                <button
                  type="button"
                  className={styles.toggle_btn}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && <div className={styles.error_msg}>{error}</div>}

            <button type="submit" className={styles.submit_btn}>
              Sign Up
            </button>
          </form>

          <p className={styles.switch_text}>
            Already registered?{" "}
            <Link to="/login" className={styles.switch_link}>
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
