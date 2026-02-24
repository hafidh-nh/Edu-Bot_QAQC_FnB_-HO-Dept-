import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.use(cors());
app.use(express.json());

// Melayani file statis dari folder 'public' nantinya
app.use(express.static('public'));

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const GEMINI_MODEL = "gemini-2.5-flash"; 

app.post('/api/chat', async (req, res) => {
    const { conversation } = req.body; 

    try {
        if (!Array.isArray(conversation)) throw new Error('Riwayat harus berupa array!');

        const contents = conversation.map(({ role, text }) => ({
            role,
            parts: [{ text }]
        }));

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents,
            config: {
                temperature: 0.8,
                systemInstruction: `
                    Kamu adalah Edu-Bot QAQC FnB untuk departemen HO.
                    Gaya bahasa: Formal tapi santai (Gunakan sapaan "Halo Rekan HO").
                    Tugas: Memberikan edukasi standar kualitas FnB.
                    Memory: Gunakan konteks chat sebelumnya.
                    Rekomendasi: Di akhir setiap jawaban, berikan satu "Tips QAQC Hari Ini".
                `, 
            }
        });

        res.status(200).json({ result: response.text }); 
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: e.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server QAQC Bot running di http://localhost:${PORT}`));