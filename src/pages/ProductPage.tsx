import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase, type Product, type Category } from "../lib/supabase";
import ProductCard from "../components/ProductCard";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Search, X, SlidersHorizontal } from "lucide-react";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/5] bg-gray-200 rounded-2xl mb-3" />
      <div className="h-3 bg-gray-200 rounded w-1/3 mb-2" />
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
      <div className="h-4 bg-gray-200 rounded w-1/2" />
    </div>
  );
}

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all"
  );
  const [selectedGender, setSelectedGender] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => { fetchCategories(); }, []);

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, selectedGender, sortBy, searchTerm]);

  const fetchCategories = async () => {
    try {
      const { data } = await supabase
        .from("categories")
        .select("*")
        .eq("is_active", true)
        .order("name");
      setCategories(data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let query = supabase.from("products").select("*").eq("is_active", true);

      if (selectedCategory && selectedCategory !== "all")
        query = query.eq("category_id", selectedCategory);

      if (selectedGender && selectedGender !== "all")
        query = query.eq("gender", selectedGender);

      if (searchTerm)
        query = query.or(
          `name.ilike.%${searchTerm}%,brand.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`
        );

      switch (sortBy) {
        case "price_asc":  query = query.order("price", { ascending: true }); break;
        case "price_desc": query = query.order("price", { ascending: false }); break;
        case "newest":     query = query.order("created_at", { ascending: false }); break;
        default:           query = query.order("name", { ascending: true });
      }

      const { data } = await query;
      setProducts(data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setSelectedCategory("all");
    setSelectedGender("all");
    setSearchTerm("");
    setSortBy("name");
    setSearchParams({});
  };

  const activeFiltersCount = [
    selectedCategory !== "all" ? selectedCategory : null,
    selectedGender !== "all" ? selectedGender : null,
    searchTerm,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-white">

      {/* ─── Hero banner ──────────────────────────────────────────────────── */}
      <section className="bg-gray-950 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-3">
              Koleksi Lengkap
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Temukan Sepatu <span className="text-amber-400">Impianmu</span>
            </h1>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4 pointer-events-none" />
              <Input
                placeholder="Cari nama, brand, atau deskripsi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-11 pr-10 h-12 bg-white/10 border-white/10 text-white placeholder:text-gray-500 rounded-xl focus-visible:ring-amber-500 focus-visible:border-amber-500"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Filters bar ─────────────────────────────────────────────────── */}
      <div className="border-b border-gray-100 bg-white sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 py-3 overflow-x-auto scrollbar-none">

            {/* Category pills */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-150 border
                  ${selectedCategory === "all"
                    ? "bg-gray-900 text-white border-gray-900"
                    : "bg-white text-gray-600 border-gray-200 hover:border-gray-900 hover:text-gray-900"
                  }`}
              >
                Semua
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-150 border
                    ${selectedCategory === cat.id
                      ? "bg-gray-900 text-white border-gray-900"
                      : "bg-white text-gray-600 border-gray-200 hover:border-gray-900 hover:text-gray-900"
                    }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Divider */}
            <div className="h-5 w-px bg-gray-200 shrink-0 mx-1" />

            {/* Gender */}
            <Select value={selectedGender} onValueChange={setSelectedGender}>
              <SelectTrigger className="w-36 h-9 rounded-full border-gray-200 text-sm shrink-0 bg-white">
                <SelectValue placeholder="Gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Gender</SelectItem>
                <SelectItem value="men">Men</SelectItem>
                <SelectItem value="women">Women</SelectItem>
                <SelectItem value="unisex">Unisex</SelectItem>
                <SelectItem value="kids">Kids</SelectItem>
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-44 h-9 rounded-full border-gray-200 text-sm shrink-0 bg-white">
                <SlidersHorizontal className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Nama A–Z</SelectItem>
                <SelectItem value="price_asc">Harga: Terendah</SelectItem>
                <SelectItem value="price_desc">Harga: Tertinggi</SelectItem>
                <SelectItem value="newest">Terbaru</SelectItem>
              </SelectContent>
            </Select>

            {/* Clear */}
            {activeFiltersCount > 0 && (
              <motion.button
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={clearFilters}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium text-red-600 border border-red-200 hover:bg-red-50 whitespace-nowrap shrink-0 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
                Reset ({activeFiltersCount})
              </motion.button>
            )}
          </div>
        </div>
      </div>

      {/* ─── Content ─────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Active filter chips */}
        {activeFiltersCount > 0 && (
          <motion.div
            className="flex flex-wrap gap-2 mb-6"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {searchTerm && (
              <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-medium px-3 py-1.5 rounded-full">
                "{searchTerm}"
                <button onClick={() => setSearchTerm("")} className="hover:text-red-600 transition-colors">
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            {selectedCategory !== "all" && (
              <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full">
                {categories.find((c) => c.id === selectedCategory)?.name}
                <button onClick={() => setSelectedCategory("all")} className="hover:text-red-600 transition-colors">
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            {selectedGender !== "all" && (
              <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 capitalize rounded-full">
                {selectedGender}
                <button onClick={() => setSelectedGender("all")} className="hover:text-red-600 transition-colors">
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
          </motion.div>
        )}

        {/* Loading skeleton */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : products.length === 0 ? (
          /* Empty state */
          <motion.div
            className="flex flex-col items-center justify-center py-24 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-5">
              <Search className="h-8 w-8 text-gray-300" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Produk tidak ditemukan
            </h2>
            <p className="text-gray-400 text-sm mb-6 max-w-xs">
              Coba ubah kata kunci atau reset filter untuk melihat semua produk.
            </p>
            <Button
              onClick={clearFilters}
              className="rounded-full bg-gray-900 hover:bg-gray-700 text-white px-6"
            >
              Reset Semua Filter
            </Button>
          </motion.div>
        ) : (
          <>
            {/* Count */}
            <motion.p
              className="text-sm text-gray-400 mb-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Menampilkan <span className="font-semibold text-gray-700">{products.length}</span> produk
            </motion.p>

            {/* Grid */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              {products.map((product) => (
                <motion.div key={product.id} variants={fadeInUp}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
