import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase, type Product, type ProductSize, type ProductColor } from "../lib/supabase";
import { useCart } from "../hooks/use-cart";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Input } from "../components/ui/input";
import { ShoppingCart, Share2, ChevronLeft } from "lucide-react";
import { useToast } from "../hooks/use-toast";
import ProductCarousel from "../components/ProductCarousel";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addItem, getItemQuantity } = useCart();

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
    if (id) {
      fetchProduct();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchProduct = async () => {
    try {
      // Fetch product
      const { data: productData, error: productError } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .eq("is_active", true)
        .single();

      if (productError) throw productError;

      // Fetch colors
      const { data: colorsData, error: colorsError } = await supabase
        .from("product_colors")
        .select("*")
        .eq("product_id", id)
        .eq("is_active", true)
        .order("display_order");

      if (colorsError) throw colorsError;

      // Fetch sizes
      const { data: sizesData, error: sizesError } = await supabase
        .from("product_sizes")
        .select("*")
        .eq("product_id", id)
        .gt("stock", 0)
        .order("size");

      if (sizesError) throw sizesError;

      setProduct(productData);
      setColors(colorsData || []);
      setSizes(sizesData || []);

      // Set default color (first one or marked as default)
      if (colorsData && colorsData.length > 0) {
        const defaultColor = colorsData.find(c => c.is_default) || colorsData[0];
        setSelectedColor(defaultColor);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      toast({
        title: "Error",
        description: "Failed to load product details",
        variant: "destructive",
      });
      navigate("/products");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) {
      toast({
        title: "Error",
        description: "Product not found",
        variant: "destructive",
      });
      return;
    }

    if (!selectedSize) {
      toast({
        title: "Select Size",
        description: "Please select a size before adding to cart",
        variant: "destructive",
      });
      return;
    }

    if (quantity <= 0) {
      toast({
        title: "Invalid Quantity",
        description: "Quantity must be at least 1",
        variant: "destructive",
      });
      return;
    }

    const selectedSizeData = sizes.find((s) => s.size === selectedSize);
    if (!selectedSizeData) {
      toast({
        title: "Size Not Available",
        description: "Please select a valid size",
        variant: "destructive",
      });
      return;
    }

    if (selectedSizeData.stock < quantity) {
      toast({
        title: "Insufficient Stock",
        description: `Only ${selectedSizeData.stock} items available in stock`,
        variant: "destructive",
      });
      return;
    }

    // Check if item already in cart
    const currentQuantityInCart = getItemQuantity(product.id, selectedSize);
    const totalQuantityAfterAdd = currentQuantityInCart + quantity;

    if (totalQuantityAfterAdd > selectedSizeData.stock) {
      toast({
        title: "Insufficient Stock",
        description: `You can only add up to ${selectedSizeData.stock} items of size ${selectedSize}.`,
        variant: "destructive",
      });
      return;
    }

    try {
      addItem({
        product,
        size: selectedSize,
        quantity,
        color: selectedColor?.color_name,
      });

      toast({
        title: "Item Added",
        description: `${product.name} ${selectedColor ? `(${selectedColor.color_name})` : ''} (Size ${selectedSize}) has been added to your cart.`,
      });

      // Reset quantity to 1 after successful add
      setQuantity(1);
      setSelectedSize("");
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast({
        title: "Error",
        description: "Failed to add item to cart",
        variant: "destructive",
      });
    }
  };

  // Share Product via Whatsapp
  const handleShareProduct = () => {
    if (!product) return;
    const url = `https://wa.me/?text=${encodeURIComponent(
      `Check out this product: ${product.name} - ${formatPrice(
        product.price
      )}\n\n${product.description} on ${window.location.href}`
    )}`;
    window.open(url, "_blank");
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Product not found
          </h2>
          <Button onClick={() => navigate("/products")}>
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  const discountPercentage = product.discount_price
    ? Math.round(
      ((product.price - product.discount_price) / product.price) * 100
    )
    : 0;

  // Current display image (from selected color or product default)
  const currentImage = selectedColor?.image_url || product.image_url;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6 text-lg">
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div className="bg-white rounded-sm overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="relative">
              <img
                src={currentImage || "/placeholder.svg?height=600&width=600"}
                alt={`${product.name} ${selectedColor ? `- ${selectedColor.color_name}` : ''}`}
                className="w-full h-96 lg:h-full object-cover"
              />
              {product.is_featured && (
                <Badge className="absolute top-4 left-4 bg-blue-500">
                  Featured
                </Badge>
              )}
              {discountPercentage > 0 && (
                <Badge className="absolute top-4 right-4 bg-red-500">
                  -{discountPercentage}%
                </Badge>
              )}
            </div>

            {/* Product Info */}
            <div className="p-8">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h1>
                <p className="text-lg text-gray-600 mb-4">{product.brand}</p>

                <div className="flex items-center gap-4 mb-4">
                  {product.discount_price ? (
                    <>
                      <span className="text-3xl font-bold text-red-600">
                        {formatPrice(product.discount_price)}
                      </span>
                      <span className="text-xl text-gray-500 line-through">
                        {formatPrice(product.price)}
                      </span>
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-gray-900">
                      {formatPrice(product.price)}
                    </span>
                  )}
                </div>

                {product.description && (
                  <p className="text-gray-700 mb-6">{product.description}</p>
                )}
              </div>

              {/* Product Details */}
              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div>
                  <span className="font-semibold text-gray-900">SKU:</span>
                  <span className="ml-2 text-gray-600">{product.sku}</span>
                </div>
                {product.material && (
                  <div>
                    <span className="font-semibold text-gray-900">
                      Material:
                    </span>
                    <span className="ml-2 text-gray-600">
                      {product.material}
                    </span>
                  </div>
                )}
                {product.gender && (
                  <div>
                    <span className="font-semibold text-gray-900">Gender:</span>
                    <span className="ml-2 text-gray-600 capitalize">
                      {product.gender}
                    </span>
                  </div>
                )}
              </div>

              {/* Color Selection */}
              {colors.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Color: {selectedColor && <span className="font-normal text-gray-600">{selectedColor.color_name}</span>}
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {colors.map((color) => (
                      <Button
                        key={color.id}
                        onClick={() => setSelectedColor(color)}
                        title={color.color_name}
                        variant="outline"
                        size="icon"
                        className={`w-8 h-8 rounded-full p-0 border-2 transition-all ${selectedColor?.id === color.id
                            ? "ring-2 ring-blue-500 ring-offset-2 scale-110"
                            : "hover:scale-105"
                          }`}
                        style={{
                          backgroundColor: color.color_hex || '#cccccc',
                          borderColor: selectedColor?.id === color.id ? '#3b82f6' : '#d1d5db'
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Size
                </label>
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    {sizes.map((size) => (
                      <SelectItem key={size.id} value={size.size}>
                        Size {size.size} ({size.stock} in stock)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Quantity
                </label>
                <Input
                  type="number"
                  min="1"
                  max={sizes.find((s) => s.size === selectedSize)?.stock || 1}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Number.parseInt(e.target.value) || 1)
                  }
                  className="w-24"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-6">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1"
                  disabled={sizes.length === 0}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Add to Cart
                </Button>
                <Button variant="outline" size="icon" onClick={handleShareProduct}>
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>

              {sizes.length === 0 && (
                <p className="text-red-600 text-sm">Out of stock</p>
              )}
            </div>
          </div>
        </div>

        {/* Related Products Carousel */}
        {product.category_id && (
          <ProductCarousel
            currentProductId={product.id}
            categoryId={product.category_id}
          />
        )}
      </div>
    </div>
  );
}