import React, { useContext } from "react";
import { MyContext } from "../../context/MyContextProvider";

const New_arrival = () => {
  const { navigate, productData } = useContext(MyContext);

  return (
    <div className="container my-5">
      <h1 className="text-center display-5 mb-5">DOG</h1>

      <div className="row g-4">
        {productData
          .filter((value) => value.category === "New Arrivals")
          .map((value, index) => {
            return (
              <div className="col-lg-3 col-md-6" key={index}>
                <div
                  className="na-card"
                  onClick={() => navigate(`/product/${value._id}`)}
                >
                  <div className="na-img">
                    <img src={value.img} alt="" />
                  </div>

                  <div className="na-body">
                    <p className="na-type">{value.type}</p>
                    <p className="na-desc">{value.desc}</p>
                  </div>

                  {/* FOOTER GRADIENT */}
                  <div className="na-footer">
                    <p className="na-price">₹ {value.price}</p>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default New_arrival;
