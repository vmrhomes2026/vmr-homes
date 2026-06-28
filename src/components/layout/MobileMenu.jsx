import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
  FaTimes,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";

const menuItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Gallery", path: "/gallery" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Contact", path: "/contact" },
];

export default function MobileMenu({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.aside
            className="fixed top-0 right-0 z-50 h-full w-80 max-w-[85%] bg-white shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b px-6 py-5">
              <div className="flex items-center gap-3">
                <img
                  src="/logo/vmr-logo.jpeg"
                  alt="VMR Homes"
                  className="h-12 w-auto"
                />

                <div>
                  <h2 className="text-lg font-bold text-primary">
                    VMR Homes
                  </h2>

                  <p className="text-xs text-gray-500">
                    Crafted with Vision
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="rounded-full p-2 transition hover:bg-gray-100"
              >
                <FaTimes size={22} />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col p-6">
              {menuItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-lg transition ${
                      isActive
                        ? "bg-primary text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </nav>

            {/* Footer Actions */}
            <div className="absolute bottom-8 left-6 right-6 space-y-4">
              <a
                href="tel:+919000318389"
                className="flex items-center justify-center gap-3 rounded-full bg-primary px-6 py-3 text-white transition hover:opacity-90"
              >
                <FaPhoneAlt />
                Call Now
              </a>

              <a
                href="https://wa.me/919000318389"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 rounded-full bg-green-600 px-6 py-3 text-white transition hover:opacity-90"
              >
                <FaWhatsapp />
                WhatsApp
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
