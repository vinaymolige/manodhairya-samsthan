export function getRazorpayConfig() {
  return {
    keyId: process.env.RAZORPAY_KEY_ID || "",
    keySecret: process.env.RAZORPAY_KEY_SECRET || "",
    webhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || ""
  };
}

export function buildRazorpayOrderPayload(amountInPaise: number, receipt: string) {
  return {
    amount: amountInPaise,
    currency: "INR",
    receipt,
    payment_capture: 1
  };
}
