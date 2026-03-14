import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middlewares
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// OpenAI client (v4+)
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// ─── Helper: generate text from OpenAI ────────────────────────
async function openaiGenerate(prompt) {
  const response = await openai.createChatCompletion({
    model: 'gpt-3.5-turbo',
    messages: [
      { role: 'system', content: 'You are an expert social media copywriter and influencer coach.' },
      { role: 'user', content: prompt }
    ],
    max_tokens: 300,
    temperature: 0.8,
  });
  return response.data.choices[0].message.content.trim();
}

// ─── Health check ──────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'CaptionHub OpenAI server is running! 🚀' });
});

// ─── Generate a single caption ─────────────────────────────────
// POST /api/generate
// Body: { platform, category, style, prompt }
// Returns: { success, caption }
app.post('/api/generate', async (req, res) => {
  const { platform = 'Instagram', category = 'General', style = 'Engaging', prompt } = req.body;

  if (!prompt || prompt.trim() === '') {
    return res.status(400).json({ success: false, error: "The 'prompt' field is required." });
  }

  try {
    const fullPrompt = `You are an expert social media copywriter and influencer coach.

Platform: ${platform}
Category: ${category}
Tone/Style: ${style}

Rules:

Post idea: "${prompt}"

Write the caption now:`;

    const caption = await openaiGenerate(fullPrompt);
    res.json({ success: true, caption });
  } catch (err) {
    console.error('OpenAI error:', err.message);
    res.status(500).json({ success: false, error: 'OpenAI API error: ' + err.message });
  }
});

// ─── Generate multiple caption options ─────────────────────────
// POST /api/generate-multiple
// Body: { platform, category, style, prompt, count }
// Returns: { success, captions: string[] }
app.post('/api/generate-multiple', async (req, res) => {
  const {
    platform = 'Instagram',
    category = 'General',
    style = 'Engaging',
    prompt,
    count = 4,
  } = req.body;

  if (!prompt || prompt.trim() === '') {
    return res.status(400).json({ success: false, error: "The 'prompt' field is required." });
  }

  const safeCount = Math.min(Math.max(parseInt(count) || 4, 1), 8);

  try {
    const fullPrompt = `You are an expert social media copywriter.

Platform: ${platform}
Category: ${category}
Tone/Style: ${style}

Generate exactly ${safeCount} DIFFERENT and creative caption options.

Format your response as a numbered list ONLY:
1. [caption text with emojis and hashtags]
2. [caption text with emojis and hashtags]
...

Rules:

Post idea: "${prompt}"`;

    const raw = await openaiGenerate(fullPrompt);

    // Parse numbered list → array of clean strings
    const captions = raw
      .split('\n')
      .filter(line => /^\d+[\.\)]/.test(line.trim()))
      .map(line => line.replace(/^\d+[\.\)]\s*/, '').trim())
      .filter(line => line.length > 0);

    if (captions.length === 0) {
      const fallback = raw.split(/\n\n+/).map(s => s.trim()).filter(Boolean);
      return res.json({ success: true, captions: fallback.length ? fallback : [raw] });
    }

    res.json({ success: true, captions });
  } catch (err) {
    console.error('OpenAI error:', err.message);
    res.status(500).json({ success: false, error: 'OpenAI API error: ' + err.message });
  }
});

// ─── Start ──────────────────────────────────────────────────────
app.listen(port, () => {
  console.log(`✅  CaptionHub (OpenAI) server → http://localhost:${port}`);
});
