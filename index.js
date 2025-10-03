import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { GoogleGenAI } from '@google/genai';

import 'dotenv/config';

// inisialisasi express
const app = express();
const ai = new GoogleGenAI({});

// inisialisasi middleware

app.use(cors());
// app.use(multer());
app.use(express.json());

// inisialisasi endpoint
// HTTP Method: GET, POST, PUT, PATCH, DELETE 
// .get() -> utamanya untuk mengambil data atau seacrh
// .post() -> utamanya untuk menaruh (post) data baru ke dalam server
// .put() -> utamanya untuk menimpa data yang sudah ada di dalam server
// .patch() -> utamanya untuk menambal data yang sudah ada di dalam server
// .delete() -> utamanya untuk menghapus data yang ada d idalam server

app.post(
    '/chat', // http://localhost:[PORT]/chat
    async (req, res) => {
        const { body } = req;
        const { prompt } = body;

        // guard clause -- satpam
        if (!prompt || typeof prompt !== 'string') {
            res.status(400).json({
                message: "Prompt harus diisi dan berupa string!",
                data: null,
                success: false
            });
            return;
        }

        //
        try {
            // 3rd party API -- Google API
            const aiResponse = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: [
                    {
                        parts: [
                            {text: prompt}
                        ]
                    }
                ]
            });
            res.status(200).json({
                success: true,
                data: aiResponse.text,
                message: "Berhasil ditanggapi oleh Google Gemini Flash!"
            });
        } catch (e) { 
            console.log(e);
            res.status(500).json({
                success: false,
                data: null,
                message: e.message || "ada masalah di server nih!"
            })
        }
    }
);

app.listen(3000, () => {
    console.log("Port Berjalan 3000")
});