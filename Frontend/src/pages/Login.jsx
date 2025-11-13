import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [favoriteColor, setFavoriteColor] = useState("");
  const [requiresFavoriteColor, setRequiresFavoriteColor] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login", {
        email,
        password,
        favorite_color: requiresFavoriteColor ? favoriteColor : undefined,
      });

      if (res.data.success) {
        if (res.data.requires_favorite_color) {
          setRequiresFavoriteColor(true);
          setError("Authentication word required for admin/staff.");
        } else {
          localStorage.setItem("user", JSON.stringify(res.data.user));
          if (res.data.user.role === "admin" || res.data.user.role === "staff") {
            navigate("/admindashboard");
          } else {
            navigate("/tenantdashboard");
          }
        }
      } else {
        setError(res.data.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Login failed. Check backend API.");
    }
  };

  return (
    <div className="d-flex vh-100">
      {/* LEFT SIDE */}
      <div className="w-50 d-flex flex-column justify-content-center align-items-center text-white bg-primary p-5">
        <h1 className="display-4 fw-bold mb-3 text-center">JBRC Web-based Boarding House System</h1>
        <p className="lead text-center">Manage rooms, tenants, and payments — all in one place.</p>
      </div>

      {/* RIGHT SIDE — Login Form */}
      <div className="w-50 d-flex flex-column justify-content-center align-items-center bg-light p-5">
        <div className="w-75" style={{ maxWidth: "400px" }}>
          <h2 className="text-center mb-4">Login</h2>
          {error && <p className="text-danger text-center mb-3">{error}</p>}

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {requiresFavoriteColor && (
              <div className="mb-4">
                <label className="form-label">Authentication Word</label>
                <input
                  type="text"
                  className="form-control"
                  value={favoriteColor}
                  onChange={(e) => setFavoriteColor(e.target.value)}
                  required
                />
              </div>
            )}

            <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold mb-3">
              {requiresFavoriteColor ? "Verify Authentication Word" : "Login"}
            </button>
          </form>

          {/* Register Button */}
          <div className="text-center mt-2">
            <p>Don't have an account?</p>
            <button
              className="btn btn-outline-primary"
              onClick={() => navigate("/register")}
            >
              Register Here
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
