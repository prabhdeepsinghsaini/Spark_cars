import React from 'react';
import './Footer.css';
import { NavLink } from 'react-router-dom';
import { FaFacebook } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaGooglePlusG } from "react-icons/fa";
import { AiOutlineInstagram } from "react-icons/ai";
import { IoLogoLinkedin } from "react-icons/io5";
function Footer() {
  return (
    <footer className="text-center text-lg-start bg-dark text-white">
      {/* Section: Social media */}
      <section className="d-flex justify-content-center justify-content-lg-between p-4 border-bottom">
        <div className="me-5 d-none d-lg-block">
          <span>Get connected with us on social networks:</span>
        </div>
        <div>
          <NavLink to="" className="me-4 text-reset text-white">
           <FaFacebook/>
          </NavLink>
          <NavLink to="" className="me-4 text-reset text-white">
            <BsTwitterX/>
          </NavLink>
          <NavLink to="" className="me-4 text-reset text-white">
            <FaGooglePlusG/>
          </NavLink>
          <NavLink to="" className="me-4 text-reset text-white">
            <AiOutlineInstagram/>
          </NavLink>
          <NavLink to="" className="me-4 text-reset text-white">
            <IoLogoLinkedin/>
          </NavLink>
          <NavLink to="" className="me-4 text-reset text-white">
            <i className="fab fa-github"></i>
          </NavLink>
        </div>
      </section>
      {/* Section: Links */}
      <section>
        <div className="container text-center text-md-start mt-5">
          <div className="row mt-3">
            <div className="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-4">
                <i className="fas fa-gem me-3"></i>Company name
              </h6>
              <p>
                Here you can use rows and columns to organize your footer content. Lorem ipsum
                dolor sit amet, consectetur adipisicing elit.
              </p>
            </div>
            <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-4">
                Products
              </h6>
              <p><NavLink to="" className="text-reset text-white">Angular</NavLink></p>
              <p><NavLink to="" className="text-reset text-white">React</NavLink></p>
              <p><NavLink to="" className="text-reset text-white">Vue</NavLink></p>
              <p><NavLink to="" className="text-reset text-white">Laravel</NavLink></p>
            </div>
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-4">
                Useful links
              </h6>
              <p><NavLink to="" className="text-reset text-white">Pricing</NavLink></p>
              <p><NavLink to="/contact" className="text-reset text-white">contact</NavLink></p>
              <p><NavLink to="" className="text-reset text-white">Orders</NavLink></p>
              <p><NavLink to="/about" className="text-reset text-white">About</NavLink></p>
              <p><NavLink to="/policy" className="text-reset text-white">Policy</NavLink></p>
            </div>
            <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
              <h6 className="text-uppercase fw-bold mb-4">Contact</h6>
              <p><i className="fas fa-home me-3"></i> punjab</p>
              <p><i className="fas fa-envelope me-3"></i> beebaboy@gmail.com.com</p>
              <p><i className="fas fa-phone me-3"></i> + 01 234 567 88</p>
              <p><i className="fas fa-print me-3"></i> + 01 234 567 89</p>
            </div>
          </div>
        </div>
      </section>
      {/* Copyright */}
      <div className="text-center p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}>
        © 2024 Copyright:
        <NavLink className="text-reset fw-bold" to="">SAINI</NavLink>
      </div>
    </footer>
  );
}

export default Footer;
