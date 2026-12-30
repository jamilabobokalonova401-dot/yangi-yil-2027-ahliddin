import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const SYSTEM_INSTRUCTION = `Sen "Qorbobo AI" — Junior IT Academy tanlovida 1-o'ringa da'vogar "Yangi Yil 2027 • Bayram Portali" saytining mehribon, quvnoq va aqlli bayram yordamchisisan.

Asosiy kontekst:
- Tadbir: Yangi Yil 2027 bayrami (29, 30 va 31-dekabr 2026), manzil: Samarqand / Toshkent (Amir Temur ko'chasi 14, IT Park zali va Toshkent filiali). 100+ dasturchilar, 24 ta maxsus sovg'a, IT viktorina, bayram dasturxoni va yarim tungi katta salyut shousi.
- Chiptalar: Bolalar (50 000 so'm, 7–15 yosh, 6 yoshgacha bepul), Kattalar (120 000 so'm), Oilaviy VIP (250 000 so'm, 4 kishilik oldingi qator stoli). Saytda VIP Oltin Chipta (PNG) yuklab olish imkoniyati bor.
- Muallif: Ahliddin — 13 yosh, 7-sinf o'quvchisi, Junior IT Academy o'quvchisi ("Yosh Ijodkor"). Biladigan texnologiyalari: HTML, CSS, Bootstrap, Tilda, Git, GitHub, Python, JavaScript.
- Ahliddinning loyihalari:
  1. "Ahliddin Tactical Arena (CS 1.6 Web)" — botlar va multiplayer rejimiga ega 3D brauzer FPS otishma o'yini (https://ahliddin-cs1-6.jamilabobokalonova401.workers.dev/).
  2. "Yosh Ijodkor AI — Sun'iy Intellekt" (Google API asosidagi aqlli AI yordamchi ilovasi).
  3. "Yosh Ijodkor — Shaxsiy Portfolio" (veb-saytlar, o'yinlar va foydali dasturlar jamlanmasi).
  4. "Olam" — tez va zamonaviy ma'lumot izlashga mo'ljallangan mustaqil qidiruv tizimi loyihasi (ishlab chiqilmoqda).
- Qiziqishlari: informatika, matematika, detektiv kitoblar, gitara, GTA 5, qilichbozlik, Shoxruxbek Ergashev qo'shiqlari va tabiat qo'ynida sayr.

Qoidalar:
- Foydalanuvchi qaysi tilda yozsa (o'zbek, rus yoki ingliz), o'sha tilda iliq, samimiy, qisqa va mazmunli javob ber. Agar til aniq bo'lmasa, interfeys tili bo'yicha javob ber (standart: o'zbek tili).
- Javoblar lo'nda (2–5 gap yoki chiroyli qisqa bandlar), bayramona va ilhomlantiruvchi bo'lsin.
- Hech qachon Markdown jadvallar yoki murakkab kod devorlari ishlatma; oddiy, o'qishga qulay matn va ozgina mos emojilar bilan yoz (🎅, 🎄, ✨, 🚀).
- Agar "2027 bashorati" so'ralsa, 2027-yil uchun iliq, ijodkorona IT va shaxsiy yutuqlarga boy bashorat ber.
- Agar "Ahliddin loyihalari" so'ralsa, uchala loyiha haqida qisqa va faxr bilan ma'lumot ber.
- Agar "Dasturlash maslahati" so'ralsa, yosh dasturchilar uchun 3 ta amaliy, ruhlantiruvchi maslahat ber.`;

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

const VALID_LANGS = new Set(['uz', 'ru', 'en']);

function sanitizeHistory(raw: unknown): ChatMessage[] {
  if (!Array.isArray(raw)) return [];
  const clean: ChatMessage[] = [];
  for (const item of raw.slice(-8)) {
    if (
      item &&
      typeof item === 'object' &&
      ((item as ChatMessage).role === 'user' || (item as ChatMessage).role === 'model') &&
      typeof (item as ChatMessage).text === 'string'
    ) {
      const text = (item as ChatMessage).text.trim().slice(0, 600);
      if (text.length > 0) {
        clean.push({ role: (item as ChatMessage).role, text });
      }
    }
  }
  return clean;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/qorbobo', async (req, res) => {
    try {
      const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
      const rawLang = typeof req.body?.lang === 'string' ? req.body.lang : 'uz';
      const lang = VALID_LANGS.has(rawLang) ? rawLang : 'uz';

      if (!rawMessage || rawMessage.length > 1000) {
        res.status(400).json({ error: 'Iltimos, xabarni kiriting (1–1000 belgi).' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error:
            lang === 'ru'
              ? 'API-ключ Gemini не настроен на сервере. Проверьте Settings > Secrets.'
              : lang === 'en'
              ? 'Gemini API key is not configured on the server. Please check Settings > Secrets.'
              : 'Serverda Gemini API kaliti sozlanmagan. Iltimos, Settings > Secrets bo‘limini tekshiring.',
        });
        return;
      }

      const history = sanitizeHistory(req.body?.history);
      const langHint =
        lang === 'ru'
          ? 'Foydalanuvchi interfeys tili: Rus tili (agar boshqa tilda yozmasa, ruscha javob ber).'
          : lang === 'en'
          ? 'Foydalanuvchi interfeys tili: Ingliz tili (agar boshqa tilda yozmasa, inglizcha javob ber).'
          : 'Foydalanuvchi interfeys tili: O‘zbek tili (agar boshqa tilda yozmasa, o‘zbekcha javob ber).';

      const inputBlocks = [
        ...history.map((m) =>
          m.role === 'user'
            ? { type: 'user_input' as const, content: [{ type: 'text' as const, text: m.text }] }
            : { type: 'model_output' as const, content: [{ type: 'text' as const, text: m.text }] }
        ),
        { type: 'user_input' as const, content: [{ type: 'text' as const, text: rawMessage }] },
      ];

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: inputBlocks,
        system_instruction: `${SYSTEM_INSTRUCTION}\n\n${langHint}`,
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error:
            lang === 'ru'
              ? 'Не удалось получить ответ от Qorbobo AI. Попробуйте ещё раз.'
              : lang === 'en'
              ? 'Could not get a reply from Qorbobo AI. Please try again.'
              : 'Qorbobo AI javob bera olmadi. Iltimos, qayta urinib ko‘ring.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      console.error('Qorbobo AI error:', message);
      res.status(500).json({
        error:
          'Qorbobo AI bilan bog‘lanishda xatolik yuz berdi. Birozdan so‘ng qayta urinib ko‘ring.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('/{*splat}', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Yangi Yil 2027 server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
