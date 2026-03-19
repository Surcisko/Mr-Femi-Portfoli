import { Link } from "react-router-dom";
import { useState } from "react";

export const Navbar = () => {
  const [active, setActive] = useState("home");

  const navLinks = [
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Impact", to: "/impact" },
    { label: "Blog", to: "/blog" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <nav className="fixed w-full bg-primary/40 backdrop-blur-md md:py-5 border-b-2 border-secondary top-0 z-10">
      <header className="flex justify-between items-center text-btnColor/90 w-full max-w-7xl mx-auto px-3 md:px-0">
        <a href="/" className="text-xl md:text-[24px] xl:text-3x font-bold">
          OBAFEMI
        </a>
        <div className="flex space-x-6 ">
          {navLinks.map((nav) => (
            <Link
              key={nav.label}
              to={nav.to}
              className={`font-medium ${
                active === nav.label
                  ? "text-amber-300  font-semibold hover:text-amber-200/40"
                  : " text-btnColor/90 hover:text-amber-200/40"
              }`}
              onClick={() => setActive(nav.label)}
            >
              {nav.label}
            </Link>
          ))}
        </div>
      </header>
    </nav>
  );
};
