import { useState } from "react";
import "./LoginDetails.css";

function LoginDetails({ page, setPage }) {
  const [signin, setSignin] = useState({ username: "", password: "" });
  const [signup, setSignup] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    vehicleNumber: "",
    vehicleType: "",
    parkingPermit: ""
  });
  const [error, setError] = useState("");

  function handleSignin(e) {
    e.preventDefault();
    if (signin.username === "" || signin.password === "") {
      setError("Enter username and password");
    } else {
      setError("Invalid login. Please sign up first");
    }
  }

  function handleSignup(e) {
    e.preventDefault();

    if (signup.name === "") {
      setError("Enter your name");
      return;
    }
    if (signup.email === "" || !/\S+@\S+\.\S+/.test(signup.email)) {
      setError("Enter valid email");
      return;
    }
    if (signup.phone === "" || !/^[0-9]{10}$/.test(signup.phone)) {
      setError("Enter valid 10 digit phone number");
      return;
    }
    if (signup.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (signup.vehicleNumber === "") {
      setError("Enter vehicle number");
      return;
    }
    if (signup.vehicleType === "") {
      setError("Enter vehicle type");
      return;
    }

    setError("");
    setPage("landing");
  }

  return (
    <>
      {page === "signin" && (
        <div className="card">
          <h2 className="title">Smart Parking Login</h2>
          <form onSubmit={handleSignin} className="form">
            <input
              type="text"
              placeholder="Username"
              value={signin.username}
              onChange={(e) =>
                setSignin({ ...signin, username: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Password"
              value={signin.password}
              onChange={(e) =>
                setSignin({ ...signin, password: e.target.value })
              }
            />
            <button type="submit">Sign In</button>
          </form>
          {error && <p className="error">{error}</p>}
          <p className="switch">
            Don’t have an account?{" "}
            <span
              onClick={() => {
                setPage("signup");
                setError("");
              }}
            >
              Sign Up
            </span>
          </p>
        </div>
      )}

      {page === "signup" && (
        <div className="card">
          <h2 className="title">Create Your Account</h2>
          <form onSubmit={handleSignup} className="form">
            <input
              type="text"
              placeholder="Full Name"
              value={signup.name}
              onChange={(e) => setSignup({ ...signup, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              value={signup.email}
              onChange={(e) => setSignup({ ...signup, email: e.target.value })}
            />
            <input
              type="text"
              placeholder="Phone Number"
              value={signup.phone}
              onChange={(e) => setSignup({ ...signup, phone: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              value={signup.password}
              onChange={(e) =>
                setSignup({ ...signup, password: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Vehicle Number"
              value={signup.vehicleNumber}
              onChange={(e) =>
                setSignup({ ...signup, vehicleNumber: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Vehicle Type (Car/Bike)"
              value={signup.vehicleType}
              onChange={(e) =>
                setSignup({ ...signup, vehicleType: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Parking Permit / RFID (optional)"
              value={signup.parkingPermit}
              onChange={(e) =>
                setSignup({ ...signup, parkingPermit: e.target.value })
              }
            />
            <button type="submit">Sign Up</button>
          </form>
          {error && <p className="error">{error}</p>}
          <p className="switch">
            Already have an account?{" "}
            <span
              onClick={() => {
                setPage("signin");
                setError("");
              }}
            >
              Sign In
            </span>
          </p>
        </div>
      )}
    </>
  );
}

export default LoginDetails;
