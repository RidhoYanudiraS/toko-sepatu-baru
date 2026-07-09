import { Link } from "react-router-dom";
import { Instagram, MessageCircle, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img
                src="https://res.cloudinary.com/dc32zhlzl/image/upload/v1759807742/ChatGPT_Image_Oct_2_2025_01_49_43_PM_vceumk.png"
                alt="EliteStep"
                className="h-10 w-10 object-contain"
              />
              <span className="text-xl font-bold text-white">
                Elite<span className="text-amber-500">Step</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Toko sepatu premium dengan koleksi lokal dan internasional. Kualitas original,
              pengalaman belanja yang menyenangkan.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amber-500 hover:text-gray-900 transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amber-500 hover:text-gray-900 transition-all duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="mailto:hello@elitestep.com"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amber-500 hover:text-gray-900 transition-all duration-200"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              Navigasi
            </p>
            <ul className="space-y-3 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/products", label: "Products" },
                { to: "/about", label: "About" },
                { to: "/faq", label: "FAQ" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer */}
          <div>
            <p className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              Akun
            </p>
            <ul className="space-y-3 text-sm">
              {[
                { to: "/login", label: "Login" },
                { to: "/register", label: "Daftar" },
                { to: "/profile", label: "Profile" },
                { to: "/my-orders", label: "Pesanan Saya" },
                { to: "/wishlist", label: "Wishlist" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider + bottom */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs">
            &copy; {year} EliteStep. All rights reserved.
          </p>
          <p className="text-xs">
            Made with <span className="text-amber-500">♥</span> in Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
