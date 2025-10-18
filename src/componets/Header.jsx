

import React from "react";

export default function Header() {
  return (
    <div>

 {/*<!-- Header Section Start -->*/}
    <header>
        <div className="top-header">
            <div className="container-fluid-lg">
                <div className="row">
                    <div className="col-12">
                        <nav className="navbar custom-navbar navbar-expand-xl navbar-light justify-content-start">
                            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                            <a className="navbar-brand" href="front-end/index.html" target="_blank">
                                <img src="assets/images/landing-image/logo.png" alt=""/>
                            </a>
                           <button 
  onClick={() => window.location.href = "https://themeforest.net/user/pixelstrap/portfolio"} 
  className="btn-md btn-md-animation ms-xl-0 ms-auto order-xl-2"
>
  Buy Now <i className="fa-solid fa-right-long icon"></i>
</button>

                            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                                <ul className="navbar-nav mx-auto">
                                    <li className="nav-item">
                                        <a className="nav-link active" href="#home">Home</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" href="#demo">Demo</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" href="#template">Features</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" href="#pages">Pages</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" href="#blog">Blog</a>
                                    </li>
                                    <li className="nav-item">
                                      <a 
                                         classNameName="nav-link" 
                                           href="https://www.pixelstrap.com/" 
                                           target="_blank" 
                                             rel="noreferrer"
                                            >
                                             Premium theme
                                              </a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" target="_blank" href="document/index.html">Documentation</a>
                                    </li>
                                </ul>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    </header>
    {/*<!-- Header Section End -->*/}



  

</div>
  )
}
