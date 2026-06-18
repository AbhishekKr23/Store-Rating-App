import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signup } from "../services/authService";
import { validateUserForm } from "../utils/validation";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validateUserForm(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      await signup(form.name, form.email, form.address, form.password);
      setSuccess("Signup successful. You can now log in.");
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "48px auto", padding: 24 }}>
      <h1>Sign Up</h1>
      <p>Create a normal user account to browse stores and submit ratings.</p>

      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <form onSubmit={handleSignup}>
        <label>
          Name (20-60 characters)
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            style={{ display: "block", width: "100%", margin: "8px 0 16px" }}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            style={{ display: "block", width: "100%", margin: "8px 0 16px" }}
          />
        </label>

        <label>
          Address (max 400 characters)
          <input
            placeholder="Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            required
            style={{ display: "block", width: "100%", margin: "8px 0 16px" }}
          />
        </label>

        <label>
          Password (8-16 chars, uppercase + special)
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            style={{ display: "block", width: "100%", margin: "8px 0 16px" }}
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Sign Up"}
        </button>
      </form>

      <p style={{ marginTop: 24 }}>
        <Link to="/login">Already have an account? Login</Link>
      </p>
    </div>
  );
}

export default Signup;
