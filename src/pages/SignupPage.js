import InputFormField from "../components/InputFormField";
import Button from "../components/Button";

function SignUpPage() {
    return(
        <div>
            <h1>SignUpPage</h1>
            <InputFormField
                label="Email"
                type="email"
                placeholder="Enter your email"
            />
            <InputFormField
                label="Password"
                type="password"
                placeholder="Enter your password"
            />
            <Button text="Sign Up" />
        </div>
    );
}
export default SignUpPage;