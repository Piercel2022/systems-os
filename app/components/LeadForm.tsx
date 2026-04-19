"use client";

import { useState } from "react";

export default function LeadForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-md mx-auto mt-8">
      {submitted ? (
        <p className="text-green-600 text-center">
          ✅ Your tool is on the way. Check your email.
        </p>
      ) : (
        <form
          name="lead-capture"
          method="POST"
          data-netlify="true"
          onSubmit={() => setSubmitted(true)}
          className="flex flex-col gap-4"
        >
          {/* Required hidden input */}
          <input type="hidden" name="form-name" value="lead-capture" />

          <input
            type="email"
            name="email"
            required
            placeholder="Enter your email"
            className="px-4 py-3 border rounded-xl"
          />

          <button
            type="submit"
            className="px-6 py-3 bg-black text-white rounded-xl"
          >
            Get free tools
          </button>
        </form>
      )}
    </div>
  );
}