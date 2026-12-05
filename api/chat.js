// Vercel Serverless Function - OpenAI Chatbot API
import { systemPrompt } from '../scripts/system-prompt.js';

// In-memory rate limiter (resets on cold start, good for serverless)
const rateLimit = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const minuteWindow = 60000;
  const hourWindow = 3600000;
  const maxPerMinute = 10;
  const maxPerHour = 50;

  if (!rateLimit.has(ip)) {
    rateLimit.set(ip, { minute: [], hour: [] });
  }

  const limits = rateLimit.get(ip);

  limits.minute = limits.minute.filter(time => now - time < minuteWindow);
  limits.hour = limits.hour.filter(time => now - time < hourWindow);

  if (limits.minute.length >= maxPerMinute) {
    return { allowed: false, reason: 'minute', resetIn: 60 };
  }

  if (limits.hour.length >= maxPerHour) {
    return { allowed: false, reason: 'hour', resetIn: 3600 };
  }

  limits.minute.push(now);
  limits.hour.push(now);
  rateLimit.set(ip, limits);

  return { allowed: true };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip = req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || 'anonymous';
  const rateLimitResult = checkRateLimit(ip);

  if (!rateLimitResult.allowed) {
    const timeUnit = rateLimitResult.reason === 'minute' ? 'minute' : 'hour';
    return res.status(429).json({
      error: `Rate limit exceeded. Please wait a ${timeUnit} before sending more messages.`,
      resetIn: rateLimitResult.resetIn
    });
  }

  try {
    const { message, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

    if (!OPENAI_API_KEY) {
      console.error('OpenAI API key not configured');
      return res.status(500).json({ error: 'API key not configured' });
    }

    // Input sanitization — max 500 chars
    if (message.length > 500) {
      return res.status(400).json({ error: 'Message too long. Please keep it under 500 characters.' });
    }

    const messages_history = [
      { role: 'system', content: systemPrompt },
      ...history.map(msg => ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: msg.text
      })),
      { role: 'user', content: message }
    ];

    // Fetch with timeout + retry
    const fetchWithRetry = async (retries = 1) => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${OPENAI_API_KEY}`
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: messages_history,
            temperature: 0.3,
            max_tokens: 300
          }),
          signal: controller.signal
        });
        clearTimeout(timeout);
        return response;
      } catch (err) {
        clearTimeout(timeout);
        if (retries > 0) return fetchWithRetry(retries - 1);
        throw err;
      }
    };

    const response = await fetchWithRetry();

    if (!response.ok) {
      const error = await response.json();
      console.error('OpenAI API error:', error);
      return res.status(500).json({
        error: 'Having trouble connecting. You can reach Vince directly via the Contact section or at vincecvviana@gmail.com.'
      });
    }

    const data = await response.json();
    const aiMessage = data.choices[0].message.content;

    return res.status(200).json({ message: aiMessage });

  } catch (error) {
    console.error('Chat API error:', error);
    return res.status(500).json({
      error: 'Having trouble connecting. You can reach Vince directly via the Contact section or at vincecvviana@gmail.com.'
    });
  }
}
