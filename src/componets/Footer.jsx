import React from "react";

function Footer() {
  return (
    <>
   {/* Footer Section Start */}
    <footer>
        <div class="container-fluid-lg">
            <div class="row">
                <div class="col-12">
                    <div class="main-footer">
                        <h2>Love our Works</h2>
                        <div class="theme-rating">
                            <h3>Please don't forget to rate</h3>
                            <ul class="rating">
                                <li>
                                    <i data-feather="star" class="fill"></i>
                                </li>
                                <li>
                                    <i data-feather="star" class="fill"></i>
                                </li>
                                <li>
                                    <i data-feather="star" class="fill"></i>
                                </li>
                                <li>
                                    <i data-feather="star" class="fill"></i>
                                </li>
                                <li>
                                    <i data-feather="star"></i>
                                </li>
                            </ul>
                            <h3>our e-commerce Templates. Thank you!</h3>
                        </div>
                        <button onclick="location.href = 'https://themeforest.net/user/pixelstrap/portfolio';" class="btn btn-2 theme-bg-color text-white m-auto">Purchase FastKart</button>
                    </div>

                    <div class="sub-footer">
                        <div class="container-fluid-lg">
                            <div class="row">
                                <div class="col-12">
                                    <h4>© 2022 Fastkart Templates</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
  {/* Footer Section End */}
    </>
  );
}

export default Footer;
