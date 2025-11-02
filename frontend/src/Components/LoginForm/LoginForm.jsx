import "./LoginForm.css";
import { Link } from "react-router-dom";

export const LoginForm = () => {
  return (
    <>
      <div className="login-form-main">
        <form action="">
          <h2>Enter your email</h2>
          <input type="email" name="email" id="email" placeholder="Enter your email"/>
          <h2>Enter your password</h2>
          <input type="password" name="password" id="password" placeholder="Enter your password"/>
          <button>Login</button>
          <span>Don't have an account? <Link to="/signup">Singup</Link></span>
        </form>
      </div>
    </>
  );
};
