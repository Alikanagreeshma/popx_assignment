import { useNavigate } from "react-router-dom";
import PhoneFrame from "../components/PhoneFrame";
import InputField from "../components/InputField";

function Login() {
  const navigate = useNavigate();

  return (
    <PhoneFrame>
      <div className="form-page">
        <h1>
          Signin to your
          <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        <InputField
          label="Email Address"
          placeholder="Enter email address"
        />

        <InputField
          label="Password"
          type="password"
          placeholder="Enter password"
        />

        <button
          className="login-btn"
          onClick={() => navigate("/account")}
        >
          Login
        </button>
      </div>
    </PhoneFrame>
  );
}

export default Login;
