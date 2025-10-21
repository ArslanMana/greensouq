"use client";
import React, { useState } from "react";
export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing with ${email}!`);
      setEmail("");
    }
  };

  return (
    <div className="mt-16">
      <h2 className="text-3xl  mb-4 text-center">Newsletter</h2>
      <p className="text-center mb-7">
        Invite customers to join your mailing list.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col max-w-md mx-auto sm:flex-row gap-3"
      >
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 px-4 py-3 border border-black  focus:outline-none "
        />
        <button
          type="submit"
          className="bg-black text-lg text-white px-4 py-2 rounded  transition"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
