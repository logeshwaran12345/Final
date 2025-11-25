import React from "react";

const IconPage = () => {
  const contactData = [
    {
      icon: "fa-solid fa-location-dot",
      title: "Address",
      line1: "9A, Tamilnadu Grama Bank 1st Floor",
      line2: "Kulithalai - 639104",
    },
    {
      icon: "fa-solid fa-phone-volume",
      title: "Call Us",
      line1: "+91 90425 23227",
      line2: "",
    },
    {
      icon: "fa-solid fa-envelope",
      title: "Email Us",
      line1: "info@example.com",
      line2: "",
    },
  ];

  return (
    <>
      <div className="container my-5">
        <div className="row justify-content-center">

          {contactData.map((item, index) => (
            <div className="col-lg-4 col-md-6 col-12 text-center my-4" key={index}>
              
              {/* Icon Box */}
              <div
                className="mx-auto mb-3 d-flex justify-content-center align-items-center"
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  background: "#fff2d4",
                }}
              >
                <i
                  className={item.icon}
                  style={{ fontSize: "25px", color: "#d38400" }}
                ></i>
              </div>

              {/* Title */}
              <h4 className="fw-bold" style={{ color: "#7b0099" }}>
                {item.title}
              </h4>

              {/* Content */}
              <p className="text-secondary mb-1">{item.line1}</p>
              <p className="text-secondary mb-1">{item.line2}</p>
            </div>
          ))}

        </div>
      </div>
    </>
  );
};

export default IconPage;
