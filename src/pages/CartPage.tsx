import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { PaymentMethod, supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Minus, Plus, Trash2, ShoppingBag, User, CreditCard, Building2, CheckCircle2, ArrowRight, MessageCircle, Package } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function CartPage() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const { items, isLoaded, updateQuantity, removeItem, clearCart, totalPrice, totalOriginalPrice, totalSavings } = useCart();
  const { toast } = useToast();

  const [customerInfo, setCustomerInfo] = useState({ name: "", phone: "", address: "", notes: "" });
  const [adminPhone, setAdminPhone] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("");

  useEffect(() => {
    fetchAdminPhone();
    fetchPaymentMethods();
  }, []);

  useEffect(() => {
    if (profile) {
      setCustomerInfo((prev) => ({ ...prev, name: profile.full_name || "", phone: profile.phone || "" }));
    }
  }, [profile]);

  const fetchAdminPhone = async () => {
    try {
      const { data, error } = await supabase.from("users").select("phone").eq("role", "admin").eq("is_active", true).single();
      if (error) throw error;
      if (data?.phone) setAdminPhone(data.phone.replace(/\D/g, ""));
    } catch (error) {
      console.error("Error fetching admin phone:", error);
    }
  };

  const fetchPaymentMethods = async () => {
    try {
      const { data, error } = await supabase.from("payment_methods").select("*").eq("is_active", true).order("type");
      if (error) throw error;
      setPaymentMethods(data || []);
    } catch (error) {
      console.error("Error fetching payment methods:", error);
    }
  };

  const getSelectedPaymentMethodData = () => paymentMethods.find((pm) => pm.id === selectedPaymentMethod);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(price);

  const generateOrderNumber = () => `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  const createOrderInDatabase = async () => {
    try {
      if (!user || !profile) {
        toast({ title: "Login Required", description: "Please login to create an order", variant: "destructive" });
        navigate("/login", { state: { from: { pathname: "/cart" } } });
        return null;
      }

      const orderNumber = generateOrderNumber();
      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          order_number: orderNumber,
          status: "pending",
          subtotal: totalOriginalPrice,
          discount: totalSavings,
          shipping_cost: 0,
          total: totalPrice,
          shipping_address: customerInfo.address.trim(),
          phone: customerInfo.phone.trim(),
          notes: customerInfo.notes.trim() || null,
        })
        .select()
        .single();

      if (orderError) throw orderError;

      const orderItems = items.map((item) => ({
        order_id: orderData.id,
        product_id: item.product.id,
        size: item.size,
        quantity: item.quantity,
        color: item.color || "",
        price: item.product.discount_price || item.product.price,
        subtotal: (item.product.discount_price || item.product.price) * item.quantity,
      }));

      const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
      if (itemsError) throw itemsError;

      return orderData;
    } catch (error) {
      console.error("Error creating order:", error);
      toast({ title: "Error", description: "Failed to create order. Please try again.", variant: "destructive" });
      return null;
    }
  };

  const handleCheckout = async () => {
    if (!customerInfo.name.trim()) return toast({ title: "Error", description: "Masukkan nama lengkap kamu", variant: "destructive" });
    if (!customerInfo.phone.trim()) return toast({ title: "Error", description: "Masukkan nomor HP kamu", variant: "destructive" });

    const phoneRegex = /^(\+62|62|0)[0-9]{9,13}$/;
    if (!phoneRegex.test(customerInfo.phone.replace(/\s+/g, "")))
      return toast({ title: "Error", description: "Nomor HP tidak valid (format Indonesia)", variant: "destructive" });

    if (!customerInfo.address.trim()) return toast({ title: "Error", description: "Masukkan alamat pengiriman", variant: "destructive" });
    if (!selectedPaymentMethod) return toast({ title: "Error", description: "Pilih metode pembayaran dulu", variant: "destructive" });
    if (items.length === 0) return toast({ title: "Error", description: "Keranjang kamu kosong", variant: "destructive" });
    if (!adminPhone) return toast({ title: "Error", description: "Tidak bisa menghubungi admin. Coba lagi nanti.", variant: "destructive" });

    setIsProcessing(true);
    try {
      const order = await createOrderInDatabase();
      if (!order) { setIsProcessing(false); return; }

      const paymentMethodData = getSelectedPaymentMethodData();

      let message = `*PESANAN BARU - EliteStep*\nOrder #${order.order_number}\n\n`;
      message += `*Data Pelanggan:*\nNama: ${customerInfo.name.trim()}\nNo. HP: ${customerInfo.phone.trim()}\nAlamat: ${customerInfo.address.trim()}\n\n`;
      message += `*Detail Pesanan:*\n`;
      items.forEach((item, index) => {
        const price = item.product.discount_price || item.product.price;
        message += `${index + 1}. ${item.product.name}\n   Brand: ${item.product.brand}\n`;
        if (item.color) message += `   Warna: ${item.color}\n`;
        message += `   Size: ${item.size}\n   Qty: ${item.quantity}\n   Harga: ${formatPrice(price)}\n   Subtotal: ${formatPrice(price * item.quantity)}\n\n`;
      });

      message += `*Ringkasan:*\n`;
      if (totalSavings > 0) message += `Subtotal: ${formatPrice(totalOriginalPrice)}\nHemat: ${formatPrice(totalSavings)}\n`;
      message += `*Total: ${formatPrice(totalPrice)}*\n\n`;

      message += `*Metode Pembayaran:*\n`;
      if (paymentMethodData?.type === "bank") {
        message += `${paymentMethodData.name}\nNo. Rekening: ${paymentMethodData.account_number}\nAtas Nama: ${paymentMethodData.account_name}\n\n`;
      } else if (paymentMethodData?.type === "qris") {
        message += `${paymentMethodData.name}\nScan QRIS yang telah dikirim\n\n`;
      }

      if (customerInfo.notes.trim()) message += `*Catatan:*\n${customerInfo.notes.trim()}\n\n`;
      message += `Silakan lakukan pembayaran dan kirim bukti transfer.\nTerima kasih! 👟`;

      window.open(`https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`, "_blank");
      clearCart();
      toast({ title: "Pesanan Dibuat!", description: `Order #${order.order_number} berhasil dibuat.` });
      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      console.error("Error during checkout:", error);
      toast({ title: "Error", description: "Terjadi kesalahan saat checkout.", variant: "destructive" });
    } finally {
      setIsProcessing(false);
    }
  };

  // ── Loading ────────────────────────────────────────────────────────────────
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-2 border-gray-200 border-t-gray-900 animate-spin" />
          <p className="text-sm text-gray-400">Memuat keranjang...</p>
        </div>
      </div>
    );
  }

  // ── Empty state ────────────────────────────────────────────────────────────
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <motion.div
          className="text-center max-w-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="h-10 w-10 text-gray-300" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Keranjang Kosong</h2>
          <p className="text-gray-400 text-sm mb-8">Belum ada produk di keranjangmu. Yuk mulai belanja!</p>
          <Link to="/products">
            <Button className="bg-gray-900 hover:bg-gray-700 text-white rounded-full px-8 gap-2">
              Mulai Belanja
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  // ── Step indicator ─────────────────────────────────────────────────────────
  const steps = [
    { label: "Keranjang", done: true },
    { label: "Pengiriman & Bayar", done: !!user },
    { label: "Konfirmasi", done: !!selectedPaymentMethod },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ─── Hero bar ─────────────────────────────────────────────────────── */}
      <div className="bg-gray-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-white mb-5">Shopping Cart</h1>

          {/* Progress steps */}
          <div className="flex items-center gap-3">
            {steps.map((step, i) => (
              <div key={step.label} className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors
                    ${step.done ? "bg-amber-500 text-gray-900" : "bg-gray-700 text-gray-400"}`}>
                    {step.done ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                  </div>
                  <span className={`text-xs font-medium hidden sm:block ${step.done ? "text-white" : "text-gray-500"}`}>
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`h-px w-8 sm:w-16 ${steps[i + 1].done ? "bg-amber-500" : "bg-gray-700"}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ── Left: Cart items ────────────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-5">

            {/* Items list */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Package className="h-5 w-5 text-gray-400" />
                  <h2 className="font-semibold text-gray-900">
                    Item Pesanan <span className="text-gray-400 font-normal">({items.length})</span>
                  </h2>
                </div>
              </div>

              <div className="divide-y divide-gray-50">
                {items.map((item) => {
                  const price = item.product.discount_price || item.product.price;
                  return (
                    <div
                      key={`${item.product.id}-${item.size}-${item.color || "default"}`}
                      className="flex gap-4 p-5 hover:bg-gray-50/50 transition-colors"
                    >
                      {/* Image */}
                      <div className="shrink-0">
                        <img
                          src={item.product.image_url || "/placeholder.svg"}
                          alt={item.product.name}
                          className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl bg-gray-100"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-0.5">
                          {item.product.brand}
                        </p>
                        <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2 mb-1">
                          {item.product.name}
                        </h3>
                        <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-gray-400 mb-3">
                          <span>Size {item.size}</span>
                          {item.color && <span>• {item.color}</span>}
                        </div>

                        <div className="flex items-center justify-between flex-wrap gap-3">
                          {/* Qty controls */}
                          <div className="flex items-center gap-1 bg-gray-100 rounded-full p-1">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1, item.color)}
                              className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white hover:shadow-sm transition-all"
                            >
                              <Minus className="h-3.5 w-3.5 text-gray-600" />
                            </button>
                            <span className="w-8 text-center text-sm font-semibold text-gray-900">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1, item.color)}
                              className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white hover:shadow-sm transition-all"
                            >
                              <Plus className="h-3.5 w-3.5 text-gray-600" />
                            </button>
                          </div>

                          {/* Price + remove */}
                          <div className="flex items-center gap-3">
                            <p className="font-bold text-gray-900 text-sm">
                              {formatPrice(price * item.quantity)}
                            </p>
                            <button
                              onClick={() => removeItem(item.product.id, item.size, item.color)}
                              className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                              title="Hapus"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Shipping form */}
            <div className="bg-white rounded-2xl border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2.5">
                <User className="h-5 w-5 text-gray-400" />
                <h2 className="font-semibold text-gray-900">Informasi Pengiriman</h2>
              </div>
              <div className="p-6 space-y-4">
                {/* Login status banner */}
                {!user ? (
                  <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <User className="h-5 w-5 text-amber-600 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-amber-900">Login diperlukan</p>
                      <p className="text-xs text-amber-700 mt-0.5">Login dulu untuk melanjutkan checkout</p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => navigate("/login", { state: { from: { pathname: "/cart" } } })}
                      className="bg-amber-500 hover:bg-amber-400 text-gray-900 rounded-full px-4 shrink-0"
                    >
                      Login
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl p-3.5">
                    <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                    <div>
                      <p className="text-xs text-gray-400">Login sebagai</p>
                      <p className="text-sm font-semibold text-gray-900">{profile?.full_name}</p>
                    </div>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                      Nama Lengkap <span className="text-red-400">*</span>
                    </label>
                    <Input
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                      placeholder="Nama kamu"
                      disabled={!user}
                      className="h-11 rounded-xl border-gray-200 focus-visible:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                      Nomor HP <span className="text-red-400">*</span>
                    </label>
                    <Input
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                      placeholder="08xxxxxxxxxx"
                      disabled={!user}
                      className="h-11 rounded-xl border-gray-200 focus-visible:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                    Alamat Pengiriman <span className="text-red-400">*</span>
                  </label>
                  <Textarea
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                    placeholder="Jalan, nomor rumah, kelurahan, kecamatan, kota, kode pos"
                    rows={3}
                    disabled={!user}
                    className="rounded-xl border-gray-200 focus-visible:ring-amber-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                    Catatan (opsional)
                  </label>
                  <Textarea
                    value={customerInfo.notes}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                    placeholder="Permintaan khusus?"
                    rows={2}
                    disabled={!user}
                    className="rounded-xl border-gray-200 focus-visible:ring-amber-500 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment method */}
            <div className="bg-white rounded-2xl border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2.5">
                <CreditCard className="h-5 w-5 text-gray-400" />
                <h2 className="font-semibold text-gray-900">
                  Metode Pembayaran <span className="text-red-400 text-sm">*</span>
                </h2>
              </div>
              <div className="p-6">
                {paymentMethods.length === 0 ? (
                  <div className="text-center py-6">
                    <div className="w-10 h-10 border-2 border-gray-200 border-t-gray-500 rounded-full animate-spin mx-auto mb-3" />
                    <p className="text-sm text-gray-400">Memuat metode pembayaran...</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div key={method.id}>
                        <button
                          type="button"
                          onClick={() => user && setSelectedPaymentMethod(method.id)}
                          disabled={!user}
                          className={`w-full text-left border-2 rounded-xl p-4 transition-all duration-200
                            ${!user ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
                            ${selectedPaymentMethod === method.id
                              ? "border-gray-900 bg-gray-950/5"
                              : "border-gray-100 hover:border-gray-300"
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors
                              ${selectedPaymentMethod === method.id ? "border-gray-900" : "border-gray-300"}`}>
                              {selectedPaymentMethod === method.id && (
                                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                              )}
                            </div>
                            <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                              <Building2 className="h-5 w-5 text-gray-500" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900 text-sm">{method.name}</p>
                              {method.type === "bank" && (
                                <p className="text-xs text-gray-400">{method.bank_name}</p>
                              )}
                            </div>
                          </div>
                        </button>

                        {/* Payment details */}
                        {selectedPaymentMethod === method.id && (
                          <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25 }}
                            className="mt-2 ml-4 p-4 bg-gray-50 border border-gray-100 rounded-xl"
                          >
                            {method.type === "bank" ? (
                              <div className="space-y-2.5">
                                {[
                                  { label: "Bank", value: method.bank_name },
                                  { label: "No. Rekening", value: method.account_number, mono: true },
                                  { label: "Atas Nama", value: method.account_name },
                                ].map((row) => (
                                  <div key={row.label} className="flex justify-between items-center text-sm">
                                    <span className="text-gray-400">{row.label}</span>
                                    <span className={`font-semibold text-gray-900 ${row.mono ? "font-mono" : ""}`}>
                                      {row.value}
                                    </span>
                                  </div>
                                ))}
                                <div className="pt-2 border-t border-gray-200 flex items-start gap-2 text-xs text-gray-500">
                                  <MessageCircle className="h-3.5 w-3.5 mt-0.5 shrink-0 text-green-500" />
                                  Transfer ke rekening ini, lalu kirim bukti via WhatsApp
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                {method.qris_image_url && (
                                  <div className="flex justify-center bg-white p-4 rounded-xl border border-gray-100">
                                    <img src={method.qris_image_url} alt="QRIS" className="w-44 h-44 object-contain" />
                                  </div>
                                )}
                                <div className="flex items-start gap-2 text-xs text-gray-500">
                                  <MessageCircle className="h-3.5 w-3.5 mt-0.5 shrink-0 text-green-500" />
                                  Scan dengan mobile banking, lalu kirim bukti via WhatsApp
                                </div>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {!selectedPaymentMethod && user && (
                  <p className="mt-4 text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3">
                    Pilih metode pembayaran untuk melanjutkan
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ── Right: Order summary ─────────────────────────────────────── */}
          <div className="lg:sticky lg:top-24 self-start">
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-semibold text-gray-900">Ringkasan Pesanan</h2>
              </div>
              <div className="p-6 space-y-4">

                {/* Item lines */}
                <div className="space-y-2">
                  {items.map((item) => {
                    const price = item.product.discount_price || item.product.price;
                    return (
                      <div
                        key={`${item.product.id}-${item.size}-${item.color || "default"}`}
                        className="flex justify-between text-sm gap-2"
                      >
                        <span className="text-gray-500 line-clamp-1 flex-1">
                          {item.product.name} ×{item.quantity}
                        </span>
                        <span className="font-medium text-gray-900 shrink-0">
                          {formatPrice(price * item.quantity)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Price breakdown */}
                <div className="border-t border-gray-100 pt-4 space-y-2">
                  {totalSavings > 0 && (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Subtotal</span>
                        <span className="text-gray-600">{formatPrice(totalOriginalPrice)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-green-600">Hemat</span>
                        <span className="text-green-600 font-medium">-{formatPrice(totalSavings)}</span>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Ongkir</span>
                    <span className="text-green-600 font-medium">Gratis</span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-gray-900">{formatPrice(totalPrice)}</span>
                </div>

                {/* Checkout button */}
                <Button
                  onClick={handleCheckout}
                  className="w-full h-12 bg-gray-900 hover:bg-gray-700 text-white rounded-xl font-semibold gap-2 transition-all duration-200 disabled:opacity-50"
                  disabled={!user || isProcessing || !selectedPaymentMethod}
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    <>
                      <MessageCircle className="h-4 w-4" />
                      Pesan via WhatsApp
                    </>
                  )}
                </Button>

                {/* Hints */}
                {!user && (
                  <p className="text-xs text-center text-gray-400">Login untuk menyelesaikan pesanan</p>
                )}
                {user && !selectedPaymentMethod && (
                  <p className="text-xs text-center text-amber-600">Pilih metode pembayaran dulu</p>
                )}
                {user && selectedPaymentMethod && (
                  <p className="text-xs text-center text-gray-400">
                    Pesananmu akan dikirim ke admin via WhatsApp
                  </p>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
