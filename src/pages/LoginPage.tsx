import type React from "react";
import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, ShoppingBag, Truck, Shield } from "lucide-react";
import { useAuth } from "../hooks/use-auth";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useToast } from "../hooks/use-toast";
import { motion } from "framer-motion";

const PERKS = [
  { icon: ShoppingBag, text: "Koleksi sepatu original terlengkap" },
  { icon: Truck, text: "Gratis ongkir ke seluruh Indonesia" },
  { icon: Shield, text: "Garansi keaslian setiap produk" },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, user, profile, loading: authLoading } = useAuth();
  const { toast } = useToast();

  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const from = location.state?.from?.pathname || "/";

  useEffect(() => {
    if (!authLoading && user && profile) {
      navigate(profile.role === "admin" ? "/admin" : from, { replace: true });
    }
  }, [user, profile, authLoading, navigate, from]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await signIn(loginData.email, loginData.password);
      if (error) {
        toast({ title: "Login Gagal", description: error.message || "Email atau password salah", variant: "destructive" });
        setLoading(false);
        return;
      }
      await new Promise((r) => setTimeout(r, 500));
      toast({ title: "Login Berhasil", description: "Selamat datang kembali!" });
    } catch (error) {
      console.error("Login error:", error);
      toast({ title: "Error", description: "Terjadi kesalahan saat login.", variant: "destructive" });
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="h-10 w-10 rounded-full border-2 border-gray-200 border-t-gray-900 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* ── Left: branding panel ─────────────────────────────────────────── */}
      <div className="hidden lg:flex flex-col justify-between bg-gray-950 px-12 py-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group w-fit">
          <img
            src="https://res.cloudinary.com/dc32zhlzl/image/upload/v1759807742/ChatGPT_Image_Oct_2_2025_01_49_43_PM_vceumk.png"
            alt="EliteStep"
            className="h-10 w-10 object-contain"
          />
          <span className="text-xl font-bold text-white">
            Elite<span className="text-amber-400">Step</span>
          </span>
        </Link>

        {/* Center content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-4">
              Welcome Back
            </p>
            <h2 className="text-4xl font-bold text-white leading-snug mb-8">
              Koleksi terbaik,<br />
              <span className="text-amber-400">harga terjangkau.</span>
            </h2>
            <div className="space-y-4">
              {PERKS.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                    <Icon className="h-4 w-4 text-amber-400" />
                  </div>
                  <span className="text-gray-300 text-sm">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <p className="text-xs text-gray-600">© {new Date().getFullYear()} EliteStep. All rights reserved.</p>
      </div>

      {/* ── Right: form panel ────────────────────────────────────────────── */}
      <div className="flex flex-col justify-center bg-white px-6 py-12 sm:px-12 lg:px-16">

        {/* Mobile logo */}
        <Link to="/" className="flex items-center gap-2 mb-10 lg:hidden">
          <img
            src="https://res.cloudinary.com/dc32zhlzl/image/upload/v1759807742/ChatGPT_Image_Oct_2_2025_01_49_43_PM_vceumk.png"
            alt="EliteStep"
            className="h-8 w-8 object-contain"
          />
          <span className="text-lg font-bold text-gray-900">
            Elite<span className="text-amber-400">Step</span>
          </span>
        </Link>

        <motion.div
          className="max-w-sm w-full mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Masuk ke akun</h1>
            <p className="text-gray-400 text-sm mt-1">Selamat datang kembali di EliteStep</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 pointer-events-none" />
                <Input
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  placeholder="kamu@email.com"
                  required
                  disabled={loading}
                  className="pl-10 h-11 rounded-xl border-gray-200 focus-visible:ring-amber-500"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 pointer-events-none" />
                <Input
                  type={showPassword ? "text" : "password"}
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  placeholder="Password kamu"
                  required
                  disabled={loading}
                  className="pl-10 pr-10 h-11 rounded-xl border-gray-200 focus-visible:ring-amber-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-600 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-gray-900 hover:bg-gray-700 text-white rounded-full font-semibold mt-2 transition-all duration-200 disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Masuk...
                </span>
              ) : "Masuk"}
            </Button>
          </form>

          <div className="mt-6 text-center space-y-3">
            <p className="text-sm text-gray-400">
              Belum punya akun?{" "}
              <Link to="/register" className="font-semibold text-amber-600 hover:text-amber-500 transition-colors">
                Daftar sekarang
              </Link>
            </p>
            <Link to="/" className="block text-xs text-gray-400 hover:text-gray-600 transition-colors">
              ← Kembali ke beranda
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
