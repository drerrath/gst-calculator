"use client";

import { useState } from "react";

type Mode = "exclusive" | "inclusive";

const GST_RATES = [0, 5, 12, 18, 28];

export default function GstCalculator() {
  const [price, setPrice] = useState("");
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<Mode>("exclusive");

  const numericPrice = parseFloat(price) || 0;

  const gstAmount =
    mode === "exclusive"
      ? numericPrice * (rate / 100)
      : numericPrice - numericPrice / (1 + rate / 100);

  const totalOrBase =
    mode === "exclusive"
      ? numericPrice + gstAmount
      : numericPrice / (1 + rate / 100);

  const format = (n: number) =>
    n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div
      style={{ transform: "rotate(-1deg)" }}
      className="w-full max-w-md mx-auto bg-yellow-300 border-4 border-black p-6 space-y-6"
    >
      <h1 className="text-3xl font-black text-center uppercase tracking-tight">
        GST Calculator
      </h1>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-bold uppercase mb-1">
            {mode === "exclusive" ? "Net Price (excl. GST)" : "Total Price (incl. GST)"}
          </label>
          <input
            type="number"
            inputMode="decimal"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter amount"
            className="w-full px-3 py-3 border-4 border-black text-lg font-bold bg-white focus:outline-none focus:bg-blue-100"
          />
        </div>

        <div>
          <label className="block text-sm font-bold uppercase mb-1">GST Rate</label>
          <div className="flex flex-wrap gap-2">
            {GST_RATES.map((r) => (
              <button
                key={r}
                onClick={() => setRate(r)}
                className={`px-4 py-2 text-sm font-bold border-4 border-black cursor-pointer transition-transform hover:-translate-y-0.5 active:translate-y-0 ${
                  rate === r
                    ? "bg-pink-400 text-white"
                    : "bg-white hover:bg-pink-200"
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>

        <div className="flex border-4 border-black bg-white">
          <button
            onClick={() => setMode("exclusive")}
            className={`flex-1 py-3 text-sm font-bold uppercase cursor-pointer transition-colors ${
              mode === "exclusive"
                ? "bg-black text-white"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            Exclusive
          </button>
          <button
            onClick={() => setMode("inclusive")}
            className={`flex-1 py-3 text-sm font-bold uppercase cursor-pointer transition-colors border-l-4 border-black ${
              mode === "inclusive"
                ? "bg-black text-white"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            Inclusive
          </button>
        </div>
      </div>

      {price && (
        <div className="space-y-2 pt-3 border-t-4 border-black">
          <div className="flex justify-between text-sm font-bold">
            <span className="bg-black text-white px-2 py-0.5">
              {mode === "exclusive" ? "NET PRICE" : "TOTAL PRICE"}
            </span>
            <span className="text-lg font-black">₹{format(numericPrice)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold">
            <span className="bg-pink-400 text-white px-2 py-0.5">
              GST ({rate}%)
            </span>
            <span className="text-lg font-black">₹{format(gstAmount)}</span>
          </div>
          <div className="flex justify-between text-base font-black pt-2 border-t-4 border-black">
            <span>{mode === "exclusive" ? "TOTAL (INCL. GST)" : "NET (EXCL. GST)"}</span>
            <span className="text-xl bg-green-300 px-2 py-0.5 -rotate-1">
              ₹{format(totalOrBase)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
