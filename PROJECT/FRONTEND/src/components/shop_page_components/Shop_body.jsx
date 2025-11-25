import React, { useContext } from "react";
import { MyContext } from "../../context/MyContextProvider";


const ShopBody = () => {
  const { navigate, productData } = useContext(MyContext);

  return (
    <div className="container my-5">
      <h1 className="text-center display-5 mb-5">CAT</h1>

      <div className="row g-4">
        {productData
          .filter((value) => value.category === "Shop")
          .map((value, index) => {
            return (
              <div className="col-lg-3 col-md-6 col-sm-6" key={index}>
                <div
                  className="product-card"
                  onClick={() => navigate(`/product/${value._id}`)}
                >
                  <div className="product-image">
                    <img src={value.img} alt="" />
                  </div>

                  <div className="product-body">
                    <p className="product-type">{value.type}</p>

                    <p className="product-desc">{value.desc}</p>

                    <p className="product-price">₹ {value.price}</p>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default ShopBody;
