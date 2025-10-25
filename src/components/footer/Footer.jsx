import React from "react";
import "./footer.css";
import { FaRegCopyright } from "react-icons/fa"; // better icon

const Footer = () => {
   const currentYear = new Date().getFullYear();

  return (
    <div className="footer">
      <p>
        <FaRegCopyright /> {currentYear} Edusity. All rights reserved.
      </p>
      <ul>
        <li>Terms and Services</li>
        <li>Privacy Policy</li>
      </ul>
    </div>
  );
};

export default Footer;
