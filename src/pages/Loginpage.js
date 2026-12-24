import InputFormField from "../components/InputFormField";
import Button from "../components/Button";
import{ useNavigate } from "react-router-dom";
function LoginPage() {
    const navigate = useNavigate();
    return (
        <div className="login-container">
            <div className="login-page">
                <h1>Login</h1>
                <form className="form">
                    <InputFormField
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                    />
                    <InputFormField
                        label="Phone number"
                        type="tel"
                        placeholder="Enter your number"
                    />
                    <Button type="submit" className="login-btn" onClick={() => navigate("/ProductList")}>
                        Login
                    </Button>
                </form>
                <p className="signup-text">
                    Don't have an account?
                    <a href="/signup"> Sign up</a>
                </p>
            </div>
        </div>
    );
}

export default LoginPage;