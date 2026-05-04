import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { PaymentMethod, supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Minus, Plus, Trash2, ShoppingBag, User, CreditCard, Building2, QrCode, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CartPage() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const {
    items,
    isLoaded,
    updateQuantity,
    removeItem,
    clearCart,
    totalPrice,
    totalOriginalPrice,
    totalSavings,
  } = useCart();
  const { toast } = useToast();

  // States
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });
  const [adminPhone, setAdminPhone] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("");

  // Fetch data
  useEffect(() => {
    fetchAdminPhone();
    fetchPaymentMethods();
  }, []);

  // Auto-fill from profile
  useEffect(() => {
    if (profile) {
      setCustomerInfo((prev) => ({
        ...prev,
        name: profile.full_name || "",
        phone: profile.phone || "",
      }));
    }
  }, [profile]);

  const fetchAdminPhone = async () => {
    try {
      const { data, error } = await supabase
        .from("users")
        .select("phone")
        .eq("role", "admin")
        .eq("is_active", true)
        .single();

      if (error) throw error;
      if (data?.phone) {
        setAdminPhone(data.phone.replace(/\D/g, ""));
      }
    } catch (error) {
      console.error("Error fetching admin phone:", error);
    }
  };

  const fetchPaymentMethods = async () => {
    try {
      const { data, error } = await supabase
        .from("payment_methods")
        .select("*")
        .eq("is_active", true)
        .order("type");

      if (error) throw error;
      setPaymentMethods(data || []);
    } catch (error) {
      console.error("Error fetching payment methods:", error);
    }
  };

  const getSelectedPaymentMethodData = () => {
    return paymentMethods.find((pm) => pm.id === selectedPaymentMethod);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const generateOrderNumber = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `ORD-${timestamp}-${random}`;
  };

  const createOrderInDatabase = async () => {
    try {
      if (!user || !profile) {
        toast({
          title: "Login Required",
          description: "Please login to create an order",
          variant: "destructive",
        });
        navigate("/login", { state: { from: { pathname: "/cart" } } });
        return null;
      }

      const orderNumber = generateOrderNumber();

      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          order_number: orderNumber,
          status: "pending",
          subtotal: totalOriginalPrice,
          discount: totalSavings,
          shipping_cost: 0,
          total: totalPrice,
          shipping_address: customerInfo.address.trim(),
          phone: customerInfo.phone.trim(),
          notes: customerInfo.notes.trim() || null,
        })
        .select()
        .single();

      if (orderError) throw orderError;

      const orderItems = items.map((item) => ({
        order_id: orderData.id,
        product_id: item.product.id,
        size: item.size,
        quantity: item.quantity,
        color: item.color || "", // Include color
        price: item.product.discount_price || item.product.price,
        subtotal:
          (item.product.discount_price || item.product.price) * item.quantity,
      }));

      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(orderItems);

      if (itemsError) throw itemsError;

      return orderData;
    } catch (error) {
      console.error("Error creating order:", error);
      toast({
        title: "Error",
        description: "Failed to create order. Please try again.",
        variant: "destructive",
      });
      return null;
    }
  };

  const handleCheckout = async () => {
    // Validations
    if (!customerInfo.name.trim()) {
      toast({
        title: "Error",
        description: "Please enter your full name",
        variant: "destructive",
      });
      return;
    }

    if (!customerInfo.phone.trim()) {
      toast({
        title: "Error",
        description: "Please enter your phone number",
        variant: "destructive",
      });
      return;
    }

    const phoneRegex = /^(\+62|62|0)[0-9]{9,13}$/;
    if (!phoneRegex.test(customerInfo.phone.replace(/\s+/g, ""))) {
      toast({
        title: "Error",
        description: "Please enter a valid Indonesian phone number",
        variant: "destructive",
      });
      return;
    }

    if (!customerInfo.address.trim()) {
      toast({
        title: "Error",
        description: "Please enter your shipping address",
        variant: "destructive",
      });
      return;
    }

    if (!selectedPaymentMethod) {
      toast({
        title: "Error",
        description: "Please select a payment method",
        variant: "destructive",
      });
      return;
    }

    if (items.length === 0) {
      toast({
        title: "Error",
        description: "Your cart is empty",
        variant: "destructive",
      });
      return;
    }

    if (!adminPhone) {
      toast({
        title: "Error",
        description: "Unable to contact admin. Please try again later.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      const order = await createOrderInDatabase();

      if (!order) {
        setIsProcessing(false);
        return;
      }

      const paymentMethodData = getSelectedPaymentMethodData();

      // Generate WhatsApp message
      let message = `*PESANAN BARU - EliteStep*\n`;
      message += `Order #${order.order_number}\n\n`;

      message += `*Data Pelanggan:*\n`;
      message += `Nama: ${customerInfo.name.trim()}\n`;
      message += `No. HP: ${customerInfo.phone.trim()}\n`;
      message += `Alamat: ${customerInfo.address.trim()}\n\n`;

      message += `*Detail Pesanan:*\n`;
      items.forEach((item, index) => {
        const price = item.product.discount_price || item.product.price;
        const itemTotal = price * item.quantity;
        message += `${index + 1}. ${item.product.name}\n`;
        message += `   Brand: ${item.product.brand}\n`;
        if (item.color) { // Add color to WhatsApp message
          message += `   Warna: ${item.color}\n`;
        }
        message += `   Size: ${item.size}\n`;
        message += `   Qty: ${item.quantity}\n`;
        message += `   Harga: ${formatPrice(price)}\n`;
        message += `   Subtotal: ${formatPrice(itemTotal)}\n\n`;
      });

      message += `*Ringkasan:*\n`;
      if (totalSavings > 0) {
        message += `Subtotal: ${formatPrice(totalOriginalPrice)}\n`;
        message += `Hemat: ${formatPrice(totalSavings)}\n`;
      }
      message += `*Total: ${formatPrice(totalPrice)}*\n\n`;

      // Payment info
      message += `*Metode Pembayaran:*\n`;
      if (paymentMethodData?.type === "bank") {
        message += `${paymentMethodData.name}\n`;
        message += `No. Rekening: ${paymentMethodData.account_number}\n`;
        message += `Atas Nama: ${paymentMethodData.account_name}\n\n`;
      } else if (paymentMethodData?.type === "qris") {
        message += `${paymentMethodData.name}\n`;
        message += `Scan QRIS yang telah dikirim\n\n`;
      }

      if (customerInfo.notes.trim()) {
        message += `*Catatan:*\n${customerInfo.notes.trim()}\n\n`;
      }

      message += `Silakan lakukan pembayaran dan kirim bukti transfer.\n`;
      message += `Terima kasih! 👟`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${adminPhone}?text=${encodedMessage}`;

      window.open(whatsappUrl, "_blank");
      clearCart();

      toast({
        title: "Order Created!",
        description: `Order #${order.order_number} has been created successfully!`,
      });

      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      console.error("Error during checkout:", error);
      toast({
        title: "Error",
        description: "An error occurred during checkout.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleLoginRedirect = () => {
    navigate("/login", { state: { from: { pathname: "/cart" } } });
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <ShoppingBag className="mx-auto h-24 w-24 text-gray-400 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-8">
              Start shopping to add items to your cart
            </p>
            <Button onClick={() => navigate("/products")}>
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <p className="text-gray-600 mt-1">Complete your order in 3 simple steps</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            <div className="flex items-center">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white font-semibold">
                1
              </div>
              <span className="ml-2 text-sm font-medium text-gray-900">Cart Items</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${user ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'} font-semibold`}>
                2
              </div>
              <span className="ml-2 text-sm font-medium text-gray-600">Shipping & Payment</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${selectedPaymentMethod ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'} font-semibold`}>
                3
              </div>
              <span className="ml-2 text-sm font-medium text-gray-600">Confirm Order</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cart Items Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5" />
                  Cart Items ({items.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => {
                  const price = item.product.discount_price || item.product.price;
                  return (
                    <div
                      key={`${item.product.id}-${item.size}-${item.color || 'default'}`} // Update key
                      className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 transition"
                    >
                      <img
                        src={item.product.image_url || "/placeholder.svg"}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded"
                      />

                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-gray-600">{item.product.brand}</p>
                        {item.color && ( // Display color if available
                          <p className="text-sm text-gray-600">Color: {item.color}</p>
                        )}
                        <p className="text-sm text-gray-600">Size: {item.size}</p>
                        <p className="font-semibold text-gray-900 mt-1">
                          {formatPrice(price)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.size,
                              item.quantity - 1,
                              item.color // Pass color
                            )
                          }
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-12 text-center font-medium">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.size,
                              item.quantity + 1,
                              item.color // Pass color
                            )
                          }
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="text-right min-w-[100px]">
                        <p className="font-bold text-gray-900">
                          {formatPrice(price * item.quantity)}
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.product.id, item.size, item.color)} // Pass color
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 mt-1"
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Checkout Form */}
          <div className="space-y-6">
            {/* Login Status */}
            {!user ? (
              <Card className="bg-yellow-50 border-yellow-300">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-yellow-700 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-yellow-900 mb-1">
                        Login Required
                      </h3>
                      <p className="text-sm text-yellow-800 mb-3">
                        Please login to continue with checkout
                      </p>
                      <Button
                        onClick={handleLoginRedirect}
                        className="w-full bg-yellow-600 hover:bg-yellow-700"
                        size="sm"
                      >
                        Login to Continue
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-green-50 border-green-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 text-green-700">
                    <CheckCircle2 className="h-5 w-5" />
                    <div>
                      <p className="font-semibold">Logged in as</p>
                      <p className="text-sm">{profile?.full_name}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Shipping Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Shipping Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <Input
                    value={customerInfo.name}
                    onChange={(e) =>
                      setCustomerInfo({ ...customerInfo, name: e.target.value })
                    }
                    placeholder="Enter your full name"
                    disabled={!user}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <Input
                    value={customerInfo.phone}
                    onChange={(e) =>
                      setCustomerInfo({ ...customerInfo, phone: e.target.value })
                    }
                    placeholder="08xxxxxxxxxx"
                    disabled={!user}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Shipping Address <span className="text-red-500">*</span>
                  </label>
                  <Textarea
                    value={customerInfo.address}
                    onChange={(e) =>
                      setCustomerInfo({ ...customerInfo, address: e.target.value })
                    }
                    placeholder="Enter your complete address"
                    rows={3}
                    disabled={!user}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Order Notes (Optional)
                  </label>
                  <Textarea
                    value={customerInfo.notes}
                    onChange={(e) =>
                      setCustomerInfo({ ...customerInfo, notes: e.target.value })
                    }
                    placeholder="Any special requests?"
                    rows={2}
                    disabled={!user}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Method <span className="text-red-500">*</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {paymentMethods.length === 0 ? (
                  <p className="text-sm text-gray-500">Loading payment methods...</p>
                ) : (
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div key={method.id}>
                        <label
                          className={`
                            block border-2 rounded-lg p-4 cursor-pointer transition-all
                            ${!user ? "opacity-50 cursor-not-allowed" : "hover:border-blue-400"}
                            ${selectedPaymentMethod === method.id
                              ? "border-blue-600 bg-blue-50"
                              : "border-gray-200"
                            }
                          `}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="payment"
                              value={method.id}
                              checked={selectedPaymentMethod === method.id}
                              onChange={() => setSelectedPaymentMethod(method.id)}
                              disabled={!user}
                              className="w-4 h-4"
                            />
                            {method.type === "bank" ? (
                              <Building2 className="h-5 w-5 text-blue-600" />
                            ) : (
                              <QrCode className="h-5 w-5 text-blue-600" />
                            )}
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900">
                                {method.name}
                              </p>
                              {method.type === "bank" && (
                                <p className="text-xs text-gray-600">
                                  {method.bank_name}
                                </p>
                              )}
                            </div>
                          </div>
                        </label>

                        {/* Payment Details */}
                        {selectedPaymentMethod === method.id && (
                          <div className="mt-3 ml-7 p-4 bg-white border-2 border-blue-200 rounded-lg">
                            {method.type === "bank" ? (
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">Bank:</span>
                                  <span className="font-semibold">{method.bank_name}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">Account Number:</span>
                                  <span className="font-mono font-semibold">
                                    {method.account_number}
                                  </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">Account Name:</span>
                                  <span className="font-semibold">
                                    {method.account_name}
                                  </span>
                                </div>
                                <div className="mt-3 p-3 bg-blue-50 rounded text-xs text-blue-800">
                                  💡 Transfer to this account and send proof via WhatsApp
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                <p className="text-sm font-medium text-gray-700">
                                  Scan QR Code:
                                </p>
                                {method.qris_image_url && (
                                  <div className="flex justify-center bg-white p-3 rounded">
                                    <img
                                      src={method.qris_image_url}
                                      alt="QRIS"
                                      className="w-48 h-48 border-2 border-gray-300 rounded"
                                    />
                                  </div>
                                )}
                                <div className="p-3 bg-green-50 rounded text-xs text-green-800">
                                  💡 Scan with your mobile banking and send proof via WhatsApp
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {!selectedPaymentMethod && user && (
                  <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                    <p className="text-sm text-yellow-800">
                      ⚠️ Please select a payment method to continue
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {totalSavings > 0 && (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal</span>
                        <span>{formatPrice(totalOriginalPrice)}</span>
                      </div>
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Savings</span>
                        <span>-{formatPrice(totalSavings)}</span>
                      </div>
                      <div className="border-t pt-2"></div>
                    </>
                  )}
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-blue-600">{formatPrice(totalPrice)}</span>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
                  disabled={!user || isProcessing || !selectedPaymentMethod}
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </div>
                  ) : (
                    "Complete Order via WhatsApp"
                  )}
                </Button>

                {!user && (
                  <p className="text-xs text-center text-gray-600">
                    Please login to complete your order
                  </p>
                )}

                {user && !selectedPaymentMethod && (
                  <p className="text-xs text-center text-red-600">
                    Please select a payment method first
                  </p>
                )}

                {user && selectedPaymentMethod && (
                  <p className="text-xs text-center text-gray-600">
                    Your order will be sent to admin via WhatsApp
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}