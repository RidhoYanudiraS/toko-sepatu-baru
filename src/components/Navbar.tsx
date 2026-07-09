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
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, profile, signOut, loading } = useAuth();
  const { totalItems, isLoaded } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const { toast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSignOut = async () => {
    try {
      const { error } = await signOut();
      if (error) throw error;
      navigate("/");
      toast({ title: "Logged Out", description: "You have been logged out successfully." });
    } catch {
      toast({ title: "Error", description: "Failed to log out. Please try again.", variant: "destructive" });
    }
  };

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/products", label: "Products" },
    { path: "/faq", label: "FAQ" },
    { path: "/about", label: "About" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300
        ${isScrolled
          ? "bg-white/95 backdrop-blur-xl shadow-md"
          : "bg-white shadow-sm"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3">
              <img
                src="https://res.cloudinary.com/dc32zhlzl/image/upload/v1759807742/ChatGPT_Image_Oct_2_2025_01_49_43_PM_vceumk.png"
                alt="EliteStep Logo"
                className="h-11 w-11 object-contain transition-transform duration-200 hover:scale-105"
              />
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Elite<span className="text-amber-400">Step</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-lg
                  ${isActive(link.path)
                    ? "text-gray-900"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                  }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-amber-400 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Right side — Desktop */}
          <div className="hidden md:flex items-center gap-2">
            {!loading && profile?.role === "customer" && (
              <>
                <Link
                  to="/wishlist"
                  className="relative p-2.5 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-full transition-colors"
                >
                  <Heart className="h-5 w-5" />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                      {wishlistCount > 99 ? "99+" : wishlistCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/cart"
                  className="relative p-2.5 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-full transition-colors"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {isLoaded && totalItems > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                      {totalItems > 99 ? "99+" : totalItems}
                    </span>
                  )}
                </Link>
              </>
            )}

            {loading ? (
              <div className="h-9 w-9 bg-gray-200 animate-pulse rounded-full" />
            ) : user && profile ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-full">
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile.full_name)}&background=111827&color=F59E0B&bold=true`}
                      alt={profile.full_name}
                      className="h-9 w-9 rounded-full border-2 border-gray-200 hover:border-amber-400 transition-colors"
                    />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuLabel className="font-semibold">
                    {profile.full_name}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {profile?.role === "admin" && (
                    <DropdownMenuItem asChild>
                      <Link to="/admin" className="w-full">Dashboard</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="w-full">Profile</Link>
                  </DropdownMenuItem>
                  {profile?.role === "customer" && (
                    <>
                      <DropdownMenuItem asChild>
                        <Link to="/wishlist" className="w-full">My Wishlist</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/my-orders" className="w-full">My Orders</Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="text-red-600 focus:text-red-600">
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="text-gray-700">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm" className="bg-gray-900 hover:bg-gray-700 text-white rounded-full px-5">
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile — right side */}
          <div className="md:hidden flex items-center gap-1">
            {!loading && profile?.role === "customer" && (
              <>
                <Link to="/wishlist" className="relative p-2.5">
                  <Heart className="h-5 w-5 text-gray-700" />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                      {wishlistCount > 99 ? "99+" : wishlistCount}
                    </span>
                  )}
                </Link>
                <Link to="/cart" className="relative p-2.5">
                  <ShoppingCart className="h-5 w-5 text-gray-700" />
                  {isLoaded && totalItems > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                      {totalItems > 99 ? "99+" : totalItems}
                    </span>
                  )}
                </Link>
              </>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 text-gray-700 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-100 pb-4 pt-2">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-colors
                    ${isActive(link.path)
                      ? "bg-gray-900 text-white"
                      : "text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
              {!loading && profile?.role === "admin" && (
                <Link
                  to="/admin"
                  className={`flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-colors
                    ${isActive("/admin") ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-50"}`}
                >
                  Admin Panel
                </Link>
              )}
            </div>

            <div className="mt-3 pt-3 border-t border-gray-100">
              {loading ? (
                <div className="px-4 py-2">
                  <div className="h-8 bg-gray-200 animate-pulse rounded-xl" />
                </div>
              ) : user && profile ? (
                <div className="px-4 space-y-2">
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest mb-3">
                    Hi, {profile.full_name}
                  </p>
                  <Link to="/profile" className="block">
                    <Button variant="outline" size="sm" className="w-full rounded-xl">Profile</Button>
                  </Link>
                  {profile?.role === "customer" && (
                    <>
                      <Link to="/wishlist" className="block">
                        <Button variant="outline" size="sm" className="w-full rounded-xl">My Wishlist</Button>
                      </Link>
                      <Link to="/my-orders" className="block">
                        <Button variant="outline" size="sm" className="w-full rounded-xl">My Orders</Button>
                      </Link>
                    </>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSignOut}
                    className="w-full rounded-xl border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
                  >
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="px-4 space-y-2">
                  <Link to="/login" className="block">
                    <Button variant="outline" size="sm" className="w-full rounded-xl">Login</Button>
                  </Link>
                  <Link to="/register" className="block">
                    <Button size="sm" className="w-full rounded-xl bg-gray-900 hover:bg-gray-700 text-white">
                      Register
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
