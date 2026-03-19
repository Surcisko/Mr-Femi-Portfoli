import { Link } from "react-router-dom";
import { FiInstagram } from "react-icons/fi";
import { IoLogoTwitter } from "react-icons/io5";
import { FaFacebook } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";

const currentYear = new Date().getFullYear();
const pageLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Impact", to: "/impact" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export const Footer = () => {
  return (
    <footer className="bg-secondary/90">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-0 md:flex justify-between items-center mb-12">
        {/* Left column */}
        <div>
          <h2 className="text-3xl text-white font-semibold">
            Building structured, scalable and sustainable businesses.
          </h2>
        </div>
        {/* Middle column */}
        <div className="mt-9 hidden md:block">
          {pageLinks.map((link) => {
            return (
              <ul>
                <li>
                  <Link
                    key={link.label}
                    to={link.to}
                    className="  text-lg  text-white "
                  >
                    {link.label}
                  </Link>
                </li>
              </ul>
            );
          })}
        </div>
        {/* Right column */}
        <div className="p-2 mt-5">
          {/*  Contact*/}
          <h4 className="text-lg font-semibold mb-4 text-white">Contact</h4>

          <p className="text-gray-400 mb-2">Email: info@example.com</p>

          <p className="text-gray-400 mb-4">Phone: +234 XXX XXX XXXX</p>

          {/* Social Icons */}
          <div className="flex gap-3 text-xl text-white">
            <FaFacebook />
            <FaLinkedin />
            <FiInstagram />
            <IoLogoTwitter />
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className=" py-1 text-white  max-w-7xl mx-auto justify-start">
        © {currentYear} Obafemi Samson Ogunyoye. All Rights Reserved.
      </div>
    </footer>
  );
};
