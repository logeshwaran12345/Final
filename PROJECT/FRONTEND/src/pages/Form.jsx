import React, { useContext, useState } from "react"
import { MyContext } from "../context/MyContextProvider"
import bgImage from "../assets/images/product/1.jpg"

const Form = () => {
  const {
    username,
    setUsername,
    password,
    setPassword,
    email,
    setEmail,
    RegisterFun,
    loginUsername,
    setLoginUsername,
    loginPassword,
    setLoginPassword,
    LoginFun,
  } = useContext(MyContext)

  const [showRegister, setShowRegister] = useState(false)

  return (
    <div
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
      }}
      className="d-flex justify-content-center align-items-center"
    >
      {/* MAIN CARD */}
      <div
        className="d-flex flex-lg-row flex-column shadow-lg"
        style={{
          width: "850px",
          borderRadius: "20px",
          overflow: "hidden",
          background: "white",
        }}
      >
        {/* LEFT PURPLE PANEL */}
        <div
          className="d-flex flex-column justify-content-center align-items-center text-white p-5"
          style={{
            width: "100%",
            maxWidth: "350px",
            background: "#8b008b",
          }}
        >
          <h2>Hello, Welcome!</h2>
          <p className="mb-4">Don't have an account?</p>

          <button
            className="btn btn-light px-4"
            onClick={() => setShowRegister(true)}
          >
            Register
          </button>
        </div>

        {/* RIGHT WHITE PANEL */}
        <div className="p-5 flex-fill">
          {/* Toggle Buttons */}
          <div className="text-center mb-3">
            <button
              className={`btn mx-2 ${
                !showRegister ? "btn-primary" : "btn-outline-primary"
              }`}
              onClick={() => setShowRegister(false)}
            >
              Login
            </button>

            <button
              className={`btn mx-2 ${
                showRegister ? "btn-success" : "btn-outline-success"
              }`}
              onClick={() => setShowRegister(true)}
            >
              Register
            </button>
          </div>

          {/* -------- LOGIN FORM -------- */}
          {!showRegister && (
            <form onSubmit={LoginFun}>
              <h3 className="text-center mb-4">Login</h3>

              <label>Username:</label>
              <input
                type="text"
                className="form-control mb-3"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
              />

              <label>Password:</label>
              <input
                type="password"
                className="form-control mb-3"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />

              <button className="btn btn-primary w-100 mt-2">Login</button>

              <p className="text-center mt-3">Forgot password</p>

              
            </form>
          )}

          {/* -------- REGISTER FORM -------- */}
          {showRegister && (
            <form onSubmit={RegisterFun}>
              <h3 className="text-center mb-4">Register</h3>

              <label>Username:</label>
              <input
                type="text"
                className="form-control mb-3"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <label>Password:</label>
              <input
                type="password"
                className="form-control mb-3"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <label>Email:</label>
              <input
                type="email"
                className="form-control mb-3"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <button className="btn btn-success w-100 mt-2">Register</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Form;
