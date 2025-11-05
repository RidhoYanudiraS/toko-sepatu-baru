/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { type Category, type ProductColor } from "@/lib/supabase";
import ImageUpload from "@/components/ImageUpload";
import { Plus, X, Palette } from "lucide-react";
import { useState } from "react";

interface ProductFormDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  editingProduct: any;
  formData: any;
  setFormData: (data: any) => void;
  sizes: { size: string; stock: number }[];
  setSizes: (sizes: { size: string; stock: number }[]) => void;
  colors: Partial<ProductColor>[];
  setColors: (colors: Partial<ProductColor>[]) => void;
  categories: Category[];
  onSubmit: (e: React.FormEvent) => void;
  onImageUpload: (url: string, publicId?: string) => void;
  onImageRemove: () => void;
  onGenerateSKU: () => void;
}

export default function ProductFormDialog({
  isOpen,
  onOpenChange,
  editingProduct,
  formData,
  setFormData,
  sizes,
  setSizes,
  colors,
  setColors,
  categories,
  onSubmit,
  onImageUpload,
  onImageRemove,
  onGenerateSKU,
}: ProductFormDialogProps) {
  const [newColor, setNewColor] = useState<Partial<ProductColor>>({
    color_name: "",
    color_hex: "#000000",
    image_url: "",
    is_default: false,
    display_order: 0,
  });
  const [isAddingColor, setIsAddingColor] = useState(false);

  const handleAddColor = () => {
    if (!newColor.color_name?.trim() || !newColor.image_url) {
      alert("Please provide color name and image");
      return;
    }

    setColors([
      ...colors,
      {
        ...newColor,
        display_order: colors.length,
        is_default: colors.length === 0, // First color is default
      },
    ]);

    setNewColor({
      color_name: "",
      color_hex: "#000000",
      image_url: "",
      is_default: false,
      display_order: 0,
    });
    setIsAddingColor(false);
  };

  const handleRemoveColor = (index: number) => {
    const updatedColors = colors.filter((_, i) => i !== index);
    // Re-index display_order
    const reIndexed = updatedColors.map((c, i) => ({
      ...c,
      display_order: i,
      is_default: i === 0 ? true : c.is_default && i === 0,
    }));
    setColors(reIndexed);
  };

  const handleSetDefaultColor = (index: number) => {
    const updatedColors = colors.map((c, i) => ({
      ...c,
      is_default: i === index,
    }));
    setColors(updatedColors);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {editingProduct ? "Edit Product" : "Add New Product"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-6">
          {/* Main Product Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Main Product Image (Optional if using color variants)
            </label>
            <ImageUpload
              value={formData.image_url}
              onChange={onImageUpload}
              onRemove={onImageRemove}
            />
          </div>

          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product Name *
              </label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter product name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brand *
              </label>
              <Input
                value={formData.brand}
                onChange={(e) =>
                  setFormData({ ...formData, brand: e.target.value })
                }
                placeholder="Enter brand name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                SKU *
              </label>
              <div className="flex gap-2">
                <Input
                  value={formData.sku}
                  onChange={(e) =>
                    setFormData({ ...formData, sku: e.target.value })
                  }
                  placeholder="Enter SKU"
                  required
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={onGenerateSKU}
                >
                  Generate
                </Button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <Select
                value={formData.category_id}
                onValueChange={(value) =>
                  setFormData({ ...formData, category_id: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Category</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price (IDR) *
              </label>
              <Input
                type="number"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                placeholder="Enter price"
                min="0"
                step="1000"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Discount Price (IDR)
              </label>
              <Input
                type="number"
                value={formData.discount_price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    discount_price: e.target.value,
                  })
                }
                placeholder="Enter discount price"
                min="0"
                step="1000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Material
              </label>
              <Input
                value={formData.material}
                onChange={(e) =>
                  setFormData({ ...formData, material: e.target.value })
                }
                placeholder="Enter material"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender
              </label>
              <Select
                value={formData.gender}
                onValueChange={(value) =>
                  setFormData({ ...formData, gender: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Not Specified</SelectItem>
                  <SelectItem value="men">Men</SelectItem>
                  <SelectItem value="women">Women</SelectItem>
                  <SelectItem value="unisex">Unisex</SelectItem>
                  <SelectItem value="kids">Kids</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <Textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Enter product description"
              rows={3}
            />
          </div>

          {/* Color Variants Section */}
          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Color Variants
                </h3>
                <span className="text-sm text-gray-500">({colors.length})</span>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsAddingColor(!isAddingColor)}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Color
              </Button>
            </div>

            {/* Add New Color Form */}
            {isAddingColor && (
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-4">
                <h4 className="font-medium text-gray-900 mb-3">New Color Variant</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Color Name *
                    </label>
                    <Input
                      value={newColor.color_name || ""}
                      onChange={(e) =>
                        setNewColor({ ...newColor, color_name: e.target.value })
                      }
                      placeholder="e.g., Black, White, Red"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Color Hex Code
                    </label>
                    <div className="flex gap-2">
                      <Input
                        type="color"
                        value={newColor.color_hex || "#000000"}
                        onChange={(e) =>
                          setNewColor({ ...newColor, color_hex: e.target.value })
                        }
                        className="w-16 h-10 p-1"
                      />
                      <Input
                        value={newColor.color_hex || "#000000"}
                        onChange={(e) =>
                          setNewColor({ ...newColor, color_hex: e.target.value })
                        }
                        placeholder="#000000"
                        className="flex-1"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Color Image *
                  </label>
                  <ImageUpload
                    value={newColor.image_url || ""}
                    onChange={(url) =>
                      setNewColor({ ...newColor, image_url: url })
                    }
                    onRemove={() =>
                      setNewColor({ ...newColor, image_url: "" })
                    }
                  />
                </div>

                <div className="flex gap-2 mt-4">
                  <Button type="button" onClick={handleAddColor} size="sm">
                    Add Color
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsAddingColor(false)}
                    size="sm"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            {/* Color List */}
            {colors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {colors.map((color, index) => (
                  <div
                    key={index}
                    className={`border-2 rounded-lg p-4 ${
                      color.is_default
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={color.image_url}
                        alt={color.color_name}
                        className="w-20 h-20 object-cover rounded border"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-gray-900">
                            {color.color_name}
                          </h4>
                          {color.is_default && (
                            <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded">
                              Default
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <div
                            className="w-6 h-6 rounded border border-gray-300"
                            style={{ backgroundColor: color.color_hex || "#000000" }}
                          />
                          <span className="text-sm text-gray-600">
                            {color.color_hex || "#000000"}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          {!color.is_default && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => handleSetDefaultColor(index)}
                            >
                              Set Default
                            </Button>
                          )}
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            onClick={() => handleRemoveColor(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500 border-2 border-dashed rounded-lg">
                <Palette className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                <p>No color variants added yet</p>
                <p className="text-sm">Click "Add Color" to create variants</p>
              </div>
            )}
          </div>

          {/* Sizes and Stock */}
          <div className="border-t pt-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Sizes & Stock
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {sizes.map((size, index) => (
                <div key={size.size} className="flex items-center gap-2">
                  <label className="text-xs font-medium w-12">
                    Size {size.size}:
                  </label>
                  <Input
                    type="number"
                    min="0"
                    value={size.stock}
                    onChange={(e) => {
                      const newSizes = [...sizes];
                      newSizes[index].stock =
                        Number.parseInt(e.target.value) || 0;
                      setSizes(newSizes);
                    }}
                    className="w-20"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Switches */}
          <div className="flex gap-6 border-t pt-6">
            <div className="flex items-center space-x-2">
              <Switch
                id="featured"
                checked={formData.is_featured}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, is_featured: checked })
                }
              />
              <label htmlFor="featured" className="text-sm font-medium">
                Featured Product
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="active"
                checked={formData.is_active}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, is_active: checked })
                }
              />
              <label htmlFor="active" className="text-sm font-medium">
                Active
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-4 border-t pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {editingProduct ? "Update Product" : "Create Product"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}