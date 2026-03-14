const API_BASE = 'http://localhost:5000/api';

/**
 * Generate a single caption.
 * @param {Object} params - { platform, category, style, prompt }
 * @returns {Promise<string>} - The generated caption
 */
export async function generateCaption({ platform, category, style, prompt }) {
  const res = await fetch(`${API_BASE}/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ platform, category, style, prompt }),
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'Generation failed');
  return data.caption;
}

/**
 * Generate multiple caption options.
 * @param {Object} params - { platform, category, style, prompt, count }
 * @returns {Promise<string[]>} - Array of caption strings
 */
export async function generateMultipleCaptions({ platform, category, style, prompt, count = 4 }) {
  const res = await fetch(`${API_BASE}/generate-multiple`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ platform, category, style, prompt, count }),
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'Generation failed');
  return data.captions;
}
