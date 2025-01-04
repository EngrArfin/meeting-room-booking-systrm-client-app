import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const PaymentCard = () => {
  const [amount, setAmount] = useState(0);
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handlePayment = async () => {
    try {
      const successUrl = "http://localhost:3000/payment-success";
      const failUrl = "http://localhost:3000/payment-fail";
      const cancelUrl = "http://localhost:3000/payment-cancel";

      const response = await axios.post("/api/payment", {
        amount,
        customerName,
        email,
        phone,
        successUrl,
        failUrl,
        cancelUrl,
      });

      if (response.data.paymentUrl) {
        window.location.href = response.data.paymentUrl;
      } else {
        toast.error("Payment initiation failed");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Try again.");
    }
  };

  return (
    <div className="payment-container">
      <h2>Make a Payment</h2>
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />
      <input
        type="text"
        placeholder="Customer Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
};

export default PaymentCard;
