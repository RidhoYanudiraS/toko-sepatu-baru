import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, Heart, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";

import { useAuth } from "../hooks/use-auth";
import { useCart } from "../hooks/use-cart";
import { useToast } from "../hooks/use-toast";
import { useWishlist } from "../contexts/WishlistContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, profile, signOut, loading } = useAuth();
  const { totalItems, isLoaded } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const { toast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Handle sign out
  const handleSignOut = async () => {
    try {
      const { error } = await signOut();
      if (error) throw error;

      navigate("/");
      toast({
        title: "Logged Out",
        description: "You have been logged out successfully.",
      });
    } catch (error) {
      console.error("Logout error:", error);
      toast({
        title: "Error",
        description: "Failed to log out. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Function to determine if link is active
  const isActive = (path: string) => {
    return location.pathname === path
      ? "text-yellow-500 font-semibold"
      : "text-gray-700 hover:text-yellow-500";
  };

  // Navigation links
  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/products", label: "Products" },
    { path: "/faq", label: "FAQ" },
    { path: "/about", label: "About" },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center space-x-3">
              <img
                src="https://res.cloudinary.com/dc32zhlzl/image/upload/v1759807742/ChatGPT_Image_Oct_2_2025_01_49_43_PM_vceumk.png"
                alt="EliteStep Logo"
                className="h-12 w-12 object-contain hover:scale-105 transition-transform duration-200"
              />
              <span className="text-2xl font-bold text-gray-900">
                EliteStep
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-medium transition-colors ${isActive(link.path)}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Wishlist + Cart */}
            {!loading && profile?.role === "customer" && (
              <>
                <Link to="/wishlist" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Heart className="h-6 w-6 text-gray-700" />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {wishlistCount > 99 ? "99+" : wishlistCount}
                    </span>
                  )}
                </Link>
                <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <ShoppingCart className="h-6 w-6 text-gray-700" />
                  {isLoaded && totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {totalItems > 99 ? "99+" : totalItems}
                    </span>
                  )}
                </Link>
              </>
            )}

            {/* Auth Section */}
            {loading ? (
              <div className="flex items-center space-x-2">
                <div className="h-8 w-20 bg-gray-200 animate-pulse rounded"></div>
              </div>
            ) : user && profile ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center focus:outline-none">
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile.full_name)}&background=0D8ABC&color=fff`}
                      alt={profile.full_name}
                      className="h-9 w-9 rounded-full border border-gray-200"
                    />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuLabel>
                    {profile.full_name}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {!loading && profile?.role === "admin" && (
                  <DropdownMenuItem asChild>
                    <Link to="/admin" className="w-full text-gray-700">
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  )}
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="w-full text-gray-700">
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  {!loading && profile?.role === "customer" && (
                    <>
                      <DropdownMenuItem asChild>
                        <Link to="/wishlist" className="w-full text-gray-700">
                          My Wishlist
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/my-orders" className="w-full text-gray-700">
                          My Orders
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuItem
                    onClick={handleSignOut}
                    className="text-red-600 focus:text-red-600"
                  >
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Register</Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Wishlist + Cart buttons for mobile - only for customers */}
            {!loading && profile?.role === "customer" && (
              <>
                <Link to="/wishlist" className="relative p-2">
                  <Heart className="h-6 w-6 text-gray-700" />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {wishlistCount > 99 ? "99+" : wishlistCount}
                    </span>
                  )}
                </Link>
                <Link to="/cart" className="relative p-2">
                  <ShoppingCart className="h-6 w-6 text-gray-700" />
                  {isLoaded && totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {totalItems > 99 ? "99+" : totalItems}
                    </span>
                  )}
                </Link>
              </>
            )}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-gray-900 focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isActive(link.path)}`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Admin link - mobile */}
              {!loading && profile?.role === "admin" && (
                <Link
                  to="/admin"
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isActive("/admin")}`}
                >
                  Admin Panel
                </Link>
              )}

              {/* Auth Section - Mobile */}
              <div className="pt-4 pb-2 border-t border-gray-200 mt-2">
                {loading ? (
                  <div className="px-3 py-2">
                    <div className="h-8 bg-gray-200 animate-pulse rounded"></div>
                  </div>
                ) : user && profile ? (
                  <div className="px-3 space-y-3">
                    <p className="text-sm text-gray-700 font-medium">
                      Hi, {profile.full_name}
                    </p>
                    <div className="space-y-2">
                      <Link to="/profile" className="block">
                        <Button variant="outline" size="sm" className="w-full">
                          Profile
                        </Button>
                      </Link>
                      <Link to="/wishlist" className="block">
                        <Button variant="outline" size="sm" className="w-full">
                          My Wishlist
                        </Button>
                      </Link>
                      <Link to="/my-orders" className="block">
                        <Button variant="outline" size="sm" className="w-full">
                          My Orders
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleSignOut}
                        className="w-full hover:bg-red-50 hover:text-red-600 hover:border-red-300"
                      >
                        Logout
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="px-3 space-y-2">
                    <Link to="/login" className="block">
                      <Button variant="outline" size="sm" className="w-full">
                        Login
                      </Button>
                    </Link>
                    <Link to="/register" className="block">
                      <Button size="sm" className="w-full">
                        Register
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}