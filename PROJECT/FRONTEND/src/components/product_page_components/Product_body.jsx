import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { MyContext } from "../../context/MyContextProvider";

const Product_body = () => {
  const { productData, cart, setCart } = useContext(MyContext);
  const { id } = useParams();

  const selectedProduct = productData.find((e) => e._id === id);

  // ✅ Avoid crash when productData not loaded yet
  if (!selectedProduct) {
    return (
      <div className="container py-5 text-center">
        <h2>Loading Product...</h2>
      </div>
    );
  }

  const handleAddToCart = () => {
    const existingItem = cart.find((item) => item._id === selectedProduct._id);

    let updatedCart;

    if (existingItem) {
      updatedCart = cart.map((item) =>
        item._id === selectedProduct._id
          ? { ...item, qty: item.qty + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...selectedProduct, qty: 1 }];
    }

    setCart(updatedCart);

    const offcanvasEl = document.getElementById("cartCanvas");
    const bsOffcanvas = new window.bootstrap.Offcanvas(offcanvasEl);
    bsOffcanvas.show();
  };

  return (
    <div className="container">
      <div className="row my-5">
        {/* Product Image */}
        <div className="col-lg-6">
          <img src={selectedProduct.img} className="img-fluid" alt="" />
        </div>

        {/* Product Details */}
        <div className="col-lg-6">
          <p className="display-5">{selectedProduct.desc}</p>
          <p>{selectedProduct.type}</p>
          <p className="fw-bold fs-4">Price : ₹{selectedProduct.price}</p>

          <button className="btn btn-danger px-4 py-2 mt-3" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>

      {/* OFFCANVAS */}
      <div className="offcanvas offcanvas-end" id="cartCanvas">
        <div className="offcanvas-header">
          <h5>Product Added</h5>
          <button className="btn-close" data-bs-dismiss="offcanvas"></button>
        </div>

        <div className="offcanvas-body">
          <div className="d-flex gap-3">
            <img
              src={selectedProduct.img}
              width="100"
              height="100"
              className="rounded"
              style={{ objectFit: "cover" }}
            />
            <div>
              <h5>{selectedProduct.desc}</h5>
              <p className="m-0">{selectedProduct.type}</p>
              <p className="fw-bold m-0">₹{selectedProduct.price}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product_body;
