import { useNavigate } from "react-router-dom";
import PhoneFrame from "../components/PhoneFrame";

function Welcome() {
  const navigate = useNavigate();

  return (
    <PhoneFrame>
      <div className="welcome-page">
        <div>
          <h1>Welcome to PopX</h1>
          <p>
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit.
          </p>
        </div>

        <div className="button-group">
          <button
            className="primary-btn"
            onClick={() => navigate("/register")}
          >
            Create Account
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}

export default Welcome;
