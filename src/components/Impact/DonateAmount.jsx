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
      const loaded = await loadRazorpayScript();

      if (!loaded) {
        throw new Error("Unable to load Razorpay Checkout.");
      }

      // Create order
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
    <div className="mx-auto w-full max-w-[440px] min-w-0 border border-black/15 bg-[#FAF9F4] p-4 shadow-[0_15px_50px_rgba(0,0,0,0.06)] sm:p-6 md:p-8">

      {/* Card Header */}
      <div className="flex items-center justify-between gap-3 border-b border-black/15 pb-4 sm:pb-5">
        <div className="min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#F0440A] sm:text-[10px] sm:tracking-[0.2em]">
            YOUR CONTRIBUTION
          </p>

          <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
            Make a Contribution
            <span className="text-[#F0440A]">.</span>
          </h2>
        </div>

        <span className="shrink-0 font-mono text-[11px] text-black/35 sm:text-xs">
          ₹ / INR
        </span>
      </div>

      {/* Description */}
      <p className="mt-4 text-xs leading-relaxed text-black/50 sm:mt-5 sm:text-sm">
        Every contribution helps us create opportunities,
        support student initiatives and build a stronger community.
      </p>

      {/* Quick Amount Selection */}
      <div className="mt-6 sm:mt-7">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-black/50">
          Select an amount
        </p>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {amounts.map((value) => (
            <button
              key={value}
              type="button"
              disabled={loading}
              onClick={() => setAmount(String(value))}
              className={`min-h-[44px] border px-2 py-3 text-xs font-medium transition-all duration-200 sm:text-sm ${
                Number(amount) === value
                  ? "border-[#F0440A] bg-[#F0440A] text-white"
                  : "border-black/15 text-black/65 hover:border-[#F0440A] hover:text-[#F0440A]"
              } disabled:cursor-not-allowed disabled:opacity-50`}
            >
              ₹{value.toLocaleString("en-IN")}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Amount */}
      <div className="mt-6 sm:mt-7">
        <label
          htmlFor="donation-amount"
          className="mb-3 block text-[10px] font-bold uppercase tracking-[0.16em] text-black/50"
        >
          Enter your amount
        </label>

        <div className="flex items-center border-b-2 border-black/25 transition-colors focus-within:border-[#F0440A]">
          <span className="pr-3 text-2xl font-medium text-[#F0440A] sm:text-3xl">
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
            className="min-w-0 w-full bg-transparent py-3 text-2xl font-semibold tracking-tight outline-none placeholder:text-black/20 sm:text-3xl"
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
        className="mt-7 flex min-h-[52px] w-full items-center justify-between gap-3 bg-[#191919] px-4 py-4 text-[10px] font-bold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#F0440A] disabled:cursor-not-allowed disabled:opacity-40 sm:mt-8 sm:px-6 sm:py-5 sm:text-xs sm:tracking-[0.15em]"
      >
        <span>
          {loading ? "Processing..." : "Contribute Now"}
        </span>

        <span className="shrink-0 text-lg">↗</span>
      </button>

      {/* Bottom Text */}
      <p className="mt-4 text-center text-[9px] leading-relaxed text-black/40 sm:mt-5 sm:text-[10px]">
        Completely voluntary support. No obligation to contribute.
      </p>

    </div>
  );
}