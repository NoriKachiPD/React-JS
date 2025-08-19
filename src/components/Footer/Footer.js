import React from "react";
import "./Footer.scss";
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter, FaTiktok, FaReddit } from "react-icons/fa";

const Footer = () => {
  return React.createElement(
    "footer",
    { className: "footer bg-dark text-white" },
    React.createElement(
      "div",
      { className: "container" },
      React.createElement(
        "div",
        { className: "footer-content flex align-center justify-between" },
        React.createElement("p", { className: "footer-logo fw-7 fs-18" }, "NoriKachi"),
        React.createElement(
          "p",
          { className: "footer-copyright fw-5" },
          `© ${new Date().getFullYear()} NoriKachi All rights reserved.`
        ),
        <div id='Contact'>
          Contact Here: 
        </div>,
        React.createElement(
          "div",
          { className: "footer-socials flex" },
          React.createElement(
            "a",
            { href: "https://www.facebook.com/chau.phat.1481?mibextid=ZbWKwL", className: "footer-social-link", target: "_blank", rel: "noopener noreferrer" },
            React.createElement(FaFacebookF, { size: 20 })
          ),
          React.createElement(
            "a",
            { href: "https://www.instagram.com/norikachi_cr/profilecard/?igsh=MXZwMjIxbnEzeXVpZw==", className: "footer-social-link", target: "_blank", rel: "noopener noreferrer" },
            React.createElement(FaInstagram, { size: 20 })
          ),
          React.createElement(
            "a",
            { href: "https://youtube.com/@norikachi22", className: "footer-social-link", target: "_blank", rel: "noopener noreferrer" },
            React.createElement(FaYoutube, { size: 20 })
          ),
          React.createElement(
            "a",
            { href: "https://x.com/NoriKachiCR?t=SbG6Z_Akt6_kn217R9vnPA&s=09", className: "footer-social-link", target: "_blank", rel: "noopener noreferrer" },
            React.createElement(FaTwitter, { size: 20 })
          ),
          React.createElement(
            "a",
            { href: "https://www.tiktok.com/@norikachi16?_t=ZS-8sqDI54kXxK&_r=1", className: "footer-social-link", target: "_blank", rel: "noopener noreferrer" },
            React.createElement(FaTiktok, { size: 20 })
          ),
          React.createElement(
            "a",
            { href: "https://www.reddit.com/u/NoriKachiCr/s/pfiwDssQyZ", className: "footer-social-link", target: "_blank", rel: "noopener noreferrer" },
            React.createElement(FaReddit, { size: 20 })
          )
        )
      )
    )
  );
};

export default Footer;