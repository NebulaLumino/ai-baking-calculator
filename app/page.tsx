"use client";
import { useState } from "react";
const BREAD_TYPES = ["Sandwich Bread","Baguette","Brioche","Whole Wheat","Rye","Sourdough","Focaccia","Brioche"];
export default function BakingCalculatorPage() {
  const [flourWeight, setFlourWeight] = useState("500");
  const [breadType, setBreadType] = useState("Sandwich Bread");
  const [loafCount, setLoafCount] = useState("1");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleGenerate = async () => {
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ flourWeight, breadType, loafCount }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3" style={{ color: "hsl(300, 70%, 60%)" }}>AI Baking Calculator & Baker&apos;s Percentage Generator</h1>
          <p className="text-gray-400 text-lg">Calculate ingredient weights using professional baker&apos;s percentages and generate a complete bake schedule</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Flour Weight (grams)</label>
              <input type="number" value={flourWeight} onChange={(e) => setFlourWeight(e.target.value)} placeholder="500" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-pink-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Bread Type</label>
              <select value={breadType} onChange={(e) => setBreadType(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-pink-500">
                {BREAD_TYPES.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Number of Loaves</label>
              <select value={loafCount} onChange={(e) => setLoafCount(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-pink-500">
                {["1","2","4","6","8","12"].map((l) => <option key={l} value={l}>{l} loaf(ves)</option>)}
              </select>
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50" style={{ backgroundColor: "hsl(300, 70%, 60%)" }}>{loading ? "Calculating..." : "Calculate Recipe"}</button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
          <div className="lg:col-span-2">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 min-h-[500px]">
              <h2 className="text-lg font-semibold text-gray-300 mb-4">Baker&apos;s Percentage Recipe</h2>
              {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: output.replace(/\n/g, "<br>") }} /> : <p className="text-gray-600 italic">Your baking recipe will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
