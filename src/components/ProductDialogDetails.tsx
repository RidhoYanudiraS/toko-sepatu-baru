/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase, type Product, type ProductSize, type ProductColor } from "@/lib/supabase";
import {
  Tag,
  Palette,
  Ruler,
  Info,
  Star,
  Calendar,
} from "lucide-react";

interface ProductDetailsDialogProps {
  product: Product | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ProductDetailsDialog({
  product,
  isOpen,
  onOpenChange,
}: ProductDetailsDialogProps) {
  const [sizes, setSizes] = useState<ProductSize[]>([]);
  const [colors, setColors] = useState<ProductColor[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product && isOpen) {
      fetchProductDetails();
    }
  }, [product, isOpen]);

  const fetchProductDetails = async () => {
    if (!product) return;

    try {
      setLoading(true);

      // Fetch sizes
      const { data: sizesData } = await supabase
        .from("product_sizes")
        .select("*")
        .eq("product_id", product.id)
        .order("size");

      // Fetch colors
      const { data: colorsData } = await supabase
        .from("product_colors")
        .select("*")
        .eq("product_id", product.id)
        .order("display_order");

      setSizes(sizesData || []);
      setColors(colorsData || []);
    } catch (error) {
      console.error("Error fetching product details:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const totalStock = sizes.reduce((sum, size) => sum + size.stock, 0);
  const discountPercentage = product?.discount_price
    ? Math.round(
        ((product.price - product.discount_price) / product.price) * 100
      )
    : 0;

  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Product Details</DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading product details...</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Product Header with Image */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Main Image */}
              <div className="md:col-span-1">
                <div className="relative">
                  <img
                    src={product.image_url || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-64 object-cover rounded-lg border"
                  />
                  {product.is_featured && (
                    <Badge className="absolute top-2 left-2 bg-blue-600">
                      <Star className="h-3 w-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                  {discountPercentage > 0 && (
                    <Badge className="absolute top-2 right-2 bg-red-600">
                      -{discountPercentage}%
                    </Badge>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="md:col-span-2 space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {product.name}
                  </h2>
                  <p className="text-lg text-gray-600">{product.brand}</p>
                </div>

                {/* Price */}
                <div className="flex items-center gap-4">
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

                {/* Description */}
                {product.description && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-700">{product.description}</p>
                  </div>
                )}

                {/* Status Badges */}
                <div className="flex gap-2">
                  <Badge variant={product.is_active ? "default" : "secondary"}>
                    {product.is_active ? "Active" : "Inactive"}
                  </Badge>
                  {product.is_featured && (
                    <Badge variant="outline">Featured</Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Product Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Basic Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Info className="h-4 w-4" />
                    Product Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">SKU:</span>
                    <span className="font-semibold font-mono">{product.sku}</span>
                  </div>
                  {product.material && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Material:</span>
                      <span className="font-semibold">{product.material}</span>
                    </div>
                  )}
                  {product.gender && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Gender:</span>
                      <span className="font-semibold capitalize">{product.gender}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Stock:</span>
                    <span className="font-semibold text-blue-600">{totalStock} units</span>
                  </div>
                </CardContent>
              </Card>

              {/* Dates */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Timestamps
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Created:</span>
                    <span>{formatDate(product.created_at)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last Updated:</span>
                    <span>{formatDate(product.updated_at)}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Color Variants */}
            {colors.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Palette className="h-4 w-4" />
                    Color Variants ({colors.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {colors.map((color) => (
                      <div
                        key={color.id}
                        className={`border-2 rounded-lg p-3 ${
                          color.is_default
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200"
                        }`}
                      >
                        <img
                          src={color.image_url}
                          alt={color.color_name}
                          className="w-full h-24 object-cover rounded mb-2"
                        />
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-gray-900">
                              {color.color_name}
                            </p>
                            {color.is_default && (
                              <Badge className="text-xs">Default</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <div
                              className="w-4 h-4 rounded border border-gray-300"
                              style={{ backgroundColor: color.color_hex || "#000" }}
                            />
                            <span className="text-xs text-gray-600">
                              {color.color_hex || "#000"}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Sizes & Stock */}
            {sizes.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Ruler className="h-4 w-4" />
                    Available Sizes & Stock
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                    {sizes.map((size) => (
                      <div
                        key={size.id}
                        className={`p-4 rounded-lg border-2 text-center ${
                          size.stock > 0
                            ? "border-green-200 bg-green-50"
                            : "border-red-200 bg-red-50"
                        }`}
                      >
                        <p className="text-lg font-bold text-gray-900">
                          {size.size}
                        </p>
                        <p
                          className={`text-sm font-medium ${
                            size.stock > 0 ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {size.stock} {size.stock === 1 ? "unit" : "units"}
                        </p>
                      </div>
                    ))}
                  </div>
                  
                  {/* Stock Summary */}
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-700">Total Stock Across All Sizes:</span>
                      <span className="font-bold text-blue-600 text-lg">
                        {totalStock} units
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* No Colors or Sizes Warning */}
            {colors.length === 0 && sizes.length === 0 && (
              <Card className="bg-yellow-50 border-yellow-200">
                <CardContent className="pt-6">
                  <div className="text-center text-yellow-800">
                    <p className="text-sm">
                      ⚠️ This product has no color variants or sizes configured yet.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* SEO Meta */}
            {(product.meta_title || product.meta_description) && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    SEO Metadata
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  {product.meta_title && (
                    <div>
                      <span className="text-gray-600 block mb-1">Meta Title:</span>
                      <p className="font-medium">{product.meta_title}</p>
                    </div>
                  )}
                  {product.meta_description && (
                    <div>
                      <span className="text-gray-600 block mb-1">Meta Description:</span>
                      <p className="text-gray-700">{product.meta_description}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}