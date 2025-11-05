/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { supabase, type PaymentMethod } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  CreditCard,
  Plus,
  Edit,
  Trash2,
  Building2,
  QrCode,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ImageUpload from "@/components/ImageUpload";

export default function PaymentMethodsManagement() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMethod, setEditingMethod] = useState<PaymentMethod | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    type: "bank" as "bank" | "qris",
    name: "",
    account_number: "",
    account_name: "",
    bank_name: "",
    qris_image_url: "",
    is_active: true,
  });

  useEffect(() => {
    fetchPaymentMethods();
  }, []);

  const fetchPaymentMethods = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("payment_methods")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setPaymentMethods(data || []);
    } catch (error) {
      console.error("Error fetching payment methods:", error);
      toast({
        title: "Error",
        description: "Failed to load payment methods",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      type: "bank",
      name: "",
      account_number: "",
      account_name: "",
      bank_name: "",
      qris_image_url: "",
      is_active: true,
    });
    setEditingMethod(null);
  };

  const handleEdit = (method: PaymentMethod) => {
    setEditingMethod(method);
    setFormData({
      type: method.type,
      name: method.name,
      account_number: method.account_number || "",
      account_name: method.account_name || "",
      bank_name: method.bank_name || "",
      qris_image_url: method.qris_image_url || "",
      is_active: method.is_active,
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validations
    if (!formData.name.trim()) {
      toast({
        title: "Error",
        description: "Payment method name is required",
        variant: "destructive",
      });
      return;
    }

    if (formData.type === "bank") {
      if (!formData.account_number.trim() || !formData.account_name.trim() || !formData.bank_name.trim()) {
        toast({
          title: "Error",
          description: "Bank details (account number, name, and bank name) are required",
          variant: "destructive",
        });
        return;
      }
    } else if (formData.type === "qris") {
      if (!formData.qris_image_url) {
        toast({
          title: "Error",
          description: "QRIS image is required",
          variant: "destructive",
        });
        return;
      }
    }

    try {
      const methodData = {
        type: formData.type,
        name: formData.name.trim(),
        account_number: formData.type === "bank" ? formData.account_number.trim() : null,
        account_name: formData.type === "bank" ? formData.account_name.trim() : null,
        bank_name: formData.type === "bank" ? formData.bank_name.trim() : null,
        qris_image_url: formData.type === "qris" ? formData.qris_image_url : null,
        is_active: formData.is_active,
      };

      if (editingMethod) {
        const { error } = await supabase
          .from("payment_methods")
          .update(methodData)
          .eq("id", editingMethod.id);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Payment method updated successfully!",
        });
      } else {
        const { error } = await supabase
          .from("payment_methods")
          .insert(methodData);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Payment method created successfully!",
        });
      }

      setIsDialogOpen(false);
      resetForm();
      fetchPaymentMethods();
    } catch (error: any) {
      console.error("Error saving payment method:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to save payment method",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (method: PaymentMethod) => {
    if (!confirm(`Are you sure you want to delete "${method.name}"?`)) return;

    try {
      const { error } = await supabase
        .from("payment_methods")
        .delete()
        .eq("id", method.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Payment method deleted successfully!",
      });
      fetchPaymentMethods();
    } catch (error) {
      console.error("Error deleting payment method:", error);
      toast({
        title: "Error",
        description: "Failed to delete payment method",
        variant: "destructive",
      });
    }
  };

  const handleToggleActive = async (method: PaymentMethod) => {
    try {
      const { error } = await supabase
        .from("payment_methods")
        .update({ is_active: !method.is_active })
        .eq("id", method.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Payment method ${!method.is_active ? "activated" : "deactivated"} successfully!`,
      });
      fetchPaymentMethods();
    } catch (error) {
      console.error("Error updating payment method:", error);
      toast({
        title: "Error",
        description: "Failed to update payment method status",
        variant: "destructive",
      });
    }
  };

  const getStats = () => {
    return {
      total: paymentMethods.length,
      active: paymentMethods.filter(m => m.is_active).length,
      bank: paymentMethods.filter(m => m.type === "bank").length,
      qris: paymentMethods.filter(m => m.type === "qris").length,
    };
  };

  const stats = getStats();

  if (loading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-300 border-t-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading payment methods...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
              <CreditCard className="h-8 w-8" />
              Payment Methods Management
            </h1>
            <p className="text-gray-600 mt-1">
              Manage available payment methods for customers
            </p>
          </div>

          <Button
            onClick={() => {
              resetForm();
              setIsDialogOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Payment Method
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                <p className="text-sm text-gray-600">Total Methods</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{stats.active}</p>
                <p className="text-sm text-gray-600">Active</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{stats.bank}</p>
                <p className="text-sm text-gray-600">Bank Transfer</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">{stats.qris}</p>
                <p className="text-sm text-gray-600">QRIS</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Methods List */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Methods ({paymentMethods.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {paymentMethods.length === 0 ? (
              <div className="text-center py-12">
                <CreditCard className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">No payment methods found</p>
                <p className="text-sm text-gray-500 mb-6">
                  Add your first payment method to start accepting payments
                </p>
                <Button onClick={() => setIsDialogOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Payment Method
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {paymentMethods.map((method) => (
                  <Card key={method.id} className={`${!method.is_active ? 'opacity-60' : ''}`}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-3 rounded-lg ${
                            method.type === "bank" 
                              ? "bg-blue-100" 
                              : "bg-purple-100"
                          }`}>
                            {method.type === "bank" ? (
                              <Building2 className={`h-6 w-6 ${
                                method.type === "bank" 
                                  ? "text-blue-600" 
                                  : "text-purple-600"
                              }`} />
                            ) : (
                              <QrCode className="h-6 w-6 text-purple-600" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              {method.name}
                            </h3>
                            <Badge 
                              variant="outline"
                              className="mt-1"
                            >
                              {method.type === "bank" ? "Bank Transfer" : "QRIS"}
                            </Badge>
                          </div>
                        </div>
                        <Badge 
                          variant={method.is_active ? "default" : "secondary"}
                        >
                          {method.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </div>

                      {/* Details */}
                      {method.type === "bank" ? (
                        <div className="space-y-2 mb-4 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Bank:</span>
                            <span className="font-medium">{method.bank_name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Account Number:</span>
                            <span className="font-mono font-medium">
                              {method.account_number}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Account Name:</span>
                            <span className="font-medium">{method.account_name}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="mb-4">
                          <img
                            src={method.qris_image_url || "/placeholder.svg"}
                            alt="QRIS"
                            className="w-32 h-32 object-contain mx-auto border rounded"
                          />
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={method.is_active}
                            onCheckedChange={() => handleToggleActive(method)}
                          />
                          <span className="text-sm text-gray-600">
                            {method.is_active ? "Active" : "Inactive"}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(method)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(method)}
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Add/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingMethod ? "Edit Payment Method" : "Add Payment Method"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Type *
                </label>
                <Select
                  value={formData.type}
                  onValueChange={(value: "bank" | "qris") =>
                    setFormData({ ...formData, type: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bank">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4" />
                        Bank Transfer
                      </div>
                    </SelectItem>
                    <SelectItem value="qris">
                      <div className="flex items-center gap-2">
                        <QrCode className="h-4 w-4" />
                        QRIS
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Method Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Method Name *
                </label>
                <Input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g., BCA Virtual Account, QRIS"
                  required
                />
              </div>

              {/* Bank Details */}
              {formData.type === "bank" && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bank Name *
                    </label>
                    <Input
                      value={formData.bank_name}
                      onChange={(e) =>
                        setFormData({ ...formData, bank_name: e.target.value })
                      }
                      placeholder="e.g., Bank Central Asia"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Account Number *
                    </label>
                    <Input
                      value={formData.account_number}
                      onChange={(e) =>
                        setFormData({ ...formData, account_number: e.target.value })
                      }
                      placeholder="1234567890"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Account Name *
                    </label>
                    <Input
                      value={formData.account_name}
                      onChange={(e) =>
                        setFormData({ ...formData, account_name: e.target.value })
                      }
                      placeholder="PT EliteStep Indonesia"
                      required
                    />
                  </div>
                </>
              )}

              {/* QRIS Image */}
              {formData.type === "qris" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    QRIS Image *
                  </label>
                  <ImageUpload
                    value={formData.qris_image_url}
                    onChange={(url) =>
                      setFormData({ ...formData, qris_image_url: url })
                    }
                    onRemove={() =>
                      setFormData({ ...formData, qris_image_url: "" })
                    }
                  />
                </div>
              )}

              {/* Active Status */}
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

              {/* Actions */}
              <div className="flex justify-end gap-4 pt-4 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  {editingMethod ? "Update" : "Create"} Payment Method
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}