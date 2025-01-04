/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Card,
  Form,
  Input,
  Button,
  Typography,
  notification,
  Space,
} from "antd";
import axios from "axios";

interface PaymentFormValues {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState<boolean>(false);

  const bookingData = location.state as {
    name: string;
    email: string;
    roomId: string;
    timeSlot: string;
    date: string;
  };

  if (!bookingData) {
    notification.error({
      message: "Missing Booking Details",
      description: "Required booking details are missing. Redirecting...",
    });
    navigate("/");
    return null;
  }

  const handlePayment = async (values: PaymentFormValues) => {
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("User is not authenticated. Token is missing.");
      }

      const paymentData = {
        ...values,
        amount: 1000, // Replace with dynamic amount calculation if needed
        ...bookingData,
      };

      const response = await axios.post(
        "https://meeting-room-booking-system-peach.vercel.app/api/payments",
        paymentData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        notification.success({
          message: "Payment Successful",
          description: "Your payment was processed successfully.",
        });
        navigate("/thank-you");
      }
    } catch (error: any) {
      console.error("Payment Error:", error.response || error.message);
      notification.error({
        message: "Payment Failed",
        description:
          error.response?.data?.message || "An unexpected error occurred.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <Typography.Title level={3}>Complete Your Payment</Typography.Title>
      <Card>
        <Form
          layout="vertical"
          onFinish={handlePayment}
          autoComplete="off"
          requiredMark={false}
        >
          <Form.Item
            name="cardNumber"
            label="Card Number"
            rules={[
              {
                required: true,
                message: "Please input your card number!",
              },
              {
                pattern: /^\d{16}$/,
                message: "Card number must be 16 digits.",
              },
            ]}
          >
            <Input placeholder="Enter your card number" maxLength={16} />
          </Form.Item>

          <Form.Item
            name="expiryDate"
            label="Expiry Date"
            rules={[
              {
                required: true,
                message: "Please input your card expiry date!",
              },
              {
                pattern: /^(0[1-9]|1[0-2])\/\d{2}$/,
                message: "Enter a valid expiry date (MM/YY).",
              },
            ]}
          >
            <Input placeholder="MM/YY" maxLength={5} />
          </Form.Item>

          <Form.Item
            name="cvv"
            label="CVV"
            rules={[
              {
                required: true,
                message: "Please input your CVV!",
              },
              {
                pattern: /^\d{3}$/,
                message: "CVV must be 3 digits.",
              },
            ]}
          >
            <Input.Password placeholder="Enter your CVV" maxLength={3} />
          </Form.Item>

          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              Pay Now
            </Button>
            <Button onClick={() => navigate("/")} type="default">
              Cancel
            </Button>
          </Space>
        </Form>
      </Card>
    </div>
  );
};

export default Payment;
