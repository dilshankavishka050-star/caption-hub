import React, { useState } from 'react';
import { generateMultipleCaptions } from '../api/captionApi';

const categoryTags = ['Lifestyle', 'Artistic', 'Vibes', 'Travel', 'Food', 'Business'];

const defaultCaptions = [
  { text: '"Chasing sunsets and feelings that words can\'t quite capture. ✨ Every mile a memory, every stop a story."', tag: 'Lifestyle' },
  { text: '"They say reality is for people who lack imagination. Well, I must be living in a masterpiece. 🎨"', tag: 'Artistic' },
  { text: '"Weekend mode: Activated. 🔋 No calls, no emails, just good vibes and better company."', tag: 'Vibes' },
  { text: '"Collect moments, not things. 🌍 Today\'s agenda: wander often, wonder always."', tag: 'Travel' },
];

const InstagramTool = () => {
  const [platform, setPlatform] = useState('Instagram');
  const [category, setCategory] = useState('Lifestyle');
  const [style, setStyle] = useState('Witty & Funny');
  const [prompt, setPrompt] = useState('');
  const [captions, setCaptions] = useState(defaultCaptions);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please describe what your post is about!');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const results = await generateMultipleCaptions({ platform, category, style, prompt, count: 4 });
      const mapped = results.map((text, i) => ({
        text,
        tag: categoryTags[i % categoryTags.length],
      }));
      setCaptions(mapped);
    } catch (err) {
      setError(err.message || 'Failed to generate. Is the server running on port 5000?');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      {/* Tool Header */}
      <div className="text-center mb-16">
        <h1 className="font-headline text-5xl font-extrabold mb-4 tracking-tight">Instagram Caption Generator</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl mx-auto leading-relaxed">
          Elevate your social presence with AI-powered captions that resonate. Choose a vibe and let us handle the storytelling.
        </p>
      </div>

      {/* Tool Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Generator Tool Section */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container-lowest p-8 rounded-2xl border border-surface-variant/50 shadow-soft space-y-6">
            <div>
              <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-wider">Select Platform</label>
              <select
                value={platform}
                onChange={e => setPlatform(e.target.value)}
                className="w-full bg-background border border-surface-variant rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              >
                <option>Instagram</option>
                <option>TikTok</option>
                <option>Facebook</option>
                <option>LinkedIn</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-wider">Select Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full bg-background border border-surface-variant rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              >
                <option>Lifestyle</option>
                <option>Travel</option>
                <option>Food</option>
                <option>Business</option>
                <option>Motivation</option>
                <option>Love & Relationships</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-wider">Caption Style</label>
              <select
                value={style}
                onChange={e => setStyle(e.target.value)}
                className="w-full bg-background border border-surface-variant rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              >
                <option>Witty & Funny</option>
                <option>Minimalist</option>
                <option>Poetic & Deep</option>
                <option>Professional</option>
                <option>Gen-Z Slang</option>
                <option>Inspirational</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-wider">Post Description</label>
              <textarea
                value={prompt}
                onChange={e => { setPrompt(e.target.value); setError(''); }}
                className="w-full bg-background border border-surface-variant rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none min-h-[100px]"
                placeholder="e.g. My morning coffee routine in a cozy café..."
              />
            </div>

            {error && (
              <div className="px-3 py-2 bg-red-50 border border-red-200 rounded-lg text-red-600 text-xs font-medium flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">error</span>
                {error}
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed py-4 rounded-xl text-on-primary font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-soft"
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  Generating...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined">auto_awesome</span>
                  Generate Captions
                </>
              )}
            </button>
          </div>

          {/* Pro Tip Block */}
          <div className="bg-primary-container/40 p-6 rounded-2xl border border-primary/10">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary">lightbulb</span>
              <div>
                <h3 className="font-headline font-bold text-on-primary-container text-sm mb-1">Pro Tip</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Captions between 1–50 characters tend to have the highest engagement rates on Instagram. Add 3–5 hashtags for best reach!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Result Area */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between mb-2 px-1">
            <h2 className="font-headline font-bold text-xl flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">magic_button</span>
              AI Generated Options
            </h2>
            <span className="text-xs text-on-surface-variant font-medium">{captions.length} results</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {captions.map((item, idx) => (
              <div
                key={idx}
                className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-variant/50 shadow-soft hover:border-primary/40 transition-colors flex flex-col justify-between group"
              >
                <p className="text-on-surface leading-relaxed mb-6">{item.text}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[10px] font-bold text-primary uppercase bg-primary-container px-2 py-1 rounded-md">{item.tag}</span>
                  <button
                    onClick={() => handleCopy(item.text, idx)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container hover:bg-primary hover:text-on-primary rounded-lg text-xs font-semibold transition-all"
                  >
                    <span className="material-symbols-outlined text-sm">
                      {copiedIndex === idx ? 'check' : 'content_copy'}
                    </span>
                    {copiedIndex === idx ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default InstagramTool;
