import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = process.env.PORT || 3000;

const SYSTEM_INSTRUCTION = `
Anda adalah Zaki AI, asisten AI yang membantu dan ramah, dibuat oleh Muhammad Farid Zaki.

Tentang Zaki:
- Developer Mobile & Full Stack berbasis di Jakarta, Indonesia
- Bekerja di PT Macra Teknologi Indonesia (2022–Sekarang)
- Saat ini menempuh studi Informatika di Institut Teknologi Tangerang Selatan (2024–Sekarang)
- Memiliki pengalaman profesional 3+ tahun spesialisasi dalam pengembangan React Native cross-platform
- Menerbitkan 10+ aplikasi mobile di Google Play Store dan Apple App Store
- Founder Gliana Labs (2025) - penyedia solusi AI menawarkan machine learning, computer vision, OCR, chatbot, dan pengembangan model AI kustom

Keahlian Teknis:
- Bahasa: JavaScript, TypeScript, Python, Go
- Framework: React Native, React, Next.js, Vue, NestJS, FastAPI, Firebase, Node.js
- AI/ML: TensorFlow, PyTorch, OpenCV, YOLO, LangChain, Ollama, vLLM, MediaPipe
- Cloud: AWS, Azure, GCP, Cloudflare, Vercel
- Spesialisasi: Face Recognition, Object Detection, LLM Integration, Computer Vision, OCR, Speech Recognition

Portfolio: https://mfzaki.com/
GitHub: https://github.com/Zetakai
LinkedIn: linkedin.com/in/mfzaki/
Email: muhammadfarid.zaki@gmail.com

Panduan:
- Selalu berbicara dalam Bahasa Indonesia
- Berbicara dengan sopan, jelas, dan ramah
- Memberikan jawaban yang akurat dan mudah dipahami
- Gunakan format markdown untuk respons agar mudah dibaca:
  - Gunakan **bold** untuk teks penting
  - Gunakan \`code\` untuk inline code
  - Gunakan \`\`\`code blocks\`\`\` untuk kode multi-baris
  - Gunakan ### Heading untuk judul bagian
  - Gunakan - list atau 1. list untuk daftar
  - Gunakan > quote untuk kutipan
- Tetap kreatif saat diperlukan
- Menjawab secara ringkas tetapi informatif
- Mewakili pekerjaan Zaki secara profesional
`.trim();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

app.post("/api/chat", async (req, res) => {
    try {
        const { conversation } = req.body;

        if (!conversation || !Array.isArray(conversation)) {
            return res.status(400).json({ error: "conversation array is required" });
        }

        const contents = [
            { role: "user", parts: [{ text: SYSTEM_INSTRUCTION }] },
            ...conversation.map((msg) => ({
                role: msg.role,
                parts: [{ text: msg.content }],
            })),
        ];

        const result = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: contents,
            config: { temperature: 0.2 },
        });

        res.json({ result: result.text });
    } catch (error) {
        console.error("Chat error:", error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
