import { Link, useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import type { Product } from "../lib/supabase";
import { Badge } from "./ui/badge";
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

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const discountPercentage = product.discount_price
    ? Math.round(
        ((product.price - product.discount_price) / product.price) * 100
      )
    : 0;

  const wishlisted = isInWishlist(product.id);

  const handleWishlistClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate("/login", {
        state: { from: { pathname: `/products/${product.id}` } },
      });
      return;
    }
    await toggleWishlist(product.id);
    toast({
      title: wishlisted ? "Removed from Wishlist" : "Added to Wishlist",
      description: wishlisted
        ? `${product.name} removed from your wishlist.`
        : `${product.name} saved to your wishlist.`,
    });
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className="block overflow-hidden bg-white rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <div className="relative">
        <img
          src={product.image_url || "/placeholder.svg?height=300&width=300"}
          alt={product.name}
          className="w-full h-64 object-cover"
        />
        {product.is_featured && (
          <Badge className="absolute top-2 left-2 bg-blue-500">Featured</Badge>
        )}
        {discountPercentage > 0 && (
          <Badge className="absolute top-2 right-2 bg-red-500">
            -{discountPercentage}%
          </Badge>
        )}
        <button
          onClick={handleWishlistClick}
          className="absolute bottom-2 right-2 p-2 bg-white/90 rounded-full shadow-sm hover:bg-white transition-colors"
          title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              wishlisted
                ? "fill-red-500 text-red-500"
                : "text-gray-400 hover:text-red-400"
            }`}
          />
        </button>
      </div>
      <div className="p-4">
        <div className="mb-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600">{product.brand}</p>
        </div>
        {product.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-1">
            {product.description}
          </p>
        )}
        <div className="flex items-center justify-between mb-3">
          <div className="flex flex-col">
            {product.discount_price ? (
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg font-bold text-red-600">
                  {formatPrice(product.discount_price)}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(product.price)}
                </span>
              </div>
            ) : (
              <span className="text-lg font-bold text-gray-900">
                {formatPrice(product.price)}
              </span>
            )}
            <div className="flex flex-col items-start text-xs text-gray-500">
              {product.gender && (
                <span className="capitalize">{product.gender}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
