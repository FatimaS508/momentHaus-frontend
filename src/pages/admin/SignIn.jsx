

import { useState } from "react";
import { useNavigate } from "react-router";
import { Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { signIn } from "../../services/authService";
import "./SignIn.css";

const SignIn = () => {
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const admin = await signIn(formData);

      setUser(admin);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-signin-page">
      <div className="signin-decoration">
        <span>✧</span>
        <span>✳</span>
        <span>✧</span>
      </div>

      <div className="signin-container">
        <div className="signin-brand">
          <div className="signin-logo">MH</div>

          <div>
            <h1>Moment Haus</h1>
            <span>MADE TO REMEMBER</span>
          </div>
        </div>

        <section className="signin-card">
          <div className="signin-heading">
            {/*<span className="signin-eyebrow">
              ADMINISTRATION PORTAL
            </span>*/}

            <h2>Welcome back, Manager.</h2>

            <p>Please sign in to manage Moment Haus.</p>
          </div>

          {error && (
            <div className="signin-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} autoComplete="on">
            <div className="signin-field">
              <label htmlFor="email">Email address</label>

              <div className="signin-input-wrapper">
                <Mail size={18} />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="signin-field">
              <label htmlFor="password">Password</label>

              <div className="signin-input-wrapper">
                <LockKeyhole size={18} />

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="signin-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="signin-footer">
            <span>✧</span>
            <p>Authorized managers only</p>
          </div>
        </section>

        <p className="signin-copyright">
          © {new Date().getFullYear()} MOMENT HAUS
        </p>
      </div>
    </main>
  );
};

export default SignIn;
