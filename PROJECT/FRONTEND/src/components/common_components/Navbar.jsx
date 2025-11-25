import React, { useContext } from "react";
import { my_asset } from "../../assets/asset";
import { Link } from "react-router-dom";
import { MyContext } from "../../context/MyContextProvider";

const Navbar = () => {
  const { setInput, SearchFun, filteredData, navigate, LogoutFun } =
    useContext(MyContext);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-danger text-white py-2 px-3 d-flex justify-content-between align-items-center">
        <p className="m-0 small">Free shipping on orders $100+ & Free exchanges</p>
        <button className="btn btn-light btn-sm" onClick={LogoutFun}>Logout</button>
      </div>

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3 px-3">
        <div className="container-fluid">

          {/* Logo */}
          <Link to="/home" className="navbar-brand">
  <h1
    style={{
      background: "linear-gradient(90deg, #ff5733, #ffc300)",
      WebkitBackgroundClip: "text",
      color: "transparent",
      fontWeight: "bold",
      transition: "transform 0.3s ease"
    }}
    onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
    onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
  >
    LoguPetShop
  </h1>
</Link>


          {/* Toggler */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Menu Items */}
          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav mx-auto gap-3">
              <li className="nav-item">
                <Link to="/home" className="nav-link text-dark fw-semibold">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/AboutPage" className="nav-link text-dark fw-semibold">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/dog" className="nav-link text-dark fw-semibold">
                  Dog
                </Link>
              </li>

              <li className="nav-item">
                <Link to="/shop" className="nav-link text-dark fw-semibold">
                  Cat
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/FAQPage" className="nav-link text-dark fw-semibold">
                  Faq
                </Link>
              </li>

              <li className="nav-item">
                <Link to="/contact" className="nav-link text-dark fw-semibold">
                  Contact
                </Link>
              </li>
            </ul>

            {/* Icons */}
            <div className="d-flex gap-3 fs-5">
              <i
                className="fa-solid fa-magnifying-glass"
                data-bs-toggle="modal"
                data-bs-target="#mymodal"
                style={{ cursor: "pointer" }}
              ></i>

              <i className="fa-solid fa-bag-shopping" style={{ cursor: "pointer" }}></i>
            </div>
          </div>
        </div>
      </nav>

      {/* Search Modal */}
      <div className="modal fade" id="mymodal">
        <div className="modal-dialog modal-fullscreen">
          <div className="modal-content">

            <div className="modal-header">
              <h4>Search Here</h4>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              <input
                type="text"
                className="form-control mb-4"
                placeholder="Search products..."
                onChange={(e) => setInput(e.target.value)}
                onKeyUp={SearchFun}
              />

              <div className="row">
                {filteredData.length === 0 ? (
                  <p className="m-5 text-center">No Products Found</p>
                ) : (
                  filteredData.map((value, index) => (
                    <div className="col-lg-3 col-md-6 mb-4" key={index}>
                      <div
                        className="card border-0 shadow-sm"
                        onClick={() => navigate(`/product/${value.id}`)}
                        style={{ cursor: "pointer" }}
                      >
                        <img src={value.img} className="card-img-top" alt="" />
                        <div className="card-body">
                          <p className="text-secondary">{value.type}</p>
                          <p className="fw-semibold" style={{ fontSize: "15px" }}>
                            {value.desc}
                          </p>
                          <p className="fw-bold">{value.price}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
