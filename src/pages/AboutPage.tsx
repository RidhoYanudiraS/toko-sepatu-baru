import { Target, Compass, Truck, Shield, Headphones, Award, Users, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";

// Animation variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }
  }
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white py-20 overflow-hidden">
        <motion.div 
          className="absolute inset-0 opacity-10"
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 
              className="text-4xl md:text-5xl font-bold mb-6"
              variants={fadeInUp}
            >
              About <span className="text-yellow-500">ELITESTEP</span>
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-300 max-w-3xl mx-auto"
              variants={fadeInUp}
            >
              Lebih dari sekadar toko sepatu, kami adalah destinasi untuk setiap sneakerhead dan pecinta fashion
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Main About Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
        {/* Decorative elements */}
        <motion.div 
          className="absolute top-0 right-0 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        />

        <div className="max-w-6xl mx-auto px-4 relative">
          {/* Logo Section */}
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div 
              className="inline-flex flex-col items-center gap-4 mb-6"
              variants={scaleIn}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                src="https://res.cloudinary.com/dc32zhlzl/image/upload/v1759807742/ChatGPT_Image_Oct_2_2025_01_49_43_PM_vceumk.png"
                alt="Elitestep Logo"
                className="h-36 w-auto"
              />
              <div className="flex items-center gap-2">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-gray-400"></div>
                <p className="text-xs tracking-[0.3em] text-gray-500 font-semibold uppercase">
                  Premium Footwear
                </p>
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-gray-400"></div>
              </div>
            </motion.div>

            <motion.h2 
              className="text-3xl font-bold text-gray-900 mb-4"
              variants={fadeInUp}
            >
              Siapa Kami?
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6"
              variants={fadeInUp}
            >
              ELITESTEP merupakan usaha yang bergerak di bidang penjualan sepatu.
              Kami menyediakan berbagai pilihan sepatu lokal sampai interlokal dengan
              kualitas pilihan biar kamu selalu tampil percaya diri.
            </motion.p>
            <motion.p 
              className="text-gray-600 max-w-3xl mx-auto leading-relaxed"
              variants={fadeInUp}
            >
              Didirikan dengan passion untuk dunia sneakers dan fashion, kami berkomitmen
              memberikan pengalaman belanja yang tidak hanya mudah, tapi juga menyenangkan.
              Setiap produk yang kami jual telah melalui seleksi ketat untuk memastikan
              kualitas dan keaslian.
            </motion.p>
          </motion.div>

          {/* Vision & Mission Cards */}
          <motion.div 
            className="grid md:grid-cols-2 gap-8 mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            {/* Vision Card */}
            <motion.div 
              className="group"
              variants={scaleIn}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative bg-white rounded-2xl p-8 shadow border border-gray-100">
                <div className="flex items-center gap-4 mb-6">
                  <motion.div 
                    className="bg-blue-100 p-3 rounded-xl shadow-sm"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Target className="h-8 w-8 text-blue-600" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900">Visi</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Jadi tujuan premium buat nemuin dan beli sepatu dengan pengalaman yang
                  menginspirasi. Kami berusaha kasih inovasi terbaik untuk pelanggan dan
                  partner brand, didukung dengan platform yang mudah dan nyaman.
                </p>
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -z-10 transform translate-x-8 -translate-y-8 opacity-50"></div>
              </div>
            </motion.div>

            {/* Mission Card */}
            <motion.div 
              className="group"
              variants={scaleIn}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative bg-white rounded-2xl p-8 shadow border border-gray-100">
                <div className="flex items-center gap-4 mb-6">
                  <motion.div 
                    className="bg-purple-100 p-3 rounded-xl shadow-sm"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Compass className="h-8 w-8 text-purple-600" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900">Misi</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Nyalain jiwa sneakerhead setiap orang yang kami layani. Kita buka akses
                  untuk semua yang suka sepatu, mulai dari olahraga, vintage, sampai
                  lifestyle modern. Kita mau semua orang merasa belong di culture ini.
                </p>
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full -z-10 transform translate-x-8 -translate-y-8 opacity-50"></div>
              </div>
            </motion.div>
          </motion.div>

          {/* Why Choose Us Section */}
          <motion.div 
            className="bg-white rounded-2xl p-8 md:p-12 shadow border border-gray-100"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Kenapa Pilih ELITESTEP?
            </h3>
            <motion.div 
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div className="text-center" variants={scaleIn}>
                <motion.div 
                  className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Award className="h-8 w-8 text-blue-600" />
                </motion.div>
                <h4 className="font-semibold text-gray-900 mb-2">100% Original</h4>
                <p className="text-sm text-gray-600">
                  Semua produk dijamin keasliannya
                </p>
              </motion.div>

              <motion.div className="text-center" variants={scaleIn}>
                <motion.div 
                  className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Zap className="h-8 w-8 text-green-600" />
                </motion.div>
                <h4 className="font-semibold text-gray-900 mb-2">Proses Cepat</h4>
                <p className="text-sm text-gray-600">
                  Order diproses dalam 24 jam
                </p>
              </motion.div>

              <motion.div className="text-center" variants={scaleIn}>
                <motion.div 
                  className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Users className="h-8 w-8 text-purple-600" />
                </motion.div>
                <h4 className="font-semibold text-gray-900 mb-2">Trusted Seller</h4>
                <p className="text-sm text-gray-600">
                  Ribuan customer puas
                </p>
              </motion.div>

              <motion.div className="text-center" variants={scaleIn}>
                <motion.div 
                  className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Shield className="h-8 w-8 text-yellow-600" />
                </motion.div>
                <h4 className="font-semibold text-gray-900 mb-2">Aman & Terpercaya</h4>
                <p className="text-sm text-gray-600">
                  Transaksi dijamin aman
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            className="text-3xl font-bold text-center text-gray-900 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Keunggulan Kami
          </motion.h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.div 
              className="text-center group"
              variants={scaleIn}
            >
              <motion.div 
                className="bg-gradient-to-br from-blue-50 to-blue-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Truck className="h-10 w-10 text-blue-600" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Gratis Ongkir
              </h3>
              <p className="text-gray-600">
                Pengiriman gratis untuk semua pesanan di Indonesia dengan estimasi 1-3 hari kerja
              </p>
            </motion.div>

            <motion.div 
              className="text-center group"
              variants={scaleIn}
            >
              <motion.div 
                className="bg-gradient-to-br from-green-50 to-green-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Shield className="h-10 w-10 text-green-600" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Produk Original
              </h3>
              <p className="text-gray-600">
                Jaminan produk 100% original dari supplier terpercaya dengan sertifikat keaslian
              </p>
            </motion.div>

            <motion.div 
              className="text-center group"
              variants={scaleIn}
            >
              <motion.div 
                className="bg-gradient-to-br from-purple-50 to-purple-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Headphones className="h-10 w-10 text-purple-600" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Layanan 24/7
              </h3>
              <p className="text-gray-600">
                Tim customer service kami siap membantu Anda kapan saja via WhatsApp
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section 
        className="py-16 bg-gray-900 text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Siap Bergabung dengan Komunitas ELITESTEP?
          </motion.h2>
          <motion.p 
            className="text-xl text-blue-100 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Temukan sepatu impianmu dan jadilah bagian dari keluarga sneakerhead Indonesia
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                Jelajahi Koleksi
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/faq"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-gray-900 transition-colors"
              >
                Pelajari Lebih Lanjut
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}