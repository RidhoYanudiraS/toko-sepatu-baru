import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Target, Compass, Truck, Shield, Headphones, Award, Users, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-gray-950 overflow-hidden">
        <div className="grid lg:grid-cols-2 min-h-[540px]">

          {/* Left — text */}
          <div className="flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-20 relative z-10">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="max-w-lg"
            >
              <motion.p
                className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-5"
                variants={fadeInUp}
              >
                Tentang Kami
              </motion.p>
              <motion.h1
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
                variants={fadeInUp}
              >
                Lebih dari sekadar
                <br />
                <span className="text-amber-400">toko sepatu</span>
              </motion.h1>
              <motion.p
                className="text-gray-400 text-lg leading-relaxed mb-10"
                variants={fadeInUp}
              >
                ELITESTEP adalah destinasi premium untuk setiap sneakerhead dan
                pecinta fashion yang ingin tampil percaya diri di setiap langkah.
              </motion.p>

              {/* Stats row */}
              <motion.div className="flex gap-10" variants={fadeInUp}>
                {[
                  { num: "500+", label: "Produk" },
                  { num: "50+", label: "Brand" },
                  { num: "1K+", label: "Pelanggan" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl font-bold text-white">{s.num}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Right — image */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1200"
              alt="Premium sneaker"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/20 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* ─── Brand story ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Logo / visual side */}
            <motion.div
              className="flex flex-col items-center lg:items-start gap-6"
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative">
                <div className="w-72 h-72 bg-gray-50 rounded-3xl flex items-center justify-center shadow-xl border border-gray-100">
                  <img
                    src="https://res.cloudinary.com/dc32zhlzl/image/upload/v1759807742/ChatGPT_Image_Oct_2_2025_01_49_43_PM_vceumk.png"
                    alt="EliteStep Logo"
                    className="h-36 w-auto object-contain"
                  />
                </div>
                {/* Decorative blobs */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-100 rounded-full blur-2xl -z-10" />
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-100 rounded-full blur-xl -z-10" />
              </div>

              <div className="flex items-center gap-3">
                <div className="h-px w-10 bg-gray-300" />
                <p className="text-xs tracking-[0.3em] text-gray-400 font-semibold uppercase">
                  Premium Footwear
                </p>
                <div className="h-px w-10 bg-gray-300" />
              </div>
            </motion.div>

            {/* Text side */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.p
                className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-4"
                variants={fadeInUp}
              >
                Siapa Kami
              </motion.p>
              <motion.h2
                className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight"
                variants={fadeInUp}
              >
                Lahir dari kecintaan
                <br />terhadap dunia alas kaki
              </motion.h2>
              <motion.p
                className="text-gray-500 leading-relaxed mb-4"
                variants={fadeInUp}
              >
                ELITESTEP merupakan usaha yang bergerak di bidang penjualan sepatu.
                Kami menyediakan berbagai pilihan sepatu lokal sampai internasional
                dengan kualitas pilihan biar kamu selalu tampil percaya diri.
              </motion.p>
              <motion.p
                className="text-gray-500 leading-relaxed"
                variants={fadeInUp}
              >
                Didirikan dengan passion untuk dunia sneakers dan fashion, kami
                berkomitmen memberikan pengalaman belanja yang tidak hanya mudah,
                tapi juga menyenangkan. Setiap produk yang kami jual telah melalui
                seleksi ketat untuk memastikan kualitas dan keaslian.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Visi & Misi ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p
              className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-3"
              variants={fadeInUp}
            >
              Values
            </motion.p>
            <motion.h2
              className="text-3xl sm:text-4xl font-bold text-white"
              variants={fadeInUp}
            >
              Visi & Misi Kami
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            {[
              {
                icon: <Target className="h-6 w-6 text-amber-500" />,
                num: "01",
                title: "Visi",
                text: "Jadi destinasi premium buat nemuin dan beli sepatu dengan pengalaman yang menginspirasi — didukung platform yang mudah, nyaman, dan inovatif untuk pelanggan dan partner brand.",
              },
              {
                icon: <Compass className="h-6 w-6 text-amber-500" />,
                num: "02",
                title: "Misi",
                text: "Nyalain jiwa sneakerhead setiap orang yang kami layani. Kita buka akses untuk semua yang suka sepatu — dari olahraga, vintage, sampai lifestyle modern. Kita mau semua orang merasa belong di culture ini.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                className="group relative bg-gray-900 rounded-2xl p-8 overflow-hidden hover:bg-gray-800 transition-colors duration-300"
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <span className="absolute top-6 right-8 text-7xl font-black text-white/[0.04] leading-none select-none">
                  {item.num}
                </span>
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{item.text}</p>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Keunggulan ───────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p
              className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-3"
              variants={fadeInUp}
            >
              Kenapa Kami
            </motion.p>
            <motion.h2
              className="text-3xl sm:text-4xl font-bold text-gray-900"
              variants={fadeInUp}
            >
              Keunggulan EliteStep
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            {[
              {
                icon: <Award className="h-6 w-6 text-amber-500" />,
                num: "01",
                title: "100% Original",
                desc: "Semua produk dijamin keasliannya dari supplier terpercaya.",
              },
              {
                icon: <Zap className="h-6 w-6 text-amber-500" />,
                num: "02",
                title: "Proses Cepat",
                desc: "Order diproses dalam 24 jam, dikirim hari yang sama.",
              },
              {
                icon: <Users className="h-6 w-6 text-amber-500" />,
                num: "03",
                title: "Trusted Seller",
                desc: "Lebih dari 1.000+ pelanggan puas mempercayai kami.",
              },
              {
                icon: <Shield className="h-6 w-6 text-amber-500" />,
                num: "04",
                title: "Aman & Terpercaya",
                desc: "Transaksi aman dan terenkripsi, garansi pengembalian.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                className="group bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:border-amber-200 hover:bg-amber-50/30 transition-all duration-300"
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <span className="text-xs font-bold text-gray-300 font-mono mb-4 block">
                  {item.num}
                </span>
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center mb-4 group-hover:border-amber-200 group-hover:bg-amber-50 transition-all duration-300">
                  {item.icon}
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Keunggulan layanan ───────────────────────────────────────────── */}
      <section className="py-16 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-800 rounded-2xl overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            {[
              {
                icon: <Truck className="h-7 w-7 text-amber-400" />,
                title: "Gratis Ongkir",
                desc: "Pengiriman gratis ke seluruh Indonesia, tanpa minimum pembelian.",
              },
              {
                icon: <Shield className="h-7 w-7 text-amber-400" />,
                title: "Produk Original",
                desc: "Setiap produk dilengkapi sertifikat keaslian dari supplier resmi.",
              },
              {
                icon: <Headphones className="h-7 w-7 text-amber-400" />,
                title: "Layanan 24/7",
                desc: "Tim CS kami siap membantu kapan saja via WhatsApp.",
              },
            ].map((f) => (
              <motion.div
                key={f.title}
                className="bg-gray-900 px-8 py-10 flex flex-col gap-4 hover:bg-gray-800 transition-colors duration-300"
                variants={fadeInUp}
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">{f.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p
              className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-4"
              variants={fadeInUp}
            >
              Gabung Sekarang
            </motion.p>
            <motion.h2
              className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
              variants={fadeInUp}
            >
              Siap bergabung dengan
              <br />komunitas EliteStep?
            </motion.h2>
            <motion.p
              className="text-gray-500 mb-10 leading-relaxed"
              variants={fadeInUp}
            >
              Temukan sepatu impianmu dan jadilah bagian dari keluarga
              sneakerhead Indonesia.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-3 justify-center"
              variants={fadeInUp}
            >
              <Link to="/products">
                <Button
                  size="lg"
                  className="bg-gray-900 hover:bg-gray-700 text-white rounded-full px-10 gap-2 transition-all duration-200"
                >
                  Jelajahi Koleksi
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/faq">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-200 text-gray-700 hover:border-gray-900 hover:bg-gray-50 rounded-full px-10"
                >
                  Lihat FAQ
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
