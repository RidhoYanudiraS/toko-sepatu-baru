import { useNavigate } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useWishlist } from "@/contexts/WishlistContext";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function WishlistPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, loading, toggleWishlist } = useWishlist();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Heart className="mx-auto h-16 w-16 text-gray-300 mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">My Wishlist</h2>
          <p className="text-gray-600 mb-6">
            Please log in to view your wishlist.
          </p>
          <Button
            onClick={() =>
              navigate("/login", {
                state: { from: { pathname: "/wishlist" } },
              })
            }
          >
            Log In
          </Button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Heart className="mx-auto h-20 w-20 text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Your wishlist is empty
          </h2>
          <p className="text-gray-600 mb-8">
            Save products you love by clicking the heart icon on any product.
          </p>
          <Button onClick={() => navigate("/products")}>Browse Products</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
          <p className="text-gray-600 mt-1">
            {items.length} saved item{items.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map(({ product, product_id }) => {
            const discountPct = product.discount_price
              ? Math.round(
                  ((product.price - product.discount_price) / product.price) *
                    100
                )
              : 0;

            return (
              <div
                key={product_id}
                className="bg-white rounded-sm shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={product.image_url || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-56 object-cover cursor-pointer"
                    onClick={() => navigate(`/products/${product.id}`)}
                  />
                  {product.is_featured && (
                    <Badge className="absolute top-2 left-2 bg-blue-500">
                      Featured
                    </Badge>
                  )}
                  {discountPct > 0 && (
                    <Badge className="absolute top-2 right-2 bg-red-500">
                      -{discountPct}%
                    </Badge>
                  )}
                  <button
                    onClick={() => toggleWishlist(product_id)}
                    className="absolute bottom-2 right-2 p-2 bg-white rounded-full shadow-sm hover:bg-red-50 transition-colors"
                    title="Remove from wishlist"
                  >
                    <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                  </button>
                </div>

                <div className="p-4">
                  <h3
                    className="font-semibold text-gray-900 mb-1 cursor-pointer hover:text-blue-600 truncate"
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">{product.brand}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      {product.discount_price ? (
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-red-600">
                            {formatPrice(product.discount_price)}
                          </span>
                          <span className="text-sm text-gray-400 line-through">
                            {formatPrice(product.price)}
                          </span>
                        </div>
                      ) : (
                        <span className="font-bold text-gray-900">
                          {formatPrice(product.price)}
                        </span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      onClick={() => navigate(`/products/${product.id}`)}
                    >
                      <ShoppingBag className="h-3.5 w-3.5 mr-1" />
                      Buy
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
