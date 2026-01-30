# Zaki AI - Gemini Chatbot

Chatbot AI sederhana yang dibangun dengan Express.js dan Google Gemini API.

## Fitur

- Percakapan dengan AI dalam Bahasa Indonesia
- Dukungan format markdown untuk respons
- Tampilan responsif dan modern
- Temperature terkonfigurasi untuk respons yang akurat

## Instalasi

```bash
# Install dependencies
npm install

# Konfigurasi environment
cp .env.example .env
# Edit .env dan masukkan API key Anda
```

## Penggunaan

```bash
# Jalankan server
npm run start
```

Server akan berjalan di `http://localhost:3000`

## Konfigurasi

Edit file `.env`:

| Variabel | Deskripsi | Default |
|----------|-----------|---------|
| `GEMINI_API_KEY` | API key dari Google AI Studio | - |
| `GEMINI_MODEL` | Model Gemini yang digunakan | `gemini-2.5-flash` |
| `PORT` | Port server | `3000` |

## API Endpoint

### POST /api/chat

Endpoint untuk mengirim pesan ke chatbot.

**Request:**
```json
{
  "conversation": [
    { "role": "user", "content": "Halo" },
    { "role": "model", "content": "Halo! Ada yang bisa saya bantu?" },
    { "role": "user", "content": "Siapa pembuatmu?" }
  ]
}
```

**Response:**
```json
{
  "result": "Saya dibuat oleh Muhammad Farid Zaki, founder Gliana Labs..."
}
```

## Teknologi

- **Backend:** Express.js, Google GenAI SDK
- **Frontend:** Vanilla JavaScript, Marked.js (markdown)
- **Styling:** CSS custom

## Lisensi

ISC
