import "./Signup.css";
import { Link } from "react-router-dom";

function Signup() {
    return (
        <div className="login-container">
            <div className="login-card">
                <h1>Create Account</h1>
                <p>Start tracking your applications.</p>

                <form>
                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Create a password"
                        />
                    </div>

                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            placeholder="Confirm your password"
                        />
                    </div>

                    <button type="submit">
                        Sign Up
                    </button>
                </form>

                <p className="signup-text">
                    Already have an account?{" "}
                    <Link to="/">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Signup;