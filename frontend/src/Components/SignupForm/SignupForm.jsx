import "./SignupForm.css";
import { Link } from "react-router-dom";

export const SignupForm = () => {
  return (
    <>
      <div className="signup-form-main">
        <form action="">
          <h2>Enter your email</h2>
          <input type="email" name="email" id="email" placeholder="Enter your email"/>
          <h2>Enter your password</h2>
          <input type="password" name="password" id="password" placeholder="Enter your password"/>
          <button>Signup</button>
          <span>Already have an account? <Link to="/login">Login</Link></span>
        </form>
      </div>
    </>
  );
};
