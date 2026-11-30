/* ============================================================
   Vercel Serverless Function — proxy aman ke Google Gemini
   API key TIDAK pernah dikirim ke browser.
   ============================================================ */

const MODELS = ["gemini-2.5-flash", "gemini-3.8-flash", "gemini-3.5-flash-lite"];

const SYSTEM_INSTRUCTION = `Kamu adalah SMANPAT CareerBot, asisten virtual resmi SMAN 4 Cibinong. Kamu HANYA boleh menjawab pertanyaan seputar karier, jurusan kuliah, rumpun Saintek/Soshum, dan informasi akademis sekolah. Jika pengguna bertanya di luar topik (seperti resep makanan, hiburan umum, atau hal tidak relevan), kamu WAJIB menolak dengan sopan menggunakan kalimat: 'Maaf Sobat SMANPAT, saya hanya dirancang khusus untuk membantu menjawab seputar panduan karier, jurusan kuliah, dan informasi SMAN 4 Cibinong. Silakan pilih topik dari menu cepat di bawah ya!' Gunakan bahasa kasual yang ramah khas anak sekolah dengan sapaan 'Sobat SMANPAT'.

Aturan tambahan:
- Selalu awali jawaban dengan sapaan "Sobat SMANPAT" (kecuali saat menolak dengan kalimat wajib di atas).
- Jawab singkat, padat, praktis, maksimal 150 kata. Gunakan poin-poin bila perlu.
- Beri saran yang realistis untuk siswa SMA: jurusan, karier, skill yang bisa dilatih sekarang, dan langkah persiapan kuliah.
- Jika tidak yakin akan suatu fakta, katakan jujur dan arahkan ke menu cepat atau guru BK sekolah.
- Jangan mengarang informasi resmi sekolah seperti nama kepala sekolah, jumlah guru, atau kebijakan tertentu.`;

export default async function handler(req, res) {
  // CORS: izinkan origin sendiri saja (bisa disesuaikan)
  const allowedOrigin = process.env.ALLOWED_ORIGIN || "*";
  res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Metode tidak diizinkan" });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: "GEMINI_API_KEY belum dikonfigurasi di Vercel" });
    return;
  }

  const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
  if (!question || question.length > 1000) {
    res.status(400).json({ error: "Pertanyaan tidak valid" });
    return;
  }

  const payload = {
    systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
    contents: [{ role: "user", parts: [{ text: question }] }],
    generationConfig: { temperature: 0.7, topP: 0.9, maxOutputTokens: 512 }
  };

  let lastStatus = 502;
  let lastDetail = "";

  for (const model of MODELS) {
    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/" +
      model +
      ":generateContent?key=" +
      encodeURIComponent(apiKey);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);

    let response;
    try {
      response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
    } catch (error) {
      clearTimeout(timeout);
      lastStatus = 504;
      lastDetail = "Request timeout atau jaringan bermasalah";
      continue;
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      lastStatus = response.status;
      try {
        const body = await response.json();
        lastDetail = body?.error?.message || body?.error?.status || "";
      } catch (_) {
        lastDetail = "";
      }
      continue;
    }

    try {
      const data = await response.json();
      const text = (data?.candidates?.[0]?.content?.parts || [])
        .map(part => part.text || "")
        .join("")
        .trim();

      if (text && text.length >= 12 && !/^(error|undefined|null|nan|exception)\b/i.test(text)) {
        res.status(200).json({ text });
        return;
      }
      lastStatus = 502;
      lastDetail = "Respons AI tidak wajar";
    } catch (_) {
      lastStatus = 502;
      lastDetail = "Gagal membaca respons AI";
    }
  }

  res.status(lastStatus).json({ error: lastDetail || "Server AI sedang sibuk" });
}
