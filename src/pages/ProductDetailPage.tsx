import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { supabase, type Product, type ProductSize, type ProductColor } from "../lib/supabase";
import { useCart } from "../hooks/use-cart";
import { Button } from "../components/ui/button";
import { Minus, Plus, ShoppingCart, Share2, ChevronLeft, Heart, Shield, Truck, RefreshCw, CheckCircle2 } from "lucide-react";
import { useToast } from "../hooks/use-toast";
import ProductCarousel from "../components/ProductCarousel";
import ProductReviews from "../components/ProductReviews";
import { useWishlist } from "../contexts/WishlistContext";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const TRUST_BADGES = [
  { icon: Shield, label: "100% Original" },
  { icon: Truck, label: "Gratis Ongkir" },
  { icon: RefreshCw, label: "7 Hari Return" },
];

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addItem, getItemQuantity } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState<Product | null>(null);
  const [colors, setColors] = useState<ProductColor[]>([]);
  const [sizes, setSizes] = useState<ProductSize[]>([]);
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (id) fetchProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data: productData, error: productError } = await supabase
        .from("products").select("*").eq("id", id).eq("is_active", true).single();
      if (productError) throw productError;

      const { data: colorsData, error: colorsError } = await supabase
        .from("product_colors").select("*").eq("product_id", id).eq("is_active", true).order("display_order");
      if (colorsError) throw colorsError;

      const { data: sizesData, error: sizesError } = await supabase
        .from("product_sizes").select("*").eq("product_id", id).gt("stock", 0).order("size");
      if (sizesError) throw sizesError;

      setProduct(productData);
      setColors(colorsData || []);
      setSizes(sizesData || []);

      if (colorsData && colorsData.length > 0) {
        const defaultColor = colorsData.find((c) => c.is_default) || colorsData[0];
        setSelectedColor(defaultColor);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      toast({ title: "Error", description: "Failed to load product details", variant: "destructive" });
      navigate("/products");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return toast({ title: "Error", description: "Product not found", variant: "destructive" });
    if (!selectedSize) return toast({ title: "Pilih Ukuran", description: "Pilih ukuran dulu sebelum menambahkan ke keranjang", variant: "destructive" });
    if (quantity <= 0) return toast({ title: "Jumlah Tidak Valid", description: "Jumlah minimal 1", variant: "destructive" });

    const selectedSizeData = sizes.find((s) => s.size === selectedSize);
    if (!selectedSizeData) return toast({ title: "Ukuran Tidak Tersedia", description: "Pilih ukuran yang valid", variant: "destructive" });
    if (selectedSizeData.stock < quantity)
      return toast({ title: "Stok Tidak Cukup", description: `Hanya tersisa ${selectedSizeData.stock} item`, variant: "destructive" });

    const currentQty = getItemQuantity(product.id, selectedSize);
    if (currentQty + quantity > selectedSizeData.stock)
      return toast({ title: "Stok Tidak Cukup", description: `Kamu sudah punya ${currentQty} di keranjang, maks ${selectedSizeData.stock}`, variant: "destructive" });

    try {
      addItem({ product, size: selectedSize, quantity, color: selectedColor?.color_name });
      toast({ title: "Ditambahkan!", description: `${product.name} (Size ${selectedSize}) masuk ke keranjang.` });
      setQuantity(1);
      setSelectedSize("");
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast({ title: "Error", description: "Gagal menambahkan ke keranjang", variant: "destructive" });
    }
  };

  const handleShareProduct = () => {
    if (!product) return;
    const url = `https://wa.me/?text=${encodeURIComponent(
      `Cek produk ini: ${product.name} - ${formatPrice(product.price)}\n\n${product.description} di ${window.location.href}`
    )}`;
    window.open(url, "_blank");
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(price);

  // ── Loading ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
            <div className="aspect-square bg-gray-100 rounded-3xl" />
            <div className="space-y-4 py-4">
              <div className="h-3 bg-gray-100 rounded w-1/4" />
              <div className="h-8 bg-gray-100 rounded w-3/4" />
              <div className="h-8 bg-gray-100 rounded w-1/2" />
              <div className="h-24 bg-gray-100 rounded mt-4" />
              <div className="flex gap-2 mt-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-10 w-16 bg-gray-100 rounded-full" />
                ))}
              </div>
              <div className="h-12 bg-gray-100 rounded-full mt-6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Not found ──────────────────────────────────────────────────────────────
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Produk tidak ditemukan</h2>
          <Button onClick={() => navigate("/products")} className="rounded-full bg-gray-900 hover:bg-gray-700 text-white px-8">
            Kembali ke Produk
          </Button>
        </div>
      </div>
    );
  }

  const discountPercentage = product.discount_price
    ? Math.round(((product.price - product.discount_price) / product.price) * 100)
    : 0;

  const currentImage = selectedColor?.image_url || product.image_url;
  const selectedSizeData = sizes.find((s) => s.size === selectedSize);
  const maxQty = selectedSizeData?.stock || 99;
  const inWishlist = isInWishlist(product.id);

  return (
    <div className="min-h-screen bg-white">

      {/* ─── Breadcrumb / back ────────────────────────────────────────────── */}
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-12">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-900 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Kembali
            </button>
          </div>
        </div>
      </div>

      {/* ─── Main content ─────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >

          {/* ── Left: Image ─────────────────────────────────────────────── */}
          <motion.div variants={fadeInUp} className="relative">
            <div className="relative aspect-square bg-gray-100 rounded-3xl overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImage}
                  src={currentImage || "/placeholder.svg"}
                  alt={`${product.name}${selectedColor ? ` - ${selectedColor.color_name}` : ""}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.is_featured && (
                  <span className="bg-amber-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                    Unggulan
                  </span>
                )}
                {discountPercentage > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Disc. -{discountPercentage}%
                  </span>
                )}
              </div>

              {/* Wishlist overlay button */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm
                  ${inWishlist ? "bg-red-500 text-white" : "bg-white/90 text-gray-400 hover:text-red-500 backdrop-blur-sm"}`}
                title={inWishlist ? "Hapus dari wishlist" : "Tambah ke wishlist"}
              >
                <Heart className={`h-5 w-5 ${inWishlist ? "fill-white" : ""}`} />
              </button>
            </div>

            {/* Trust badges strip */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              {TRUST_BADGES.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1.5 py-3 bg-gray-50 rounded-2xl"
                >
                  <Icon className="h-4 w-4 text-gray-400" />
                  <span className="text-xs font-medium text-gray-500">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Right: Info & controls ───────────────────────────────────── */}
          <motion.div variants={stagger} className="flex flex-col gap-6">

            {/* Brand + name + price */}
            <motion.div variants={fadeInUp}>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
                {product.brand}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mb-4">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-3 flex-wrap">
                {product.discount_price ? (
                  <>
                    <span className="text-3xl font-bold text-gray-900">
                      {formatPrice(product.discount_price)}
                    </span>
                    <span className="text-lg text-gray-400 line-through">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-sm font-semibold text-green-600 bg-green-50 px-2.5 py-0.5 rounded-full">
                      Hemat {formatPrice(product.price - product.discount_price)}
                    </span>
                  </>
                ) : (
                  <span className="text-3xl font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>
            </motion.div>

            {/* Description */}
            {product.description && (
              <motion.p variants={fadeInUp} className="text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-5">
                {product.description}
              </motion.p>
            )}

            {/* Product meta */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {[
                { label: "SKU", value: product.sku },
                product.material ? { label: "Material", value: product.material } : null,
                product.gender ? { label: "Gender", value: product.gender } : null,
              ].filter(Boolean).map((row) => (
                <div key={row!.label} className="flex items-center gap-1.5">
                  <span className="text-gray-400">{row!.label}:</span>
                  <span className="font-medium text-gray-700 capitalize">{row!.value}</span>
                </div>
              ))}
            </motion.div>

            {/* Color selection */}
            {colors.length > 0 && (
              <motion.div variants={fadeInUp}>
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-3">
                  Warna{selectedColor ? ` — ${selectedColor.color_name}` : ""}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {colors.map((color) => (
                    <motion.button
                      key={color.id}
                      onClick={() => setSelectedColor(color)}
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.92 }}
                      title={color.color_name}
                      className={`w-8 h-8 rounded-full border-2 transition-all duration-150
                        ${selectedColor?.id === color.id
                          ? "ring-2 ring-offset-2 ring-amber-500 border-transparent scale-110"
                          : "border-gray-200 hover:border-gray-400"
                        }`}
                      style={{ backgroundColor: color.color_hex || "#cccccc" }}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Size selection */}
            <motion.div variants={fadeInUp}>
              <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-3">
                Ukuran{selectedSizeData ? ` — Stok: ${selectedSizeData.stock}` : ""}
              </p>
              {sizes.length === 0 ? (
                <p className="text-sm font-semibold text-red-500">Stok habis</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size.size)}
                      className={`h-10 min-w-[3rem] px-4 rounded-full text-sm font-semibold border-2 transition-all duration-150
                        ${selectedSize === size.size
                          ? "bg-gray-900 text-white border-gray-900"
                          : "bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-gray-900"
                        }`}
                    >
                      {size.size}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Quantity + CTA */}
            <motion.div variants={fadeInUp} className="space-y-3 pt-1">
              {/* Qty controls */}
              <div className="flex items-center gap-4">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500 w-20">Jumlah</p>
                <div className="flex items-center gap-1 bg-gray-100 rounded-full p-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white hover:shadow-sm transition-all"
                  >
                    <Minus className="h-3.5 w-3.5 text-gray-600" />
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white hover:shadow-sm transition-all"
                  >
                    <Plus className="h-3.5 w-3.5 text-gray-600" />
                  </button>
                </div>
                {selectedSizeData && (
                  <span className="text-xs text-gray-400">
                    {selectedSizeData.stock} tersedia
                  </span>
                )}
              </div>

              {/* Add to cart + share */}
              <div className="flex gap-3">
                <Button
                  onClick={handleAddToCart}
                  disabled={sizes.length === 0}
                  className="flex-1 h-12 bg-gray-900 hover:bg-gray-700 text-white rounded-full font-semibold gap-2 transition-all duration-200 disabled:opacity-40"
                >
                  {sizes.length === 0 ? (
                    "Stok Habis"
                  ) : (
                    <>
                      <ShoppingCart className="h-4 w-4" />
                      Tambah ke Keranjang
                    </>
                  )}
                </Button>
                <button
                  onClick={handleShareProduct}
                  className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-gray-900 hover:text-gray-900 transition-all duration-150"
                  title="Bagikan produk"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>

              {/* Size reminder */}
              {!selectedSize && sizes.length > 0 && (
                <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-4 py-2.5 flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  Pilih ukuran untuk melanjutkan
                </p>
              )}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ─── Reviews ──────────────────────────────────────────────────────── */}
        <motion.div
          className="mt-16 pt-8 border-t border-gray-100"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <ProductReviews productId={product.id} />
        </motion.div>

        {/* ─── Related products ─────────────────────────────────────────────── */}
        {product.category_id && (
          <motion.div
            className="mt-12"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <ProductCarousel currentProductId={product.id} categoryId={product.category_id} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
