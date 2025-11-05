// data/payment-methods.ts
export const paymentMethods = [
  {
    type: "bank" as const,
    name: "Bank BCA",
    account_number: "1234567890",
    account_name: "EliteStep Store",
    bank_name: "BCA",
    is_active: true,
  },
  {
    type: "bank" as const,
    name: "Bank Mandiri",
    account_number: "9876543210",
    account_name: "EliteStep Store",
    bank_name: "Mandiri",
    is_active: true,
  },
  {
    type: "bank" as const,
    name: "Bank BRI",
    account_number: "5555666677",
    account_name: "EliteStep Store",
    bank_name: "BRI",
    is_active: true,
  },
  {
    type: "qris" as const,
    name: "QRIS Payment",
    qris_image_url: "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://elitestep.com/qris",
    is_active: true,
  },
];