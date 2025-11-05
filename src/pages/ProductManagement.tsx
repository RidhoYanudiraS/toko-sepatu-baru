/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { supabase, type Product, type Category, type ProductColor } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ProductFilters from "@/components/ProductFilters";
import ProductFormDialog from "@/components/ProductFormDialog";
import ProductTable from "@/components/ProductTable";

export default function ProductManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [colors, setColors] = useState<Partial<ProductColor>[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    brand: "",
    category_id: "",
    price: "",
    discount_price: "",
    sku: "",
    color: "",
    material: "",
    gender: "",
    is_featured: false,
    is_active: true,
    image_url: "",
  });

  const [sizes, setSizes] = useState<{ size: string; stock: number }[]>([
    { size: "38", stock: 0 },
    { size: "39", stock: 0 },
    { size: "40", stock: 0 },
    { size: "41", stock: 0 },
    { size: "42", stock: 0 },
    { size: "43", stock: 0 },
    { size: "44", stock: 0 },
  ]);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [searchTerm, selectedCategory]);

  const fetchData = async () => {
    try {
      const [productsData, categoriesData] = await Promise.all([
        supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("categories")
          .select("*")
          .eq("is_active", true)
          .order("name"),
      ]);

      setProducts(productsData.data || []);
      setCategories(categoriesData.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      let query = supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (selectedCategory && selectedCategory !== "all") {
        query = query.eq("category_id", selectedCategory);
      }

      if (searchTerm) {
        query = query.or(
          `name.ilike.%${searchTerm}%,brand.ilike.%${searchTerm}%,sku.ilike.%${searchTerm}%`
        );
      }

      const { data } = await query;
      setProducts(data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      brand: "",
      category_id: "",
      price: "",
      discount_price: "",
      sku: "",
      color: "",
      material: "",
      gender: "",
      is_featured: false,
      is_active: true,
      image_url: "",
    });
    setSizes([
      { size: "38", stock: 0 },
      { size: "39", stock: 0 },
      { size: "40", stock: 0 },
      { size: "41", stock: 0 },
      { size: "42", stock: 0 },
      { size: "43", stock: 0 },
      { size: "44", stock: 0 },
    ]);
    setColors([]);
    setEditingProduct(null);
  };

  const handleEdit = async (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description || "",
      brand: product.brand,
      category_id: product.category_id || "",
      price: product.price.toString(),
      discount_price: product.discount_price?.toString() || "",
      sku: product.sku,
      color: product.color || "",
      material: product.material || "",
      gender: product.gender || "",
      is_featured: product.is_featured,
      is_active: product.is_active,
      image_url: product.image_url || "",
    });

    try {
      const { data: sizesData } = await supabase
        .from("product_sizes")
        .select("*")
        .eq("product_id", product.id);

      const sizesMap = new Map(sizesData?.map((s) => [s.size, s.stock]) || []);
      setSizes([
        { size: "38", stock: sizesMap.get("38") || 0 },
        { size: "39", stock: sizesMap.get("39") || 0 },
        { size: "40", stock: sizesMap.get("40") || 0 },
        { size: "41", stock: sizesMap.get("41") || 0 },
        { size: "42", stock: sizesMap.get("42") || 0 },
        { size: "43", stock: sizesMap.get("43") || 0 },
        { size: "44", stock: sizesMap.get("44") || 0 },
      ]);

      const { data: colorsData } = await supabase
        .from("product_colors")
        .select("*")
        .eq("product_id", product.id)
        .order("display_order");

      setColors(colorsData || []);
    } catch (error) {
      console.error("Error fetching product sizes:", error);
    }

    setIsDialogOpen(true);
  };

  const handleImageUpload = (url: string) => {
    setFormData({
      ...formData,
      image_url: url,
    });
  };

  const handleImageRemove = () => {
    setFormData({
      ...formData,
      image_url: "",
    });
  };

  const generateSKU = () => {
    const brand = formData.brand
      .toUpperCase()
      .replace(/\s+/g, "")
      .substring(0, 4);
    const name = formData.name
      .toUpperCase()
      .replace(/\s+/g, "")
      .substring(0, 4);
    const random = Math.random().toString(36).substring(2, 5).toUpperCase();
    setFormData({ ...formData, sku: `${brand}-${name}-${random}` });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validations
    if (!formData.name.trim()) {
      toast({
        title: "Error",
        description: "Product name is required",
        variant: "destructive",
      });
      return;
    }

    if (!formData.brand.trim()) {
      toast({
        title: "Error",
        description: "Brand name is required",
        variant: "destructive",
      });
      return;
    }

    if (!formData.price || Number.parseFloat(formData.price) <= 0) {
      toast({
        title: "Error",
        description: "Price must be a positive number",
        variant: "destructive",
      });
      return;
    }

    if (!formData.sku.trim()) {
      toast({
        title: "Error",
        description: "SKU is required",
        variant: "destructive",
      });
      return;
    }

    try {
      const productData = {
        name: formData.name.trim(),
        description: formData.description.trim() || null,
        brand: formData.brand.trim(),
        category_id: formData.category_id || null,
        price: Number.parseFloat(formData.price),
        discount_price: formData.discount_price
          ? Number.parseFloat(formData.discount_price)
          : null,
        sku: formData.sku.trim(),
        color: formData.color.trim() || null,
        material: formData.material.trim() || null,
        gender: formData.gender || null,
        is_featured: formData.is_featured,
        is_active: formData.is_active,
        image_url: formData.image_url || null,
      };

      let productId: string;

      if (editingProduct) {
        const { error } = await supabase
          .from("products")
          .update(productData)
          .eq("id", editingProduct.id);

        if (error) throw error;
        productId = editingProduct.id;
        toast({
          title: "Product Updated",
          description: "Product updated successfully!",
        });
      } else {
        const { data, error } = await supabase
          .from("products")
          .insert(productData)
          .select()
          .single();

        if (error) throw error;
        productId = data.id;
        toast({
          title: "Product Created",
          description: "Product created successfully!",
        });
      }

      // Update sizes
      await supabase.from("product_sizes").delete().eq("product_id", productId);

      const sizesToInsert = sizes
        .filter((size) => size.stock > 0)
        .map((size) => ({
          product_id: productId,
          size: size.size,
          stock: size.stock,
        }));

      if (sizesToInsert.length > 0) {
        const { error: sizesError } = await supabase
          .from("product_sizes")
          .insert(sizesToInsert);
        if (sizesError) throw sizesError;
      }

      // Update colors
      await supabase.from("product_colors").delete().eq("product_id", productId);

      if (colors.length > 0) {
        const colorsToInsert = colors.map((color) => ({
          product_id: productId,
          color_name: color.color_name!,
          color_hex: color.color_hex || "#000000",
          image_url: color.image_url!,
          is_default: color.is_default || false,
          display_order: color.display_order || 0,
          is_active: true,
        }));

        const { error: colorsError } = await supabase
          .from("product_colors")
          .insert(colorsToInsert);
        if (colorsError) throw colorsError;
      }

      setIsDialogOpen(false);
      resetForm();
      fetchProducts();
    } catch (error: any) {
      console.error("Error saving product:", error);
      if (error.code === "23505") {
        toast({
          title: "SKU Already Exists",
          description: "Please use a different SKU for this product.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: error.message || "An error occurred while saving the product.",
          variant: "destructive",
        });
      }
    }
  };

  const handleDelete = async (product: Product) => {
    if (!confirm(`Are you sure you want to delete "${product.name}"?`)) return;

    try {
      const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", product.id);

      if (error) throw error;

      toast({
        title: "Product Deleted",
        description: "Product deleted successfully!",
      });
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
      toast({
        title: "Error",
        description: "An error occurred while deleting the product.",
        variant: "destructive",
      });
    }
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
      <div className="p-8">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-300 border-t-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Product Management
            </h1>
            <p className="text-gray-600 mt-1">
              Manage your shoe inventory
            </p>
          </div>

          <Button
            onClick={() => {
              resetForm();
              setIsDialogOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        </div>

        <ProductFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={categories}
          totalProducts={products.length}
        />

        <ProductTable
          products={products}
          categories={categories}
          onEdit={handleEdit}
          onDelete={handleDelete}
          formatPrice={formatPrice}
        />

        <ProductFormDialog
          isOpen={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          editingProduct={editingProduct}
          formData={formData}
          setFormData={setFormData}
          sizes={sizes}
          setSizes={setSizes}
          colors={colors}
          setColors={setColors}
          categories={categories}
          onSubmit={handleSubmit}
          onImageUpload={handleImageUpload}
          onImageRemove={handleImageRemove}
          onGenerateSKU={generateSKU}
        />
      </div>
    </div>
  );
}