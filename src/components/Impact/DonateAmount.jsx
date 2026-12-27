import { useState } from "react";

const amounts = [10, 50, 100, 1000];

const API_URL = import.meta.env.VITE_API_BASE_URL;
const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID;

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
}

export default function DonateAmount({ onDonate }) {
  const [amount, setAmount] = useState("500");
  const [loading, setLoading] = useState(false);

  const handleDonate = async () => {
    const value = Number(amount);

    if (!Number.isSafeInteger(value) || value < 1) {
      alert("Please enter a valid amount.");
      return;
    }

    if (!API_URL || !RAZORPAY_KEY_ID) {
      alert("Payment configuration is missing.");
      return;
    }

    setLoading(true);

    try {
      // Load Razorpay Checkout
      const loaded = await loadRazorpayScript();

      if (!loaded) {
        throw new Error("Unable to load Razorpay Checkout.");
      }

      // Create order on backend
      const orderResponse = await fetch(
        `${API_URL}/api/payments/create-order`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: value,
          }),
        }
      );

      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(orderData.message || "Unable to create order.");
      }

      const options = {
        key: RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "INVIANTS",
        description: "Voluntary Contribution",
        order_id: orderData.id,

        theme: {
          color: "#F0440A",
        },

        handler: async function (response) {
          try {
            // Verify payment on backend
            const verifyResponse = await fetch(
              `${API_URL}/api/payments/verify`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(response),
              }
            );

            const verifyData = await verifyResponse.json();

            if (!verifyResponse.ok || !verifyData.verified) {
              throw new Error("Payment verification failed.");
            }

            alert("Thank you! Your contribution was successful.");

            onDonate?.(value);
          } catch (error) {
            console.error("Verification error:", error);
            alert(
              "Payment received, but verification is pending. Please contact support."
            );
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.error("Payment failed:", response.error);
        alert("Payment failed. Please try again.");
        setLoading(false);
      });

      razorpay.open();

    } catch (error) {
      console.error("Payment error:", error);
      alert(error.message || "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[440px] border border-black/15 bg-[#FAF9F4] p-6 shadow-[0_15px_50px_rgba(0,0,0,0.06)] sm:p-8">

      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-black/15 pb-5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0440A]">
            YOUR CONTRIBUTION
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Make a Contribution<span className="text-[#F0440A]">.</span>
          </h2>
        </div>

        <span className="font-mono text-xs text-black/35">
          ₹ / INR
        </span>
      </div>

      {/* Description */}
      <p className="mt-5 text-sm leading-relaxed text-black/50">
        Every contribution helps us create opportunities,
        support student initiatives and build a stronger community.
      </p>

      {/* Quick Amount Selection */}
      <div className="mt-7">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-black/50">
          Select an amount
        </p>

        <div className="grid grid-cols-4 gap-2">
          {amounts.map((value) => (
            <button
              key={value}
              type="button"
              disabled={loading}
              onClick={() => setAmount(String(value))}
              className={`border px-2 py-3 text-xs font-medium transition-all duration-200 ${
                Number(amount) === value
                  ? "border-[#F0440A] bg-[#F0440A] text-white"
                  : "border-black/15 text-black/65 hover:border-[#F0440A] hover:text-[#F0440A]"
              }`}
            >
              ₹{value.toLocaleString("en-IN")}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Amount */}
      <div className="mt-7">
        <label
          htmlFor="donation-amount"
          className="mb-3 block text-[10px] font-bold uppercase tracking-[0.16em] text-black/50"
        >
          Enter your amount
        </label>

        <div className="flex items-center border-b-2 border-black/25 transition-colors focus-within:border-[#F0440A]">
          <span className="pr-3 text-3xl font-medium text-[#F0440A]">
            ₹
          </span>

          <input
            id="donation-amount"
            type="number"
            min="1"
            step="1"
            value={amount}
            disabled={loading}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full bg-transparent py-3 text-3xl font-semibold tracking-tight outline-none placeholder:text-black/20"
          />
        </div>
      </div>

      {/* Donate Button */}
      <button
        type="button"
        onClick={handleDonate}
        disabled={
          loading ||
          !Number.isSafeInteger(Number(amount)) ||
          Number(amount) < 1
        }
        className="mt-8 flex w-full items-center justify-between bg-[#191919] px-6 py-5 text-xs font-bold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-[#F0440A] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span>{loading ? "Processing..." : "Contribute Now"}</span>
        <span className="text-lg">↗</span>
      </button>

      {/* Bottom Text */}
      <p className="mt-5 text-center text-[10px] leading-relaxed text-black/40">
        Completely voluntary support. No obligation to contribute.
      </p>

    </div>
  );
}