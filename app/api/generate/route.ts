import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
export async function POST(req: NextRequest) {
  try {
    const { flourWeight, breadType, loafCount } = await req.json();
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
    const prompt = `Generate a professional baking recipe using baker's percentages for: ${breadType}. Based on ${flourWeight}g of flour (flour = 100%), for ${loafCount} loaf(ves).\n\nInclude:\n1. **Baker's Percentage Table** - All ingredients (flour, water, salt, yeast, etc.) listed with % and exact weight in grams\n2. **Hydration Analysis** - Water weight as % of flour, with tips for adjusting\n3. **Mixing Instructions** - Autolyse, incorporation, stretch & fold, kneading\n4. **Bulk Fermentation** - Time and temperature recommendations\n5. **Shaping & Proofing** - Pre-shape, final shape, proofing time\n6. **Baking Schedule** - Oven temp (initial and final), steam, time, how to test for doneness\n7. **Troubleshooting** - Common issues for this bread type\n\nUse tables for the baker's percentage breakdown.`;
    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 1400, temperature: 0.6 });
    return NextResponse.json({ output: completion.choices[0]?.message?.content || "No recipe generated." });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
