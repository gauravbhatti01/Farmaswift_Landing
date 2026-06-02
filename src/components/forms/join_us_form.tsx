"use client";
import React, { useState } from "react";

export default function JoinUsForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [company, setCompany] = useState("");
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [status, setStatus] = useState(""); // status message

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ simple validation
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }
    if (!/^[0-9]{10}$/.test(phoneNumber)) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }

    // ✅ prepare form data
    const formData = {
      name,
      email,
      phoneNumber,
      company,
      pincode,
      city,
      additionalMessage,
    };

    try {
      setStatus("Submitting...");

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbwz6pgHMqvYfKvKRFXv6RjHqnvtkVskDNVpf0Q1TNPWGWqT0lQ3Emg9GjHTgYVlNbRN/exec",
        {
          method: "POST",
          mode: "no-cors", // required for Google Apps Script
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      // Since no-cors mode doesn’t return JSON, just assume success
      setStatus("✅ Thank you! Your response has been recorded.");

      // reset form
      setName("");
      setEmail("");
      setPhoneNumber("");
      setCompany("");
      setPincode("");
      setCity("");
      setAdditionalMessage("");
    } catch (error) {
      console.error("Error!", error);
      setStatus("❌ Something went wrong. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full h-auto max-w-md mx-auto space-y-4"
    >
      <div className="flex flex-col md:grid grid-cols-1 md:grid-cols-2 md:gap-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="Enter your mobile number"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Company */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Company
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter your company"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Pincode */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Pincode
          </label>
          <input
            type="text"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            placeholder="Enter your Pincode"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* City */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            City
          </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter your City"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Additional Message */}
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Additional Message
          </label>
          <input
            type="text"
            value={additionalMessage}
            onChange={(e) => setAdditionalMessage(e.target.value)}
            placeholder="If you have more to add, please type it here..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Submit */}
      <button type="submit" className="w-full primary-button">
        Submit
      </button>

      {/* Status message */}
      {status && <p className="mt-2 text-sm">{status}</p>}
    </form>
  );
}
