const GEMINI_API_KEY = "AIzaSyD3YAL5U-F1HqPPy29b0n2h1FS5il5aJBg";
const BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const { model = "gemini-2.0-flash", ...body } = req.body;
    const url = `${BASE_URL}/${model}:generateContent?key=${GEMINI_API_KEY}`;

    const geminiRes = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await geminiRes.json();
    return res.status(geminiRes.ok ? 200 : geminiRes.status).json(data);

  } catch (error) {
    return res.status(500).json({ error: { message: error.message } });
  }
}
