import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { FaPhoneAlt } from "react-icons/fa";
import { motion } from "framer-motion";

import Button from "../common/Button";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Gallery", path: "/gallery" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-lg py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-4">
          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center gap-3"
          >
            <img
              src="/logo/vmr-logo.jpeg"
              alt="VMR Homes"
              className="h-14 w-auto"
            />

            <div className="hidden sm:block">
              <h2
                className={`text-xl font-bold ${
                  isScrolled
                    ? "text-primary"
                    : "text-white"
                }`}
              >
                VMR Homes
              </h2>

              <p
                className={`text-xs ${
                  isScrolled
                    ? "text-gray-600"
                    : "text-gray-200"
                }`}
              >
                Crafted with Vision
              </p>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `font-medium transition ${
                    isActive
                      ? "text-primary"
                      : isScrolled
                      ? "text-gray-700 hover:text-primary"
                      : "text-white hover:text-yellow-300"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Call Button */}
          <div className="hidden lg:block">
            <Button
              href="tel:+919000318389"
              icon={<FaPhoneAlt />}
            >
              Call Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden ${
              isScrolled
                ? "text-gray-800"
                : "text-white"
            }`}
            onClick={() => setIsOpen(true)}
          >
            <HiOutlineMenuAlt3 size={34} />
          </button>
        </div>
      </motion.header>

      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
