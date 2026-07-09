import type React from "react";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Phone, Mail, Save, ChevronLeft, Shield, ShoppingBag, Heart, CheckCircle2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

export default function ProfilePage() {
  const { user, profile, updateProfile, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState({ full_name: "", phone: "", email: "" });
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData({ full_name: profile.full_name || "", phone: profile.phone || "", email: profile.email || "" });
    }
  }, [profile]);

  useEffect(() => {
    if (profile) {
      const changed =
        formData.full_name !== (profile.full_name || "") ||
        formData.phone !== (profile.phone || "");
      setHasChanges(changed);
    }
  }, [formData, profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.full_name.trim())
      return toast({ title: "Validasi Error", description: "Nama lengkap wajib diisi", variant: "destructive" });

    if (formData.phone.trim()) {
      const phoneRegex = /^(\+62|62|0)[0-9]{9,13}$/;
      if (!phoneRegex.test(formData.phone.replace(/\s+/g, "")))
        return toast({ title: "Validasi Error", description: "Masukkan nomor HP Indonesia yang valid", variant: "destructive" });
    }

    setSaving(true);
    try {
      const { error } = await updateProfile({ full_name: formData.full_name.trim(), phone: formData.phone.trim() || "" });
      if (error) {
        toast({ title: "Gagal Update", description: error.message || "Tidak bisa update profil. Coba lagi.", variant: "destructive" });
      } else {
        toast({ title: "Profil Diperbarui", description: "Perubahan berhasil disimpan." });
        setHasChanges(false);
      }
    } catch (error) {
      console.error("Profile update error:", error);
      toast({ title: "Error", description: "Terjadi kesalahan saat memperbarui profil.", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (profile) {
      setFormData({ full_name: profile.full_name || "", phone: profile.phone || "", email: profile.email || "" });
      setHasChanges(false);
    }
  };

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  // ── Loading ──────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-2 border-gray-200 border-t-gray-900 animate-spin" />
          <p className="text-sm text-gray-400">Memuat profil...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    navigate("/login");
    return null;
  }

  const initials = profile.full_name?.charAt(0).toUpperCase() || "U";

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ─── Dark hero header ─────────────────────────────────────────────── */}
      <div className="bg-gray-950">
        {/* Back link */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Kembali
          </button>
        </div>

        {/* Avatar + info row */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-2xl bg-amber-500 flex items-center justify-center shrink-0">
              <span className="text-3xl font-bold text-gray-900">{initials}</span>
            </div>

            <div className="text-center sm:text-left">
              <h1 className="text-2xl font-bold text-white">{profile.full_name}</h1>
              <p className="text-gray-400 text-sm mt-0.5">{profile.email}</p>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
                  ${profile.role === "admin" ? "bg-amber-500/20 text-amber-400" : "bg-white/10 text-gray-300"}`}>
                  <Shield className="h-3 w-3" />
                  {profile.role === "admin" ? "Administrator" : "Member"}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold
                  ${profile.is_active ? "bg-green-500/15 text-green-400" : "bg-red-500/15 text-red-400"}`}>
                  {profile.is_active ? "Aktif" : "Nonaktif"}
                </span>
              </div>
            </div>

            {/* Member since — push to right on desktop */}
            <div className="sm:ml-auto text-center sm:text-right">
              <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Member sejak</p>
              <p className="text-white font-medium text-sm mt-1">{formatDate(profile.created_at)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Main content ─────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >

          {/* ── Left: quick links ──────────────────────────────────────── */}
          <motion.div variants={fadeInUp} className="space-y-4">

            {/* Quick nav */}
            {profile.role === "customer" && (
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 px-5 pt-5 pb-3">
                  Akun Saya
                </p>
                {[
                  { to: "/my-orders", icon: ShoppingBag, label: "Pesanan Saya" },
                  { to: "/wishlist", icon: Heart, label: "Wishlist" },
                ].map(({ to, icon: Icon, label }) => (
                  <Link
                    key={to}
                    to={to}
                    className="flex items-center gap-3 px-5 py-3.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors border-t border-gray-50"
                  >
                    <Icon className="h-4 w-4 text-gray-400" />
                    {label}
                  </Link>
                ))}
              </div>
            )}

            {/* Security note */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="h-4 w-4 text-gray-400" />
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Keamanan</p>
              </div>
              <ul className="space-y-2 text-xs text-gray-500">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-400 mt-0.5 shrink-0" />
                  Data kamu terenkripsi dan aman
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-400 mt-0.5 shrink-0" />
                  Kami tidak pernah membagikan datamu
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-400 mt-0.5 shrink-0" />
                  Hubungi admin untuk ganti email
                </li>
              </ul>
            </div>

            {/* Tip box */}
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-2">Tips</p>
              <p className="text-xs text-amber-800 leading-relaxed">
                Lengkapi nomor HP kamu agar checkout lebih cepat — nomor akan otomatis terisi saat kamu memesan.
              </p>
            </div>
          </motion.div>

          {/* ── Right: edit form ──────────────────────────────────────── */}
          <motion.div variants={fadeInUp} className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100">
              <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-2.5">
                <User className="h-5 w-5 text-gray-400" />
                <h2 className="font-semibold text-gray-900">Informasi Profil</h2>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">

                {/* Email (read-only) */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-gray-400 mb-1.5">
                    Alamat Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 pointer-events-none" />
                    <Input
                      value={formData.email}
                      disabled
                      className="pl-10 h-11 rounded-xl border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1.5">
                    <Shield className="h-3 w-3" />
                    Email tidak bisa diubah demi keamanan akun
                  </p>
                </div>

                {/* Full name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                    Nama Lengkap <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 pointer-events-none" />
                    <Input
                      value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      placeholder="Nama kamu"
                      className="pl-10 h-11 rounded-xl border-gray-200 focus-visible:ring-amber-500"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
                    Nomor HP
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 pointer-events-none" />
                    <Input
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="08xxxxxxxxxx"
                      className="pl-10 h-11 rounded-xl border-gray-200 focus-visible:ring-amber-500"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5">Format: 08xxxxxxxxxx atau +62xxxxxxxxxx</p>
                </div>

                {/* Unsaved changes banner */}
                {hasChanges && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2.5 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3"
                  >
                    <AlertCircle className="h-4 w-4 text-amber-500 shrink-0" />
                    <p className="text-xs font-medium text-amber-800">Ada perubahan yang belum disimpan</p>
                  </motion.div>
                )}

                {/* Action buttons */}
                <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancel}
                    disabled={!hasChanges || saving}
                    className="rounded-full border-gray-200 text-gray-600 hover:text-gray-900"
                  >
                    Batal
                  </Button>
                  <Button
                    type="submit"
                    disabled={!hasChanges || saving}
                    className="bg-gray-900 hover:bg-gray-700 text-white rounded-full px-6 gap-2 disabled:opacity-40"
                  >
                    {saving ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Menyimpan...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4" />
                        Simpan Perubahan
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
}
