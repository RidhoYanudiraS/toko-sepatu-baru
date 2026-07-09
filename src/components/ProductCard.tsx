import { Link, useNavigate } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "../lib/supabase";
import { useAuth } from "@/hooks/use-auth";
import { useWishlist } from "@/contexts/WishlistContext";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { toast } = useToast();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);

  const discountPercentage = product.discount_price
    ? Math.round(((product.price - product.discount_price) / product.price) * 100)
    : 0;

  const wishlisted = isInWishlist(product.id);

  const handleWishlistClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate("/login", { state: { from: { pathname: `/products/${product.id}` } } });
      return;
    }
    await toggleWishlist(product.id);
    toast({
      title: wishlisted ? "Dihapus dari Wishlist" : "Ditambahkan ke Wishlist",
      description: `${product.name} ${wishlisted ? "dihapus dari" : "disimpan di"} wishlist kamu.`,
    });
  };

  return (
    <Link to={`/products/${product.id}`} className="group block">
      {/* Image container */}
      <div className="relative overflow-hidden rounded-2xl bg-gray-100">
        <div className="aspect-[4/5] overflow-hidden">
          <img
            src={product.image_url || "/placeholder.svg?height=400&width=320"}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        {/* Dim overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

        {/* Badges top-left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discountPercentage > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              Disc. -{discountPercentage}%
            </span>
          )}
          {product.is_featured && (
            <span className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              Featured
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 p-2.5 rounded-full shadow-md backdrop-blur-sm transition-all duration-200 cursor-pointer
            ${wishlisted
              ? "bg-red-500 text-white scale-110"
              : "bg-white/90 text-gray-400 hover:bg-white hover:text-red-500 hover:scale-110"
            }`}
          title={wishlisted ? "Hapus dari wishlist" : "Tambah ke wishlist"}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
        </button>

        {/* Quick view bar — slides up on hover */}
        <div className="absolute bottom-0 inset-x-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
          <div className="bg-gray-900 text-white text-sm font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            Lihat Detail
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="mt-3 px-0.5">
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest mb-1">
          {product.brand}
        </p>
        <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2 mb-2">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-2">
          {product.discount_price ? (
            <>
              <span className="font-bold text-gray-900">
                {formatPrice(product.discount_price)}
              </span>
              <span className="text-xs text-gray-400 line-through">
                {formatPrice(product.price)}
              </span>
            </>
          ) : (
            <span className="font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
        {product.gender && (
          <p className="text-xs text-gray-400 capitalize mt-1">{product.gender}</p>
        )}
      </div>
    </Link>
  );
}
