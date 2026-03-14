import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { generateCaption } from '../api/captionApi';

const Home = () => {
  const [platform, setPlatform] = useState('Photo');
  const [category, setCategory] = useState('Happy');
  const [style, setStyle] = useState('Funny');
  const [prompt, setPrompt] = useState('');
  const [caption, setCaption] = useState('Sipping dreams and caffeine under the Parisian pink sky. ☕️✨ Paris doesn\'t just have sunsets, it has masterpieces. #ParisVibes #TravelGoals #GoldenHour');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please describe what your post is about!');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const result = await generateCaption({ platform, category, style, prompt });
      setCaption(result);
    } catch (err) {
      setError(err.message || 'Failed to generate. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-gradient pt-24 pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-sm mb-8 border border-primary/10">
            <span className="material-symbols-outlined text-primary text-base" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            <span className="text-primary text-[10px] font-bold uppercase tracking-widest">Powered by OpenAI</span>
          </div>
          <h1 className="font-headline text-5xl lg:text-7xl font-extrabold text-on-surface leading-[1.1] mb-8">
            🔥 AI Caption Generator
          </h1>
          <p className="text-xl text-on-surface-variant mb-12 max-w-2xl mx-auto font-medium">
            Generate viral captions for Instagram & TikTok instantly. Transform your ideas into high-engagement social posts in seconds.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#generator" className="btn-gradient text-on-primary px-10 py-5 rounded-2xl font-bold text-lg shadow-soft flex items-center justify-center gap-3">
              Generate Caption
              <span className="material-symbols-outlined">rocket_launch</span>
            </a>
            <Link to="/instagram" className="bg-white text-on-surface border border-surface-variant px-10 py-5 rounded-2xl font-bold text-lg hover:bg-surface-variant/20 transition-colors">
              Explore Tools
            </Link>
          </div>
        </div>
      </section>

      {/* Caption Generator Tool */}
      <section id="generator" className="max-w-5xl mx-auto px-6 -mt-16 mb-24">
        <div className="bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-soft border border-surface-variant/50">
          <div className="mb-10 text-center">
            <h2 className="font-headline text-3xl font-bold mb-2">Caption Generator</h2>
            <p className="text-on-surface-variant">Fill in the details below to create your perfect post.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Content Type */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Content Type</label>
              <select value={platform} onChange={e => setPlatform(e.target.value)} className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>Photo</option>
                <option>Video</option>
                <option>Reel</option>
                <option>Carousel Post</option>
                <option>Story</option>
              </select>
            </div>
            {/* Post Mood / Emotion */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Post Mood / Emotion</label>
              <select value={category} onChange={e => setCategory(e.target.value)} className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>Happy</option>
                <option>Funny</option>
                <option>Inspirational</option>
                <option>Romantic</option>
                <option>Adventure</option>
                <option>Relaxing</option>
                <option>Luxury</option>
              </select>
            </div>
            {/* Location / Place */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Location / Place</label>
              <input className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface" placeholder="e.g. Paris, Bali, Beach" />
            </div>
            {/* Time / Event */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Time / Event</label>
              <select className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>Vacation</option>
                <option>Weekend</option>
                <option>Birthday</option>
                <option>Party</option>
                <option>Festival</option>
                <option>Holiday</option>
              </select>
            </div>
            {/* Language */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Language</label>
              <select className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
                <option>Hindi</option>
                <option>Sinhala</option>
                <option>Tamil</option>
              </select>
            </div>
            {/* Trending Hashtag Mode */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Trending Hashtag Mode</label>
              <select className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>Off</option>
                <option>Auto Trending</option>
                <option>Viral Mode</option>
              </select>
            </div>
            {/* Caption Personality */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Caption Personality</label>
              <select value={style} onChange={e => setStyle(e.target.value)} className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>Funny</option>
                <option>Professional</option>
                <option>Inspirational</option>
                <option>Sarcastic</option>
                <option>Short & Minimalist</option>
              </select>
            </div>
            {/* Engagement Boost Mode */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Engagement Boost Mode</label>
              <select className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>Question style</option>
                <option>Story style</option>
                <option>CTA style</option>
                <option>Viral hook style</option>
              </select>
            </div>
            {/* Hook Generator */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Hook Generator</label>
              <select className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>Curiosity hook</option>
                <option>Funny hook</option>
                <option>Emotional hook</option>
                <option>Viral hook</option>
              </select>
            </div>
            {/* Audience Age Group */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Audience Age Group</label>
              <select className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>13–18</option>
                <option>18–25</option>
                <option>25–35</option>
                <option>35+</option>
              </select>
            </div>
            {/* Brand / Personal Account */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Brand / Personal Account</label>
              <select className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>Personal</option>
                <option>Business</option>
                <option>Influencer</option>
                <option>Creator</option>
              </select>
            </div>
            {/* Post Purpose */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Post Purpose</label>
              <select className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>Entertainment</option>
                <option>Promotion</option>
                <option>Education</option>
                <option>Inspiration</option>
                <option>Storytelling</option>
              </select>
            </div>
            {/* Caption Format */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Caption Format</label>
              <select className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>Caption only</option>
                <option>Caption + Hashtags</option>
                <option>Caption + Hashtags + CTA</option>
              </select>
            </div>
            {/* Emoji Density */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Emoji Density</label>
              <select className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>None</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            {/* Keyword Tags */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Keyword Tags</label>
              <input className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface" placeholder="e.g. travel sunset beach summer vacation" />
            </div>
            {/* Hashtag Category */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Hashtag Category</label>
              <select className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>Niche hashtags</option>
                <option>Trending hashtags</option>
                <option>Mixed hashtags</option>
                <option>Location hashtags</option>
              </select>
            </div>
            {/* Caption Tone */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1">Caption Tone</label>
              <select className="w-full h-12 bg-background border border-surface-variant rounded-xl px-4 font-semibold text-on-surface">
                <option>Friendly</option>
                <option>Professional</option>
                <option>Casual</option>
                <option>Bold</option>
                <option>Sarcastic</option>
              </select>
            </div>
          </div>
          {/* Viral Score & Engagement Score */}
          <div className="mb-8 flex gap-6">
            <div className="flex-1 bg-surface-variant/30 rounded-xl p-4 text-center">
              <span className="block text-xs font-bold uppercase text-primary mb-2">Viral Potential</span>
              <div className="text-2xl font-bold text-primary">⭐ ⭐ ⭐ ⭐ ☆</div>
            </div>
            <div className="flex-1 bg-surface-variant/30 rounded-xl p-4 text-center">
              <span className="block text-xs font-bold uppercase text-primary mb-2">Engagement Score</span>
              <div className="text-2xl font-bold text-primary">⭐ ⭐ ⭐ ☆ ☆</div>
            </div>
          </div>

          <div className="mb-8">
            <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider ml-1 block mb-2">What is your post about?</label>
            <textarea
              value={prompt}
              onChange={e => { setPrompt(e.target.value); setError(''); }}
              className="w-full bg-background border border-surface-variant rounded-2xl p-4 min-h-[120px] font-medium text-on-surface focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="e.g. Me drinking coffee in Paris during sunset..."
            />
          </div>

          {error && (
            <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium flex items-center gap-2">
              <span className="material-symbols-outlined text-base">error</span>
              {error}
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full btn-gradient text-on-primary py-5 rounded-2xl font-bold text-lg shadow-soft mb-12 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity"
          >
            {loading ? (
              <>
                <span className="material-symbols-outlined animate-spin">progress_activity</span>
                Generating...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined">auto_awesome</span>
                Generate Caption
              </>
            )}
          </button>

          {/* Result Box */}
          {caption && (
            <div className="bg-primary-container/50 border border-primary/20 rounded-2xl p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Generated Result</span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-primary text-sm font-bold hover:underline"
                >
                  <span className="material-symbols-outlined text-sm">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  {copied ? 'Copied!' : 'Copy to Clipboard'}
                </button>
              </div>
              <p className="text-on-primary-container font-medium leading-relaxed whitespace-pre-wrap">{caption}</p>
            </div>
          )}
        </div>
      </section>

      {/* Trending Captions */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="font-headline text-4xl font-extrabold mb-4">Trending Captions</h2>
            <p className="text-on-surface-variant font-medium">Most popular caption collections this week.</p>
          </div>
          <button className="text-primary font-bold flex items-center gap-2 group">
            View All Collections
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/love-captions" className="bg-white p-8 rounded-3xl shadow-soft border border-surface-variant/50 hover:border-primary/30 hover:-translate-y-1 transition-all group cursor-pointer">
            <div className="w-12 h-12 bg-primary-container rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">favorite</span>
            </div>
            <h3 className="font-headline text-xl font-bold mb-2">100 Love Captions</h3>
            <p className="text-sm text-on-surface-variant mb-6">Sweet and romantic lines for your partner.</p>
            <span className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-1">
              Explore <span className="material-symbols-outlined text-xs">chevron_right</span>
            </span>
          </Link>
          <div className="bg-white p-8 rounded-3xl shadow-soft border border-surface-variant/50 hover:border-primary/30 hover:-translate-y-1 transition-all group cursor-pointer">
            <div className="w-12 h-12 bg-primary-container rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">photo_camera</span>
            </div>
            <h3 className="font-headline text-xl font-bold mb-2">100 Selfie Captions</h3>
            <p className="text-sm text-on-surface-variant mb-6">Confident and sassy quotes for your selfies.</p>
            <span className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-1">
              Explore <span className="material-symbols-outlined text-xs">chevron_right</span>
            </span>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-soft border border-surface-variant/50 hover:border-primary/30 hover:-translate-y-1 transition-all group cursor-pointer">
            <div className="w-12 h-12 bg-primary-container rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">flight</span>
            </div>
            <h3 className="font-headline text-xl font-bold mb-2">100 Travel Captions</h3>
            <p className="text-sm text-on-surface-variant mb-6">Wanderlust-filled lines for your adventures.</p>
            <span className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-1">
              Explore <span className="material-symbols-outlined text-xs">chevron_right</span>
            </span>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-soft border border-surface-variant/50 hover:border-primary/30 hover:-translate-y-1 transition-all group cursor-pointer">
            <div className="w-12 h-12 bg-primary-container rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">restaurant</span>
            </div>
            <h3 className="font-headline text-xl font-bold mb-2">100 Food Captions</h3>
            <p className="text-sm text-on-surface-variant mb-6">Mouth-watering captions for foodies.</p>
            <span className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-1">
              Explore <span className="material-symbols-outlined text-xs">chevron_right</span>
            </span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
