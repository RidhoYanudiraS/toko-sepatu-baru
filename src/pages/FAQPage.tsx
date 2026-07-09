import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Package, CreditCard, RefreshCw, Shield, Truck } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const faqSections = [
  {
    id: "produk",
    icon: Package,
    label: "Produk",
    num: "01",
    items: [
      {
        q: "Apakah produknya original?",
        a: "Semua produk yang kami jual 100% original dan berkualitas. Kita cuma ambil dari supplier terpercaya biar aman buat kamu. Setiap produk dilengkapi dengan box original dan accessories lengkap.",
      },
      {
        q: "Apakah ada garansi produk?",
        a: "Ya! Kami memberikan garansi untuk produk cacat produksi. Jika ada masalah dengan produk yang baru diterima, hubungi CS kami dalam 3 hari dengan bukti foto/video unboxing.",
      },
      {
        q: "Bagaimana cara mengecek keaslian produk?",
        a: "Setiap produk dilengkapi dengan tag original, barcode, dan QR code yang bisa dicek di website resmi brand. Kami juga provide certificate of authenticity untuk produk premium tertentu.",
      },
    ],
  },
  {
    id: "pengiriman",
    icon: Truck,
    label: "Pengiriman",
    num: "02",
    items: [
      {
        q: "Berapa lama pengirimannya?",
        a: "Order sebelum jam 3 sore diproses di hari yang sama. Estimasi pengiriman 1–3 hari kerja untuk Pulau Jawa, 3–5 hari kerja untuk luar Jawa, dan 5–7 hari kerja untuk Papua dan wilayah terpencil.",
      },
      {
        q: "Apakah gratis ongkir?",
        a: "Ya! Semua pengiriman di Indonesia GRATIS tanpa minimum pembelian. Kami menggunakan jasa ekspedisi terpercaya dengan asuransi lengkap.",
      },
      {
        q: "Bagaimana cara tracking pesanan?",
        a: "Setelah pesanan dikirim, kamu akan dapat nomor resi via WhatsApp. Kamu bisa tracking melalui halaman \"My Orders\" di website atau langsung ke website ekspedisi.",
      },
    ],
  },
  {
    id: "pembayaran",
    icon: CreditCard,
    label: "Pembayaran",
    num: "03",
    items: [
      {
        q: "Metode pembayaran apa saja yang tersedia?",
        a: "Kami menerima pembayaran via Transfer Bank (BCA, Mandiri, BRI, BNI) dan E-wallet (GoPay, OVO, Dana, ShopeePay). Semua metode pembayaran aman dan terenkripsi.",
      },
      {
        q: "Apakah menerima COD?",
        a: "Untuk sekarang belum support COD, tapi pembayaran via transfer dan e-wallet aman serta mudah banget. Pesanan akan dikirim setelah pembayaran dikonfirmasi (biasanya 5–15 menit).",
      },
      {
        q: "Bagaimana cara konfirmasi pembayaran?",
        a: "Setelah transfer, kirim bukti pembayaran via WhatsApp ke nomor yang tertera di invoice. Tim kami akan verifikasi dalam 5–15 menit di jam kerja (Senin–Sabtu 09.00–20.00).",
      },
    ],
  },
  {
    id: "pengembalian",
    icon: RefreshCw,
    label: "Pengembalian",
    num: "04",
    items: [
      {
        q: "Kalau barang rusak gimana?",
        a: "Tenang, barang yang rusak saat pengiriman bakal kita bantu ganti. Cukup kontak CS dengan bukti foto/video unboxing dalam 3 hari setelah barang diterima. Kami akan proses penggantian atau refund penuh.",
      },
      {
        q: "Apakah bisa tukar ukuran?",
        a: "Ya bisa! Jika ukuran tidak pas, kamu bisa tukar dalam 7 hari setelah barang diterima. Syaratnya: produk masih baru dengan tag lengkap, belum dipakai, dan dalam kondisi sempurna. Ongkir tukar ditanggung pembeli.",
      },
      {
        q: "Bagaimana proses refund?",
        a: "Refund akan diproses setelah produk kami terima kembali dan lolos quality check (2–3 hari kerja). Dana akan dikembalikan ke rekening yang sama dalam 3–7 hari kerja tergantung bank masing-masing.",
      },
    ],
  },
];

export default function FAQPage() {
  const [adminPhone, setAdminPhone] = useState("6281333758971");
  const [activeSection, setActiveSection] = useState("produk");

  useEffect(() => {
    const fetchAdminPhone = async () => {
      try {
        const { data } = await supabase
          .from("users")
          .select("phone")
          .eq("role", "admin")
          .eq("is_active", true)
          .single();
        if (data?.phone) setAdminPhone(data.phone.replace(/\D/g, ""));
      } catch {
        // fallback number kept
      }
    };
    fetchAdminPhone();
  }, []);

  const waUrl = `https://wa.me/${adminPhone}?text=Halo%20Customer%20Service%2C%20saya%20mau%20bertanya%20tentang%20produk.`;

  return (
    <div className="min-h-screen bg-white">

      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-gray-950 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.p
              className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-4"
              variants={fadeInUp}
            >
              Bantuan & FAQ
            </motion.p>
            <motion.h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4"
              variants={fadeInUp}
            >
              Ada yang bisa <span className="text-amber-400">kami bantu?</span>
            </motion.h1>
            <motion.p
              className="text-gray-400 text-lg mb-10 leading-relaxed"
              variants={fadeInUp}
            >
              Temukan jawaban atas pertanyaan yang paling sering ditanyakan seputar
              produk, pengiriman, pembayaran, dan pengembalian.
            </motion.p>

            {/* Category jump pills */}
            <motion.div className="flex flex-wrap gap-2" variants={fadeInUp}>
              {faqSections.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={() => setActiveSection(s.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200
                      ${activeSection === s.id
                        ? "bg-amber-500 border-amber-500 text-gray-900"
                        : "border-white/15 text-gray-400 hover:border-amber-500/50 hover:text-white"
                      }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {s.label}
                  </a>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── FAQ sections ─────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {faqSections.map((section) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.id}
                id={section.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={stagger}
                onViewportEnter={() => setActiveSection(section.id)}
              >
                {/* Section header */}
                <motion.div className="flex items-center gap-4 mb-8" variants={fadeInUp}>
                  <span className="text-5xl font-black text-gray-100 leading-none select-none w-12 shrink-0">
                    {section.num}
                  </span>
                  <div className="h-px flex-1 bg-gray-100" />
                  <div className="flex items-center gap-2.5 shrink-0">
                    <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-amber-500" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">{section.label}</h2>
                  </div>
                </motion.div>

                {/* Accordion */}
                <motion.div variants={fadeInUp}>
                  <Accordion type="single" collapsible defaultValue={`${section.id}-0`}>
                    {section.items.map((item, i) => (
                      <AccordionItem
                        key={i}
                        value={`${section.id}-${i}`}
                        className="border-0 border-b border-gray-100 last:border-b-0"
                      >
                        <AccordionTrigger className="hover:no-underline py-5 gap-4 group [&>svg]:hidden text-left">
                          <div className="flex items-center gap-4 flex-1">
                            <span className="text-xs font-bold text-gray-300 font-mono w-5 shrink-0 group-data-[state=open]:text-amber-500 transition-colors">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="font-semibold text-gray-800 text-[15px] group-data-[state=open]:text-gray-900 transition-colors">
                              {item.q}
                            </span>
                          </div>
                          <div className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center shrink-0 group-data-[state=open]:bg-amber-500 group-data-[state=open]:border-amber-500 transition-all duration-200">
                            <span className="text-gray-400 text-sm font-bold leading-none group-data-[state=open]:text-gray-900 transition-colors select-none">
                              +
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-5 pl-9 text-gray-500 leading-relaxed text-sm">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ─── Contact CTA ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-950 relative overflow-hidden">
        <div className="absolute top-0 left-1/3 w-80 h-80 bg-amber-500/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-blue-500/8 rounded-full blur-3xl pointer-events-none" />

        <motion.div
          className="relative z-10 max-w-2xl mx-auto px-4 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div
            className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6"
            variants={fadeInUp}
          >
            <MessageCircle className="h-8 w-8 text-amber-400" />
          </motion.div>

          <motion.p
            className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-4"
            variants={fadeInUp}
          >
            Masih bingung?
          </motion.p>
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            variants={fadeInUp}
          >
            Hubungi kami langsung
          </motion.h2>
          <motion.p
            className="text-gray-400 mb-10 leading-relaxed"
            variants={fadeInUp}
          >
            Customer service kami siap bantu kamu 24/7 via WhatsApp.
            Jangan ragu untuk tanya apapun!
          </motion.p>

          <motion.div className="flex flex-col sm:flex-row gap-3 justify-center" variants={fadeInUp}>
            <Button
              size="lg"
              onClick={() => window.location.href = waUrl}
              className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold rounded-full px-8 gap-2 transition-all duration-200"
            >
              <MessageCircle className="h-5 w-5" />
              Chat via WhatsApp
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => window.location.href = "/about"}
              className="border-gray-700 text-gray-900 hover:text-white hover:bg-gray-800 hover:border-gray-600 rounded-full px-8 gap-2"
            >
              <Shield className="h-5 w-5" />
              Tentang Kami
            </Button>
          </motion.div>
        </motion.div>
      </section>

    </div>
  );
}
