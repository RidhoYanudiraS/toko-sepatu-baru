import type React from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, User, Phone, Mail, Lock, ShoppingBag, Truck, Shield } from "lucide-react";
import { useAuth } from "../hooks/use-auth";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const PERKS = [
  { icon: ShoppingBag, text: "Koleksi sepatu original terlengkap" },
  { icon: Truck, text: "Gratis ongkir ke seluruh Indonesia" },
  { icon: Shield, text: "Garansi keaslian setiap produk" },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const { toast } = useToast();

  const [registerData, setRegisterData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!registerData.fullName.trim())
      return toast({ title: "Nama Diperlukan", description: "Masukkan nama lengkap kamu", variant: "destructive" });
    if (!registerData.email.trim())
      return toast({ title: "Email Diperlukan", description: "Masukkan alamat email kamu", variant: "destructive" });
    if (registerData.password.length < 6)
      return toast({ title: "Password Terlalu Pendek", description: "Password minimal 6 karakter", variant: "destructive" });
    if (registerData.password !== registerData.confirmPassword)
      return toast({ title: "Password Tidak Cocok", description: "Pastikan kedua password sama", variant: "destructive" });

    setLoading(true);
    try {
      const { data: signUpResult, error: signUpError } = await signUp(
        registerData.email,
        registerData.password,
        registerData.fullName,
        registerData.phone || undefined
      );

      if (signUpError) {
        toast({
          title: "Registrasi Gagal",
          description: (signUpError as Error)?.message || "Terjadi kesalahan saat registrasi",
          variant: "destructive",
        });
        return;
      }

      const hasSession = !!signUpResult?.session;
      if (hasSession) {
        toast({ title: "Registrasi Berhasil!", description: "Selamat datang di EliteStep!" });
        navigate("/", { replace: true });
      } else {
        toast({ title: "Registrasi Berhasil!", description: "Cek email kamu untuk konfirmasi akun sebelum login." });
        navigate("/login", { replace: true });
      }
    } catch (error) {
      console.error("Registration error:", error);
      toast({ title: "Error", description: "Terjadi kesalahan saat registrasi", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* ── Left: branding panel ─────────────────────────────────────────── */}
      <div className="hidden lg:flex flex-col justify-between bg-gray-950 px-12 py-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 w-fit">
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
              Bergabung Sekarang
            </p>
            <h2 className="text-4xl font-bold text-white leading-snug mb-8">
              Daftar & nikmati<br />
              <span className="text-amber-400">penawaran eksklusif.</span>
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
      <div className="flex flex-col justify-center bg-white px-6 py-12 sm:px-12 lg:px-16 overflow-y-auto">

        {/* Mobile logo */}
        <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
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
            <h1 className="text-2xl font-bold text-gray-900">Buat akun baru</h1>
            <p className="text-gray-400 text-sm mt-1">Gratis, cepat, dan mudah</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">

            {/* Full name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                Nama Lengkap <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 pointer-events-none" />
                <Input
                  type="text"
                  value={registerData.fullName}
                  onChange={(e) => setRegisterData({ ...registerData, fullName: e.target.value })}
                  placeholder="Nama lengkap kamu"
                  required
                  disabled={loading}
                  className="pl-10 h-11 rounded-xl border-gray-200 focus-visible:ring-amber-500"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                Nomor HP <span className="text-gray-400 font-normal normal-case tracking-normal">(opsional)</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 pointer-events-none" />
                <Input
                  type="tel"
                  value={registerData.phone}
                  onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                  placeholder="08xxxxxxxxxx"
                  disabled={loading}
                  className="pl-10 h-11 rounded-xl border-gray-200 focus-visible:ring-amber-500"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                Email <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 pointer-events-none" />
                <Input
                  type="email"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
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
                Password <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 pointer-events-none" />
                <Input
                  type={showPassword ? "text" : "password"}
                  value={registerData.password}
                  onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  placeholder="Min. 6 karakter"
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

            {/* Confirm password */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                Konfirmasi Password <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 pointer-events-none" />
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  value={registerData.confirmPassword}
                  onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                  placeholder="Ulangi password"
                  required
                  disabled={loading}
                  className="pl-10 pr-10 h-11 rounded-xl border-gray-200 focus-visible:ring-amber-500"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-600 transition-colors"
                  tabIndex={-1}
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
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
                  Membuat akun...
                </span>
              ) : "Buat Akun"}
            </Button>
          </form>

          <div className="mt-6 text-center space-y-3">
            <p className="text-sm text-gray-400">
              Sudah punya akun?{" "}
              <Link to="/login" className="font-semibold text-amber-600 hover:text-amber-500 transition-colors">
                Masuk di sini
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
