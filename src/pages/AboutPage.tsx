import { Target, Compass, Truck, Shield, Headphones, Award, Users, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white py-20">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-yellow-500">ELITESTEP</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Lebih dari sekadar toko sepatu, kami adalah destinasi untuk setiap sneakerhead dan pecinta fashion
            </p>
          </div>
        </div>
      </section>

      {/* Main About Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

        <div className="max-w-6xl mx-auto px-4 relative">
          {/* Logo Section */}
          <div className="text-center mb-16">
            <div className="inline-flex flex-col items-center gap-4 mb-6">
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
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Siapa Kami?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6">
              ELITESTEP merupakan usaha yang bergerak di bidang penjualan sepatu.
              Kami menyediakan berbagai pilihan sepatu lokal sampai interlokal dengan
              kualitas pilihan biar kamu selalu tampil percaya diri.
            </p>
            <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Didirikan dengan passion untuk dunia sneakers dan fashion, kami berkomitmen
              memberikan pengalaman belanja yang tidak hanya mudah, tapi juga menyenangkan.
              Setiap produk yang kami jual telah melalui seleksi ketat untuk memastikan
              kualitas dan keaslian.
            </p>
          </div>

          {/* Vision & Mission Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Vision Card */}
            <div className="group">
              <div className="relative bg-white rounded-2xl p-8 shadow border border-gray-100 transform transition-all group-hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-blue-100 p-3 rounded-xl shadow-sm">
                    <Target className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Visi</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Jadi tujuan premium buat nemuin dan beli sepatu dengan pengalaman yang
                  menginspirasi. Kami berusaha kasih inovasi terbaik untuk pelanggan dan
                  partner brand, didukung dengan platform yang mudah dan nyaman.
                </p>
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -z-10 transform translate-x-8 -translate-y-8 opacity-50"></div>
              </div>
            </div>

            {/* Mission Card */}
            <div className="group relative">
              <div className="relative bg-white rounded-2xl p-8 shadow border border-gray-100 transform transition-all group-hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-purple-100 p-3 rounded-xl shadow-sm">
                    <Compass className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Misi</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Nyalain jiwa sneakerhead setiap orang yang kami layani. Kita buka akses
                  untuk semua yang suka sepatu, mulai dari olahraga, vintage, sampai
                  lifestyle modern. Kita mau semua orang merasa belong di culture ini.
                </p>
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full -z-10 transform translate-x-8 -translate-y-8 opacity-50"></div>
              </div>
            </div>
          </div>

          {/* Why Choose Us Section */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Kenapa Pilih ELITESTEP?
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">100% Original</h4>
                <p className="text-sm text-gray-600">
                  Semua produk dijamin keasliannya
                </p>
              </div>

              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Proses Cepat</h4>
                <p className="text-sm text-gray-600">
                  Order diproses dalam 24 jam
                </p>
              </div>

              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Trusted Seller</h4>
                <p className="text-sm text-gray-600">
                  Ribuan customer puas
                </p>
              </div>

              <div className="text-center">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-yellow-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Aman & Terpercaya</h4>
                <p className="text-sm text-gray-600">
                  Transaksi dijamin aman
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Keunggulan Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 transform transition-transform group-hover:scale-110">
                <Truck className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Gratis Ongkir
              </h3>
              <p className="text-gray-600">
                Pengiriman gratis untuk semua pesanan di Indonesia dengan estimasi 1-3 hari kerja
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-br from-green-50 to-green-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 transform transition-transform group-hover:scale-110">
                <Shield className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Produk Original
              </h3>
              <p className="text-gray-600">
                Jaminan produk 100% original dari supplier terpercaya dengan sertifikat keaslian
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 transform transition-transform group-hover:scale-110">
                <Headphones className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Layanan 24/7
              </h3>
              <p className="text-gray-600">
                Tim customer service kami siap membantu Anda kapan saja via WhatsApp
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Siap Bergabung dengan Komunitas ELITESTEP?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Temukan sepatu impianmu dan jadilah bagian dari keluarga sneakerhead Indonesia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Jelajahi Koleksi
            </Link>
            <Link
              to="/faq"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-gray-900 transition-colors"
            >
              Pelajari Lebih Lanjut
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}