import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { supabase, type Product } from "../lib/supabase";
import ProductCard from "../components/ProductCard";
import { Button } from "../components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { ArrowRight, Truck, Shield, Headphones, Target, Compass, ChevronDown } from "lucide-react";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data: products } = await supabase
        .from("products")
        .select("*")
        .eq("is_featured", true)
        .eq("is_active", true)
        .limit(6);
      setFeaturedProducts(products || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <motion.div
            className="h-10 w-10 rounded-full border-2 border-gray-200 border-t-gray-900"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
          />
          <p className="text-sm text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">

      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1708216428895-548639bcafcf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTI4fHxlY29tbSUyMHNob2V8ZW58MHwwfDB8fHww&auto=format&fit=crop&q=80&w=1600")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-gray-900/80 to-gray-900/60" />

        {/* Subtle dot grid */}
        <motion.div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
          transition={{ duration: 30, repeat: Infinity, repeatType: "reverse" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {/* Label */}
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest backdrop-blur-sm">
                Premium Footwear
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
              variants={fadeInUp}
            >
              Buat Sepatu
              <br />
              <span className="text-amber-400">Impianmu</span> dengan
              <br />
              EliteStep
            </motion.h1>

            <motion.p
              className="text-lg text-gray-300 mb-10 max-w-lg leading-relaxed"
              variants={fadeInUp}
            >
              Temukan koleksi sepatu premium pilihan — dari sneaker kekinian sampai
              sepatu formal berkelas. Kualitas original, harga terjangkau.
            </motion.p>

            <motion.div className="flex flex-wrap gap-3" variants={fadeInUp}>
              <Link to="/products">
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold rounded-full px-8 shadow-xl hover:shadow-amber-500/25 transition-all duration-200"
                >
                  Jelajahi Koleksi
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-black hover:bg-black hover:text-white rounded-full px-8 backdrop-blur-sm"
                >
                  Tentang Kami
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-20 grid grid-cols-3 gap-4 max-w-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            {[
              { num: "500+", label: "Produk" },
              { num: "50+", label: "Brand" },
              { num: "1K+", label: "Pelanggan" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-bold text-white">{s.num}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/50"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </section>

      {/* ─── Features ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-800 rounded-2xl overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            {[
              {
                icon: <Truck className="h-7 w-7 text-amber-400" />,
                title: "Gratis Ongkir",
                desc: "Pengiriman gratis untuk semua pesanan ke seluruh Indonesia.",
              },
              {
                icon: <Shield className="h-7 w-7 text-amber-400" />,
                title: "Produk Original",
                desc: "Jaminan 100% original dari supplier terpercaya kami.",
              },
              {
                icon: <Headphones className="h-7 w-7 text-amber-400" />,
                title: "Layanan 24/7",
                desc: "Tim CS kami selalu siap membantu kapan saja kamu butuhkan.",
              },
            ].map((f) => (
              <motion.div
                key={f.title}
                className="bg-gray-900 px-8 py-10 flex flex-col gap-4 hover:bg-gray-800 transition-colors duration-300"
                variants={scaleIn}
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

      {/* ─── Featured Products ─────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-2">
                Pilihan Kami
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Featured Products
              </h2>
            </div>
            <Link to="/products">
              <Button variant="outline" className="rounded-full gap-2 border-gray-300 hover:border-gray-900 hover:bg-gray-50">
                Lihat Semua
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {featuredProducts.map((product) => (
              <motion.div key={product.id} variants={fadeInUp}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── About Us ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Split — image left, text right */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">

            {/* Left — visual */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-gray-100 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=800"
                  alt="Premium sneaker"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />

                {/* Floating stats card */}
                <motion.div
                  className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-xl"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.45, duration: 0.5 }}
                >
                  <div className="flex items-center justify-between">
                    {[
                      { num: "500+", label: "Produk" },
                      { num: "50+", label: "Brand" },
                      { num: "1K+", label: "Pelanggan" },
                    ].map((s, i) => (
                      <div
                        key={s.label}
                        className={`text-center flex-1 ${i > 0 ? "border-l border-gray-100" : ""}`}
                      >
                        <p className="text-xl font-bold text-gray-900">{s.num}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Decorative blobs */}
              <div className="absolute -bottom-10 -left-10 w-52 h-52 bg-amber-100 rounded-full blur-3xl -z-10 pointer-events-none" />
              <div className="absolute -top-8 -right-8 w-36 h-36 bg-blue-100 rounded-full blur-2xl -z-10 pointer-events-none" />
            </motion.div>

            {/* Right — text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.p
                className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-4"
                variants={fadeInUp}
              >
                About Us
              </motion.p>
              <motion.h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6"
                variants={fadeInUp}
              >
                Sepatu Impian,
                <br />
                <span className="text-amber-500">Bukan Sekadar</span> Mimpi
              </motion.h2>
              <motion.p
                className="text-gray-500 leading-relaxed mb-10 text-lg"
                variants={fadeInUp}
              >
                ELITESTEP lahir dari kecintaan terhadap dunia alas kaki. Kami
                menghadirkan sepatu lokal hingga internasional dengan kualitas
                pilihan — biar kamu selalu tampil percaya diri di setiap langkah.
              </motion.p>

              {/* Value points */}
              <motion.div className="space-y-4 mb-10" variants={staggerContainer}>
                {[
                  { icon: <Shield className="h-5 w-5 text-amber-500" />, text: "100% produk original dari supplier terpercaya" },
                  { icon: <Truck className="h-5 w-5 text-amber-500" />, text: "Pengiriman cepat ke seluruh Indonesia" },
                  { icon: <Headphones className="h-5 w-5 text-amber-500" />, text: "Customer service responsif siap membantu" },
                ].map((v) => (
                  <motion.div key={v.text} className="flex items-center gap-4" variants={fadeInUp}>
                    <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                      {v.icon}
                    </div>
                    <p className="text-gray-600 text-sm">{v.text}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Link to="/about">
                  <Button
                    size="lg"
                    className="bg-gray-900 hover:bg-gray-700 text-white rounded-full px-8 gap-2 transition-all duration-200"
                  >
                    Pelajari Lebih Lanjut
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Visi & Misi */}
          <motion.div
            className="grid md:grid-cols-2 gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {[
              {
                icon: <Target className="h-6 w-6 text-amber-500" />,
                label: "01",
                title: "Visi Kami",
                text: "Jadi destinasi premium buat nemuin dan beli sepatu dengan pengalaman yang menginspirasi — didukung platform yang mudah dan nyaman.",
              },
              {
                icon: <Compass className="h-6 w-6 text-amber-500" />,
                label: "02",
                title: "Misi Kami",
                text: "Nyalain jiwa sneakerhead setiap orang. Kita buka akses untuk semua yang suka sepatu — dari olahraga, vintage, sampai lifestyle modern.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                className="group relative bg-gray-950 rounded-2xl p-8 overflow-hidden hover:bg-gray-900 transition-colors duration-300"
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <span className="absolute top-6 right-8 text-7xl font-black text-white/[0.04] leading-none select-none">
                  {item.label}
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

      {/* ─── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">

            {/* Left — sticky header panel */}
            <motion.div
              className="lg:col-span-2 lg:sticky lg:top-24"
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="bg-gray-950 rounded-3xl p-10 relative overflow-hidden">
                {/* Decorative blob */}
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

                <p className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-5">
                  FAQ
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-5">
                  Ada yang ingin
                  <br />
                  kamu <span className="text-amber-400">tanyakan?</span>
                </h2>
                <p className="text-gray-400 leading-relaxed text-sm mb-8">
                  Kami kumpulkan pertanyaan paling sering dari pelanggan. Kalau belum
                  terjawab, langsung chat kami — siap bantu kapan aja!
                </p>

                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold rounded-full px-6 gap-2 w-full transition-all duration-200"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.86L.054 23.8a.5.5 0 0 0 .609.63l6.089-1.598A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.9 0-3.68-.523-5.2-1.433l-.374-.222-3.87 1.016 1.034-3.77-.243-.386A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                    </svg>
                    Chat via WhatsApp
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Right — accordion */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Accordion type="single" collapsible defaultValue="item-1">
                {[
                  {
                    id: "item-1",
                    num: "01",
                    q: "Apakah produknya original?",
                    a: "Semua produk yang kami jual 100% original dan berkualitas. Kita cuma ambil dari supplier terpercaya biar aman buat kamu.",
                  },
                  {
                    id: "item-2",
                    num: "02",
                    q: "Berapa lama pengirimannya?",
                    a: "Order sebelum jam 3 sore diproses di hari yang sama. Estimasi pengiriman 1–3 hari kerja tergantung lokasi kamu.",
                  },
                  {
                    id: "item-3",
                    num: "03",
                    q: "Apakah menerima COD?",
                    a: "Untuk sekarang belum support COD, tapi pembayaran via transfer dan e-wallet aman serta mudah banget.",
                  },
                  {
                    id: "item-4",
                    num: "04",
                    q: "Kalau barang rusak gimana?",
                    a: "Tenang, barang yang rusak saat pengiriman bakal kita bantu ganti. Cukup kontak CS dengan bukti foto/video.",
                  },
                  {
                    id: "item-5",
                    num: "05",
                    q: "Bagaimana cara melakukan pembayaran?",
                    a: "Kami menerima transfer bank dan e-wallet. Setelah checkout, kamu akan mendapatkan detail rekening via WhatsApp.",
                  },
                ].map((item) => (
                  <AccordionItem
                    key={item.id}
                    value={item.id}
                    className="border-0 border-b border-gray-200 last:border-b-0"
                  >
                    <AccordionTrigger className="hover:no-underline py-6 gap-4 group [&>svg]:hidden">
                      <div className="flex items-center gap-4 text-left flex-1">
                        <span className="text-xs font-bold text-gray-300 font-mono w-6 shrink-0 group-data-[state=open]:text-amber-500 transition-colors">
                          {item.num}
                        </span>
                        <span className="font-semibold text-gray-900 text-base group-data-[state=open]:text-amber-600 transition-colors">
                          {item.q}
                        </span>
                      </div>
                      {/* Custom +/– indicator */}
                      <div className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center shrink-0 group-data-[state=open]:bg-amber-500 group-data-[state=open]:border-amber-500 transition-all duration-200">
                        <span className="text-gray-400 text-sm font-bold leading-none group-data-[state=open]:text-gray-900 transition-colors select-none">
                          +
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 pl-10 text-gray-500 leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────────────────── */}
      <section className="relative py-24 bg-gray-950 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <motion.div
          className="relative z-10 max-w-3xl mx-auto px-4 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.p
            className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-4"
            variants={fadeInUp}
          >
            Ayo Mulai
          </motion.p>
          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5"
            variants={fadeInUp}
          >
            Siap untuk melangkah dengan gaya?
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg mb-10 leading-relaxed"
            variants={fadeInUp}
          >
            Jelajahi koleksi sepatu kami yang keren dan temukan pasangan sempurna
            untuk setiap langkahmu.
          </motion.p>
          <motion.div className="flex flex-wrap gap-3 justify-center" variants={fadeInUp}>
            <Link to="/products">
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold rounded-full px-10 shadow-xl hover:shadow-amber-500/20 transition-all duration-200"
              >
                Mulai Belanja
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/about">
              <Button
                size="lg"
                variant="outline"
                className="border-gray-700 text-gray-900 hover:text-white hover:bg-gray-800 hover:border-gray-600 rounded-full px-10"
              >
                Pelajari Lebih
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

    </div>
  );
}
