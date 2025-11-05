import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase, type Product } from "../lib/supabase";
import ProductCard from "../components/ProductCard";
import { Button } from "../components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "../components/ui/accordion"
import { ArrowRight, Truck, Shield, Headphones, Target, Compass } from "lucide-react";

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  // const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch featured products
      const { data: products } = await supabase
        .from("products")
        .select("*")
        .eq("is_featured", true)
        .eq("is_active", true)
        .limit(6);

      // Fetch categories
      // const { data: categoriesData } = await supabase
      //   .from("categories")
      //   .select("*")
      //   .eq("is_active", true)
      //   .limit(4);

      setFeaturedProducts(products || []);
      // setCategories(categoriesData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative text-white py-20 overflow-hidden" 
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1708216428895-548639bcafcf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTI4fHxlY29tbSUyMHNob2V8ZW58MHwwfDB8fHww&auto=format&fit=crop&q=60&w=600")', 
          backgroundSize: 'cover', 
          backgroundPosition: 'center' 
        }}
      >
        {/* Dark overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-800/90 to-gray-900/95"></div>
        
        {/* Animated overlay dots pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}></div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 drop-shadow-lg">
              Buat Sepatu Impianmu dengan <span className="block mt-2 md:mt-0 text-yellow-500">ELITESTEP</span> 
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto drop-shadow-md">
              Temukan sepatu impianmu dengan koleksi terbaik dari ELITESTEP
            </p>
            <Button
              size="lg"
              className="bg-white text-gray-900 hover:bg-gray-100 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all"
            >
              Jelajahi Koleksi
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Gratis Ongkir
              </h3>
              <p className="text-gray-600">
                Pengiriman gratis untuk semua pesanan di Indonesia
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Produk Original
              </h3>
              <p className="text-gray-600">
                Jaminan produk 100% original dan berkualitas
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Layanan 24/7
              </h3>
              <p className="text-gray-600">
                Tim support kami siap membantu Anda kapan saja
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-gray-600">
              Temukan sepatu pilihan terbaik dari koleksi kami yang
              direkomendasikan khusus untuk Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/products">
              <Button size="lg" variant="outline">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Us Section - IMPROVED */}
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
              About Us
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              ELITESTEP merupakan usaha yang bergerak di bidang penjualan sepatu.
              Kami menyediakan berbagai pilihan sepatu lokal sampai interlokal dengan
              kualitas pilihan biar kamu selalu tampil percaya diri.
            </p>
          </div>

          {/* Vision & Mission Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="group">
              <div className="relative bg-white rounded-2xl p-8 shadow-xl border border-gray-100 transform transition-all group-hover:-translate-y-1">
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
              <div className="relative bg-white rounded-2xl p-8 shadow-xl border border-gray-100 transform transition-all group-hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-purple-100  p-3 rounded-xl shadow-sm">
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
        </div>
      </section>

      {/* FAQ Section - IMPROVED */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold px-4 py-2 rounded-full">
                FAQ
              </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Punya pertanyaan? Kami siap bantu!
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
            <Accordion
              type="single"
              collapsible
              className="w-full space-y-4"
              defaultValue="item-1"
            >
              <AccordionItem
                value="item-1"
                className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-semibold text-gray-900">
                    Apakah produknya original?
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                  Semua produk yang kami jual 100% original dan berkualitas. Kita cuma ambil dari supplier terpercaya biar aman buat kamu.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-2"
                className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-semibold text-gray-900">
                    Berapa lama pengirimannya?
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                  Order sebelum jam 3 sore diproses di hari yang sama. Estimasi pengiriman 1 sampai 3 hari kerja tergantung lokasi kamu.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-3"
                className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-semibold text-gray-900">
                    Apakah menerima COD?
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                  Untuk sekarang belum support COD, tapi pembayaran via transfer dan e-wallet aman serta mudah banget.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-4"
                className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-semibold text-gray-900">
                    Kalau barang rusak gimana?
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                  Tenang bro, barang yang rusak saat pengiriman bakal kita bantu ganti. Cukup kontak CS dengan bukti foto/video.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Siap untuk melangkah dengan gaya?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Jelajahi koleksi sepatu kami yang keren dan temukan pasangan sempurna
            untuk setiap langkahmu.
          </p>
          <Link to="/products">
            <Button
              size="lg"
              className="bg-white text-gray-900 hover:bg-gray-100"
            >
              Mulai Belanja
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
