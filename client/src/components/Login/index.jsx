import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import styles from "./styles.module.css";

const Login = () => {
  const [data, setData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = ({ currentTarget: input }) => {
    setData({ ...data, [input.name]: input.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = "https://edsensebackend.onrender.com/api/auth";
      const { data: res } = await axios.post(url, data);
      localStorage.setItem("token", res.data);
      localStorage.setItem("payload", JSON.stringify(res.payload));
      window.location = "/main";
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
        {/* Left Form Panel */}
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
            <h1>Welcome back</h1>
            <p>Enter your credentials to access your assessment dashboard.</p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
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
                  placeholder="Enter your password"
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
              Sign In
            </button>
          </form>

          <p className={styles.switch_text}>
            Don&apos;t have an account?{" "}
            <Link to="/signup" className={styles.switch_link}>
              Sign Up
            </Link>
          </p>
        </div>

        {/* Right Brand Panel */}
        <div className={styles.brand_section}>
          <div className={styles.brand_content}>
            <span className={styles.gold_pill}>New Here?</span>
            <h2>Start Your Personalized Assessment</h2>
            <p>
              Create an account to take multi-stage tests, view visual score
              breakdowns, and export downloadable PDF reports.
            </p>
            <Link to="/signup" className={styles.outline_btn}>
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
