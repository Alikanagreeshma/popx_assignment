import { useNavigate } from "react-router-dom";
import PhoneFrame from "../components/PhoneFrame";
import InputField from "../components/InputField";

function Register() {
  const navigate = useNavigate();

  return (
    <PhoneFrame>
      <div className="register-page">
        <h1>
          Create your
          <br />
          PopX account
        </h1>

        <InputField label="Full Name*" placeholder="Marry Doe" />
        <InputField label="Phone number*" placeholder="Marry Doe" />
        <InputField label="Email address*" placeholder="Marry Doe" />
        <InputField
          label="Password *"
          type="password"
          placeholder="Marry Doe"
        />
        <InputField label="Company name" placeholder="Marry Doe" />

        <div className="agency-section">
          <p>Are you an Agency?*</p>

          <div className="radio-group">
            <label>
              <input type="radio" name="agency" defaultChecked />
              Yes
            </label>

            <label>
              <input type="radio" name="agency" />
              No
            </label>
          </div>
        </div>

        <button
          className="primary-btn register-btn"
          onClick={() => navigate("/account")}
        >
          Create Account
        </button>
      </div>
    </PhoneFrame>
  );
}

export default Register;
