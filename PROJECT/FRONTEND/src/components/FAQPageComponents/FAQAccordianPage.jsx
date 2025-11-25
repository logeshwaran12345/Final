import React from 'react'

const PetShopFAQ = () => {
  return (
    <>
      <br /><br /><br /><br />

      <div className="container">
        <div className="row">

          {/* LEFT COLUMN */}
          <div className="col-lg-6 mb-5">
            <div className="accordion" id="accordionLeft">

              {/* Q1 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingOne">
                  <button className="accordion-button text-dark fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
                    What products do you offer?
                  </button>
                </h2>
                <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionLeft">
                  <div className="accordion-body text-secondary">
                    We offer pet foods, grooming items, toys, accessories, medicines, treats, and pet care essentials for dogs and cats.
                  </div>
                </div>
              </div>
              <br />

              {/* Q2 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingTwo">
                  <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
                    Do you provide home delivery?
                  </button>
                </h2>
                <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionLeft">
                  <div className="accordion-body text-secondary">
                    Yes! We provide fast and reliable home delivery within the local area. Delivery charges may apply based on distance.
                  </div>
                </div>
              </div>
              <br />

              {/* Q3 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingThree">
                  <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
                    Do you offer grooming services?
                  </button>
                </h2>
                <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionLeft">
                  <div className="accordion-body text-secondary">
                    Yes, we offer professional grooming services including bath, trimming, nail clipping, and complete makeover packages.
                  </div>
                </div>
              </div>
              <br />

              {/* Q4 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingFour">
                  <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour">
                    Are your products genuine and branded?
                  </button>
                </h2>
                <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionLeft">
                  <div className="accordion-body text-secondary">
                    Absolutely! We only sell 100% original and high-quality branded products recommended by veterinarians.
                  </div>
                </div>
              </div>
              <br />

              {/* Q5 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingFive">
                  <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive">
                    Do you provide pet food recommendations?
                  </button>
                </h2>
                <div id="collapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionLeft">
                  <div className="accordion-body text-secondary">
                    Yes, our experts can guide you with diet suggestions based on your pet’s breed, age, and health condition.
                  </div>
                </div>
              </div>
              <br />

              {/* Q6 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingSix">
                  <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix">
                    Do you sell pets like dogs or cats?
                  </button>
                </h2>
                <div id="collapseSix" className="accordion-collapse collapse" data-bs-parent="#accordionLeft">
                  <div className="accordion-body text-secondary">
                    We support pet adoption and can guide you to trusted breeders, but we do not keep large pets directly in-store.
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="col-lg-6 mb-5">
            <div className="accordion" id="accordionRight">

              {/* Q7 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingSeven">
                  <button className="accordion-button text-dark fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven">
                    How can I check product availability?
                  </button>
                </h2>
                <div id="collapseSeven" className="accordion-collapse collapse show" data-bs-parent="#accordionRight">
                  <div className="accordion-body text-secondary">
                    You can check availability directly on our website or contact our store via phone or WhatsApp.
                  </div>
                </div>
              </div>
              <br />

              {/* Q8 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingEight">
                  <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseEight">
                    Do you provide pet medicines?
                  </button>
                </h2>
                <div id="collapseEight" className="accordion-collapse collapse" data-bs-parent="#accordionRight">
                  <div className="accordion-body text-secondary">
                    Yes, we provide veterinary-recommended medicines for basic health needs like deworming, supplements, and skin care.
                  </div>
                </div>
              </div>
              <br />

              {/* Q9 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingNine">
                  <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseNine">
                    Do you offer returns or exchanges?
                  </button>
                </h2>
                <div id="collapseNine" className="accordion-collapse collapse" data-bs-parent="#accordionRight">
                  <div className="accordion-body text-secondary">
                    Yes, damaged or incorrect items can be replaced. Food items cannot be returned once opened.
                  </div>
                </div>
              </div>
              <br />

              {/* Q10 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingTen">
                  <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTen">
                    What payment methods do you accept?
                  </button>
                </h2>
                <div id="collapseTen" className="accordion-collapse collapse" data-bs-parent="#accordionRight">
                  <div className="accordion-body text-secondary">
                    We accept UPI, Cash, Card payments, and Online transfers.
                  </div>
                </div>
              </div>
              <br />

              {/* Q11 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingEleven">
                  <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseEleven">
                    Can I schedule grooming appointments online?
                  </button>
                </h2>
                <div id="collapseEleven" className="accordion-collapse collapse" data-bs-parent="#accordionRight">
                  <div className="accordion-body text-secondary">
                    Yes, you can book grooming appointments via our website or call us directly for preferred timings.
                  </div>
                </div>
              </div>
              <br />

              {/* Q12 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingTwelve">
                  <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwelve">
                    How can I contact your support team?
                  </button>
                </h2>
                <div id="collapseTwelve" className="accordion-collapse collapse" data-bs-parent="#accordionRight">
                  <div className="accordion-body text-secondary">
                    You can reach us through phone, WhatsApp, website contact form, or email. We respond quickly!
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      <br /><br />
    </>
  )
}

export default PetShopFAQ
