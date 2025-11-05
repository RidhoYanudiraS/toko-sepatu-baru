import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { X, Image as ImageIcon, Loader2, Link as LinkIcon, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  onRemove: () => void;
  folder?: string;
}

export default function ImageUpload({
  value,
  onChange,
  onRemove,
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [imageUrl, setImageUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Cloudinary config - UPDATE THESE VALUES
  const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  const validateFile = (file: File): { isValid: boolean; error?: string } => {
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: "File type not allowed. Use JPG, PNG, GIF, or WebP.",
      };
    }

    if (file.size > maxSize) {
      return {
        isValid: false,
        error: "File too large. Maximum size: 10MB",
      };
    }

    return { isValid: true };
  };

  const validateUrl = (url: string): boolean => {
    try {
      new URL(url);
      return url.match(/\.(jpg|jpeg|png|gif|webp)$/i) !== null;
    } catch {
      return false;
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateFile(file);
    if (!validation.isValid) {
      toast({
        title: "Invalid File",
        description: validation.error,
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);
    formData.append("folder", "products");

    try {
      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
          const progress = Math.round((event.loaded / event.total) * 100);
          setUploadProgress(progress);
        }
      });

      xhr.addEventListener("load", () => {
        if (xhr.status === 200) {
          const result = JSON.parse(xhr.responseText);
          onChange(result.secure_url);
          toast({
            title: "Upload Successful",
            description: "Image uploaded to Cloudinary successfully!",
          });
        } else {
          const error = JSON.parse(xhr.responseText);
          throw new Error(error.error?.message || "Upload failed");
        }
        setIsUploading(false);
        setUploadProgress(0);
      });

      xhr.addEventListener("error", () => {
        throw new Error("Network error occurred during upload");
      });

      xhr.open(
        "POST",
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`
      );
      xhr.send(formData);
    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "Failed to upload image. Try using URL instead.",
        variant: "destructive",
      });
      setIsUploading(false);
      setUploadProgress(0);
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!imageUrl.trim()) {
      toast({
        title: "URL Required",
        description: "Please enter an image URL",
        variant: "destructive",
      });
      return;
    }

    if (!validateUrl(imageUrl)) {
      toast({
        title: "Invalid URL",
        description: "Please enter a valid image URL (jpg, png, gif, webp)",
        variant: "destructive",
      });
      return;
    }

    onChange(imageUrl.trim());
    setImageUrl("");
    toast({
      title: "Image Added",
      description: "Image URL added successfully!",
    });
  };

  const handleRemove = () => {
    onRemove();
    setImageUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-4">
      {value ? (
        <div className="relative group">
          <div className="border-2 border-gray-200 rounded-lg overflow-hidden bg-gray-50">
            <img
              src={value}
              alt="Product"
              className="w-full h-64 object-contain"
            />
          </div>
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all rounded-lg flex items-center justify-center">
            <Button
              type="button"
              variant="destructive"
              size="sm"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={handleRemove}
              disabled={isUploading}
            >
              <X className="h-4 w-4 mr-2" />
              Remove Image
            </Button>
          </div>
        </div>
      ) : (
        <Tabs defaultValue="upload" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upload">
              <Upload className="h-4 w-4 mr-2" />
              Upload File
            </TabsTrigger>
            <TabsTrigger value="url">
              <LinkIcon className="h-4 w-4 mr-2" />
              Image URL
            </TabsTrigger>
          </TabsList>

          {/* Upload Tab */}
          <TabsContent value="upload">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
              onChange={handleFileSelect}
              className="hidden"
              disabled={isUploading}
            />

            <div
              onClick={() => !isUploading && fileInputRef.current?.click()}
              className={`
                border-2 border-dashed rounded-lg p-12
                flex flex-col items-center justify-center
                transition-all
                ${
                  isUploading
                    ? "border-blue-300 bg-blue-50 cursor-not-allowed"
                    : "border-gray-300 hover:border-blue-500 hover:bg-blue-50 cursor-pointer"
                }
              `}
            >
              {isUploading ? (
                <div className="text-center w-full max-w-xs">
                  <Loader2 className="h-12 w-12 text-blue-600 animate-spin mx-auto mb-4" />
                  <p className="text-sm font-medium text-gray-900 mb-3">
                    Uploading to Cloudinary...
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                    <div
                      className="bg-blue-600 h-3 rounded-full transition-all duration-300 flex items-center justify-center"
                      style={{ width: `${uploadProgress}%` }}
                    >
                      {uploadProgress > 10 && (
                        <span className="text-xs font-medium text-white">
                          {uploadProgress}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <ImageIcon className="h-16 w-16 text-gray-400 mb-4" />
                  <p className="text-base font-medium text-gray-900 mb-1">
                    Click to upload product image
                  </p>
                  <p className="text-sm text-gray-600 mb-1">
                    or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">
                    JPG, PNG, WEBP or GIF (max 10MB)
                  </p>
                </>
              )}
            </div>
          </TabsContent>

          {/* URL Tab */}
          <TabsContent value="url">
            <form onSubmit={handleUrlSubmit} className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8">
                <div className="flex flex-col items-center justify-center mb-4">
                  <LinkIcon className="h-12 w-12 text-gray-400 mb-3" />
                  <p className="text-sm font-medium text-gray-900 mb-2">
                    Paste Image URL
                  </p>
                </div>

                <div className="space-y-3">
                  <Input
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="text-center"
                  />
                  <Button type="submit" className="w-full">
                    Add Image URL
                  </Button>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-xs text-blue-800">
                  💡 <strong>Tip:</strong> Use image hosting services like:
                </p>
                <ul className="text-xs text-blue-700 mt-2 space-y-1">
                  <li>• <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline">Unsplash</a> - Free stock photos</li>
                  <li>• <a href="https://imgur.com" target="_blank" rel="noopener noreferrer" className="underline">Imgur</a> - Free image hosting</li>
                  <li>• <a href="https://cloudinary.com" target="_blank" rel="noopener noreferrer" className="underline">Cloudinary</a> - Professional hosting</li>
                </ul>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}