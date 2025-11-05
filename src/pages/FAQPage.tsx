import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Package, CreditCard, RefreshCw, Shield, Truck, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FAQPage() {
    const [adminPhone, setAdminPhone] = useState<string | null>(null);

    useEffect(() => {
        fetchAdminPhone();
    }, []);

    const fetchAdminPhone = async () => {
        try {
            const { data, error } = await supabase
                .from("users")
                .select("phone")
                .eq("role", "admin")
                .eq("is_active", true)
                .single();

            if (error) throw error;
            if (data?.phone) {
                setAdminPhone(data.phone.replace(/\D/g, ""));
            }
        } catch (error) {
            console.error("Error fetching admin phone:", error);
            setAdminPhone("6281333758971"); // Fallback number
        }
    };
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="relative bg-gray-900 text-white py-20">
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
                    backgroundSize: '40px 40px'
                }}></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6 backdrop-blur-sm">
                            <HelpCircle className="h-10 w-10" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Frequently Asked Questions
                        </h1>
                        <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                            Punya pertanyaan? Temukan jawabannya di sini! Atau hubungi customer service kami yang siap membantu 24/7
                        </p>
                    </div>
                </div>
            </section>

            {/* Quick Links Section */}
            <section className="py-12 bg-white border-b">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
                        Kategori Pertanyaan
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <a href="#produk" className="group">
                            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                                <CardContent className="flex flex-col items-center p-6">
                                    <div className="bg-blue-100 p-3 rounded-full mb-3 group-hover:bg-blue-200 transition-colors">
                                        <Package className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <p className="font-semibold text-gray-900 text-center">Produk</p>
                                </CardContent>
                            </Card>
                        </a>

                        <a href="#pengiriman" className="group">
                            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                                <CardContent className="flex flex-col items-center p-6">
                                    <div className="bg-green-100 p-3 rounded-full mb-3 group-hover:bg-green-200 transition-colors">
                                        <Truck className="h-6 w-6 text-green-600" />
                                    </div>
                                    <p className="font-semibold text-gray-900 text-center">Pengiriman</p>
                                </CardContent>
                            </Card>
                        </a>

                        <a href="#pembayaran" className="group">
                            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                                <CardContent className="flex flex-col items-center p-6">
                                    <div className="bg-purple-100 p-3 rounded-full mb-3 group-hover:bg-purple-200 transition-colors">
                                        <CreditCard className="h-6 w-6 text-purple-600" />
                                    </div>
                                    <p className="font-semibold text-gray-900 text-center">Pembayaran</p>
                                </CardContent>
                            </Card>
                        </a>

                        <a href="#pengembalian" className="group">
                            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                                <CardContent className="flex flex-col items-center p-6">
                                    <div className="bg-yellow-100 p-3 rounded-full mb-3 group-hover:bg-yellow-200 transition-colors">
                                        <RefreshCw className="h-6 w-6 text-yellow-600" />
                                    </div>
                                    <p className="font-semibold text-gray-900 text-center">Pengembalian</p>
                                </CardContent>
                            </Card>
                        </a>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Produk */}
                    <div id="produk" className="mb-12">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-blue-100 p-2 rounded-lg">
                                <Package className="h-6 w-6 text-blue-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">Tentang Produk</h2>
                        </div>

                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <Accordion type="single" collapsible className="w-full space-y-4" defaultValue="item-1">
                                <AccordionItem value="item-1" className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow">
                                    <AccordionTrigger className="text-left hover:no-underline py-5">
                                        <span className="font-semibold text-gray-900">Apakah produknya original?</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                                        Semua produk yang kami jual 100% original dan berkualitas. Kita cuma ambil dari supplier terpercaya biar aman buat kamu. Setiap produk dilengkapi dengan box original dan accessories lengkap.
                                    </AccordionContent>
                                </AccordionItem>

                                <AccordionItem value="item-2" className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow">
                                    <AccordionTrigger className="text-left hover:no-underline py-5">
                                        <span className="font-semibold text-gray-900">Apakah ada garansi produk?</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                                        Ya! Kami memberikan garansi untuk produk cacat produksi. Jika ada masalah dengan produk yang baru diterima, hubungi CS kami dalam 3 hari dengan bukti foto/video unboxing.
                                    </AccordionContent>
                                </AccordionItem>

                                <AccordionItem value="item-3" className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow">
                                    <AccordionTrigger className="text-left hover:no-underline py-5">
                                        <span className="font-semibold text-gray-900">Bagaimana cara mengecek keaslian produk?</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                                        Setiap produk dilengkapi dengan tag original, barcode, dan QR code yang bisa dicek di website resmi brand. Kami juga provide certificate of authenticity untuk produk premium tertentu.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </div>
                    </div>

                    {/* Pengiriman */}
                    <div id="pengiriman" className="mb-12">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-green-100 p-2 rounded-lg">
                                <Truck className="h-6 w-6 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">Pengiriman</h2>
                        </div>

                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <Accordion type="single" collapsible className="w-full space-y-4">
                                <AccordionItem value="item-4" className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow">
                                    <AccordionTrigger className="text-left hover:no-underline py-5">
                                        <span className="font-semibold text-gray-900">Berapa lama pengirimannya?</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                                        Order sebelum jam 3 sore diproses di hari yang sama. Estimasi pengiriman 1-3 hari kerja untuk Pulau Jawa, 3-5 hari kerja untuk luar Jawa, dan 5-7 hari kerja untuk Papua dan wilayah terpencil.
                                    </AccordionContent>
                                </AccordionItem>

                                <AccordionItem value="item-5" className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow">
                                    <AccordionTrigger className="text-left hover:no-underline py-5">
                                        <span className="font-semibold text-gray-900">Apakah gratis ongkir?</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                                        Ya! Semua pengiriman di Indonesia GRATIS tanpa minimum pembelian. Kami menggunakan jasa ekspedisi terpercaya dengan asuransi lengkap.
                                    </AccordionContent>
                                </AccordionItem>

                                <AccordionItem value="item-6" className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow">
                                    <AccordionTrigger className="text-left hover:no-underline py-5">
                                        <span className="font-semibold text-gray-900">Bagaimana cara tracking pesanan?</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                                        Setelah pesanan dikirim, kamu akan dapat nomor resi via WhatsApp. Kamu bisa tracking melalui halaman "My Orders" di website atau langsung ke website ekspedisi. Status real-time akan terupdate otomatis.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </div>
                    </div>

                    {/* Pembayaran */}
                    <div id="pembayaran" className="mb-12">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-purple-100 p-2 rounded-lg">
                                <CreditCard className="h-6 w-6 text-purple-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">Pembayaran</h2>
                        </div>

                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <Accordion type="single" collapsible className="w-full space-y-4">
                                <AccordionItem value="item-7" className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow">
                                    <AccordionTrigger className="text-left hover:no-underline py-5">
                                        <span className="font-semibold text-gray-900">Metode pembayaran apa saja yang tersedia?</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                                        Kami menerima pembayaran via Transfer Bank (BCA, Mandiri, BRI, BNI), E-wallet (GoPay, OVO, Dana, ShopeePay), dan QRIS. Semua metode pembayaran aman dan terenkripsi.
                                    </AccordionContent>
                                </AccordionItem>

                                <AccordionItem value="item-8" className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow">
                                    <AccordionTrigger className="text-left hover:no-underline py-5">
                                        <span className="font-semibold text-gray-900">Apakah menerima COD?</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                                        Untuk sekarang belum support COD, tapi pembayaran via transfer dan e-wallet aman serta mudah banget. Pesanan akan dikirim setelah pembayaran dikonfirmasi (biasanya 5-15 menit).
                                    </AccordionContent>
                                </AccordionItem>

                                <AccordionItem value="item-9" className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow">
                                    <AccordionTrigger className="text-left hover:no-underline py-5">
                                        <span className="font-semibold text-gray-900">Bagaimana cara konfirmasi pembayaran?</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                                        Setelah transfer, kirim bukti pembayaran via WhatsApp ke nomor yang tertera di invoice. Tim kami akan verifikasi dalam 5-15 menit di jam kerja (Senin-Sabtu 09.00-20.00).
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </div>
                    </div>

                    {/* Pengembalian */}
                    <div id="pengembalian" className="mb-12">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-yellow-100 p-2 rounded-lg">
                                <RefreshCw className="h-6 w-6 text-yellow-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">Pengembalian & Komplain</h2>
                        </div>

                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <Accordion type="single" collapsible className="w-full space-y-4">
                                <AccordionItem value="item-10" className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow">
                                    <AccordionTrigger className="text-left hover:no-underline py-5">
                                        <span className="font-semibold text-gray-900">Kalau barang rusak gimana?</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                                        Tenang bro, barang yang rusak saat pengiriman bakal kita bantu ganti. Cukup kontak CS dengan bukti foto/video unboxing dalam 3 hari setelah barang diterima. Kami akan proses penggantian atau refund penuh.
                                    </AccordionContent>
                                </AccordionItem>

                                <AccordionItem value="item-11" className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow">
                                    <AccordionTrigger className="text-left hover:no-underline py-5">
                                        <span className="font-semibold text-gray-900">Apakah bisa tukar ukuran?</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                                        Ya bisa! Jika ukuran tidak pas, kamu bisa tukar dalam 7 hari setelah barang diterima. Syaratnya: produk masih baru dengan tag lengkap, belum dipakai, dan dalam kondisi sempurna. Ongkir tukar ditanggung pembeli.
                                    </AccordionContent>
                                </AccordionItem>

                                <AccordionItem value="item-12" className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow transition-shadow">
                                    <AccordionTrigger className="text-left hover:no-underline py-5">
                                        <span className="font-semibold text-gray-900">Bagaimana proses refund?</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-600 pb-5 leading-relaxed">
                                        Refund akan diproses setelah produk kami terima kembali dan lolos quality check (2-3 hari kerja). Dana akan dikembalikan ke rekening yang sama dalam 3-7 hari kerja tergantung bank masing-masing.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="py-16 bg-gray-900 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="flex items-center justify-center mb-6">
                        <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full">
                            <MessageCircle className="h-12 w-12" />
                        </div>
                    </div>
                    <h2 className="text-3xl font-bold mb-4">
                        Masih Ada Pertanyaan?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                        Customer service kami siap membantu kamu 24/7. Jangan ragu untuk menghubungi kami!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            size="lg"
                            onClick={() => window.location.href = 'https://wa.me/' + (adminPhone || '6281333758971') + '?text=Halo%20Customer%20Service%2C%20saya%20mau%20bertanya%20tentang%20produk.'}
                            className="bg-white text-gray-900 hover:bg-gray-100 font-semibold"
                        >
                            <MessageCircle className="mr-2 h-5 w-5" />
                            Chat via WhatsApp
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            onClick={() => window.location.href = '/about'}
                            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold"
                        >
                            <Shield className="mr-2 h-5 w-5" />
                            Tentang Kami
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}