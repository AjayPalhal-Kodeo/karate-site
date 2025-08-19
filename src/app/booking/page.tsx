"use client";

import { useState } from "react";

export default function BookingPage() {
  const [paymentMethod, setPaymentMethod] = useState("debit");

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center p-6">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 p-8 border border-gray-200">
        {/* Left Section - Billing Information */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Billing Information</h2>

          {/* Name */}
          <input
            type="text"
            placeholder="Enter Your Name"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
          />

          {/* Address */}
          <input
            type="text"
            placeholder="Address"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
          />

          {/* City + Zip */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="City"
              className="border border-gray-300 rounded-lg px-4 py-2"
            />
            <input
              type="text"
              placeholder="Zip Code"
              className="border border-gray-300 rounded-lg px-4 py-2"
            />
          </div>

          {/* Mobile */}
          <input
            type="text"
            placeholder="+91 458 555 55 55"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
          />

          {/* Order Summary */}
          <div className="mt-6">
            <h3 className="text-md font-semibold mb-2">Order Summary</h3>
            <p className="text-sm text-gray-700">
              <span className="font-medium">Course:</span> Block Belt Premium
            </p>
            <p className="text-sm text-gray-700 mb-2">
              <span className="font-medium">Duration:</span> 4 months
            </p>

            <p className="text-xs text-gray-500 flex items-start">
              <input
                type="checkbox"
                className="mr-2 mt-0.5"
                defaultChecked
              />
              I understand that failure to provide these documents at the time of
              delivery may result in the booking being canceled and a fee of up
              to ₹5,000 being charged.
            </p>
          </div>
        </div>

        {/* Right Section - Payment Options */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Select Payment Options</h2>

          {/* Payment Dropdown */}
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
          >
            <option value="upi">UPI</option>
            <option value="debit">Debit Card</option>
            <option value="credit">Credit Card</option>
          </select>

          {/* If Debit or Credit Card */}
          {(paymentMethod === "debit" || paymentMethod === "credit") && (
            <>
              <input
                type="text"
                placeholder="XXXX XXXX XXXX XXXX"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
              />
              <input
                type="text"
                placeholder="Enter Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
              />

              <div className="grid grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="border border-gray-300 rounded-lg px-4 py-2"
                />
                <input
                  type="text"
                  placeholder="3 digits"
                  className="border border-gray-300 rounded-lg px-4 py-2"
                />
              </div>
            </>
          )}

          {/* Pay Button */}
          <button className="w-full bg-yellow-400 text-white font-medium py-3 rounded-lg hover:bg-yellow-500 transition">
            Pay ₹10,000
          </button>
        </div>
      </div>
    </div>
  );
}
