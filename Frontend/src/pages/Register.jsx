import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button } from "react-bootstrap";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    room_number: "",
    password: "",
    password_confirmation: "",
  });

  const [rooms, setRooms] = useState([]);
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const navigate = useNavigate();

  // Fetch rooms
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/rooms")
      .then(res => setRooms(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!agree) {
      setMessage("You must agree to the Terms and Conditions.");
      return;
    }

    if (form.password !== form.password_confirmation) {
      setMessage("Passwords do not match.");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/register", form, {
        headers: { "Content-Type": "application/json" },
      });

      setMessage(res.data.message || "Registration successful!");
      setForm({
        name: "",
        email: "",
        room_number: "",
        password: "",
        password_confirmation: "",
      });
      setAgree(false);

      // Redirect after registration
      navigate("/login");

    } catch (err) {
      console.error(err);
      if (err.response?.data?.errors) {
        const errors = Object.values(err.response.data.errors).flat().join(" ");
        setMessage(errors);
      } else {
        setMessage(err.response?.data?.message || "Registration failed.");
      }
    }
  };

  return (
    <div className="d-flex vh-100">
      {/* LEFT SIDE */}
      <div className="w-50 d-flex flex-column justify-content-center align-items-center text-white bg-primary p-5">
        <h1 className="display-4 fw-bold mb-3 text-center">JBRC Boarding House System</h1>
        <p className="lead text-center">Register as a tenant and choose your room.</p>
      </div>

      {/* RIGHT SIDE — Registration Form */}
      <div className="w-50 d-flex flex-column justify-content-center align-items-center bg-light p-5">
        <div className="w-75" style={{ maxWidth: "400px" }}>
          <h2 className="text-center mb-4">Tenant Registration</h2>
          {message && <p className="text-danger text-center mb-3">{message}</p>}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="form-control mb-3"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="form-control mb-3"
              required
            />

           

            <select
              name="room_number"
              value={form.room_number}
              onChange={handleChange}
              className="form-select mb-3"
              required
            >
              <option value="">Select Room</option>
              {rooms.map((room) => (
                <option
                  key={room.id}
                  value={room.id}
                  disabled={room.available_beds <= 0}
                >
                  {room.room_number} ({room.room_type}) - {room.available_beds} bed(s) available - ₱{room.bed_price}
                </option>
              ))}
            </select>

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="form-control mb-3"
              required
            />

            <input
              type="password"
              name="password_confirmation"
              placeholder="Confirm Password"
              value={form.password_confirmation}
              onChange={handleChange}
              className="form-control mb-3"
              required
            />

            {/* Terms and Conditions Checkbox */}
            <div className="form-check mb-4">
              <input
                className="form-check-input"
                type="checkbox"
                id="terms"
                checked={agree}
                onChange={() => setAgree(!agree)}
              />
              <label className="form-check-label" htmlFor="terms">
                I agree to the{" "}
                <button
                  type="button"
                  className="btn btn-link p-0"
                  onClick={() => setShowTerms(true)}
                >
                  Terms and Conditions
                </button>
              </label>
            </div>

            <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold mb-3">
              Register
            </button>
          </form>

          {/* Already have an account button */}
          <div className="text-center mt-2">
            <p>Already have an account?</p>
            <button
              className="btn btn-outline-primary"
              onClick={() => navigate("/")}
            >
              Login Here
            </button>
          </div>
        </div>
      </div>

      {/* Terms and Conditions Modal */}
      <Modal show={showTerms} onHide={() => setShowTerms(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Terms and Conditions</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            By registering, you agree to follow all boarding house rules,
            including maintaining cleanliness, respecting other tenants,
            and timely payment of rental fees.
          </p>
          <p>
            Any violation may result in termination of your tenancy or
            restrictions to your account access.
          </p>
          <p>
            Your personal data will only be used for tenant management purposes
            and will not be shared without consent.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowTerms(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
