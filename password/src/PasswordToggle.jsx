import { useState } from "react";

// Custom Hook
function useToggle() {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return [showPassword, togglePassword];
}

function PasswordToggle() {
  const [showPassword, togglePassword] = useToggle();

  return (
    <div className="container">
      <div className="card">
        <h1>Password Visibility Hook</h1>

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter Password"
        />

        <button onClick={togglePassword}>
          {showPassword ? "Hide Password" : "Show Password"}
        </button>
      </div>
    </div>
  );
}

export default PasswordToggle;