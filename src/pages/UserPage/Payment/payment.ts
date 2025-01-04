import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
app.use(bodyParser.json());

// AmarPay API credentials
const merchantId = "your_merchant_id";
const signatureKey = "your_signature_key";
const apiBase = "https://secure.amarpay.com/request.php";

// Endpoint to initiate payment
app.post("/api/payment", async (req: Request, res: Response) => {
  const { amount, customerName, email, phone, successUrl, failUrl, cancelUrl } =
    req.body;

  try {
    const payload = {
      store_id: merchantId,
      signature_key: signatureKey,
      amount,
      currency: "BDT",
      cus_name: customerName,
      cus_email: email,
      cus_phone: phone,
      success_url: successUrl,
      fail_url: failUrl,
      cancel_url: cancelUrl,
    };

    const response = await axios.post(apiBase, payload);

    if (response.data.status === "Success") {
      res.status(200).json({
        paymentUrl: response.data.payment_url,
      });
    } else {
      res.status(400).json({ message: "Payment initiation failed" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
