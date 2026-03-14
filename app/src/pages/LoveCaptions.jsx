import React from 'react';

const LoveCaptions = () => {
  return (
    <main className="max-w-7xl mx-auto px-6 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Main Content */}
        <article className="lg:col-span-8">
          <header className="mb-10">
            <nav className="flex items-center gap-2 text-on-surface-variant text-xs mb-6 font-semibold uppercase tracking-wider">
              <span>Instagram Captions</span>
              <span className="material-symbols-outlined text-[10px]">chevron_right</span>
              <span className="text-primary">Love</span>
            </nav>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-on-surface leading-tight mb-6">
              100+ Best Love Instagram Captions for Your Sweetest Moments
            </h1>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary-container overflow-hidden">
                <img alt="Author" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLgcg-xW6Q7HYcrUhVx4sQauctWLz6dEb_kY5LilcvQcmRAvGflR5jP-o7Jg9aY4DKEFl0NJFwj0aBVVT9E-A4TUG0BeOg28xtDJIUCyfNgr2LSzM9Ya3pbZbnMhVBszQdRyXCYX_TsnjAAf300Ypx6OOVharV1Hrqfwnz9iGiHfDhWBv15Ui9ytCFxmz75FB0JeMz39uuz3BuZXvFSaOAAcGxsW-3NwvdvXVh2UyDni4iaJdCie9ciuU5sN_9Og6BMfzQ7eVMo5e5" />
              </div>
              <div>
                <p className="text-on-surface font-bold text-sm">By Content Team</p>
                <p className="text-on-surface-variant text-xs">Updated: May 24, 2026 • 8 min read</p>
              </div>
            </div>
          </header>

          <section className="space-y-10">
            <p className="text-lg text-on-surface-variant leading-relaxed font-body">
              Finding the perfect words to express your feelings can be tough. Whether it's a new spark, a long-term partner, or a sweet anniversary post, your photo deserves a caption that matches its depth.
            </p>

            {/* Section: Short & Sweet */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                Short & Sweet Love Captions
              </h2>
              <div className="grid gap-3">
                <div className="glass-card p-5 rounded-lg flex items-center justify-between group border border-outline/10 hover:-translate-y-1 hover:shadow-soft transition-all">
                  <p className="text-on-surface font-medium">Home is wherever I'm with you.</p>
                  <button className="flex items-center gap-1.5 text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 bg-primary-container rounded-md">
                    <span className="material-symbols-outlined text-sm">content_copy</span> COPY
                  </button>
                </div>
                <div className="glass-card p-5 rounded-lg flex items-center justify-between group border border-outline/10 hover:-translate-y-1 hover:shadow-soft transition-all">
                  <p className="text-on-surface font-medium">Together is my favorite place to be.</p>
                  <button className="flex items-center gap-1.5 text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 bg-primary-container rounded-md">
                    <span className="material-symbols-outlined text-sm">content_copy</span> COPY
                  </button>
                </div>
                <div className="glass-card p-5 rounded-lg flex items-center justify-between group border border-outline/10 hover:-translate-y-1 hover:shadow-soft transition-all">
                  <p className="text-on-surface font-medium">Just the two of us.</p>
                  <button className="flex items-center gap-1.5 text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 bg-primary-container rounded-md">
                    <span className="material-symbols-outlined text-sm">content_copy</span> COPY
                  </button>
                </div>
              </div>
            </div>

            {/* Section: Romantic */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                Romantic Deep Captions
              </h2>
              <div className="grid gap-4">
                <div className="glass-card p-6 rounded-lg group border border-outline/10">
                  <div className="flex justify-between items-start mb-3">
                    <p className="text-on-surface leading-relaxed italic">"In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine."</p>
                    <button className="text-primary hover:bg-primary-container p-2 rounded-full transition-colors">
                      <span className="material-symbols-outlined">content_copy</span>
                    </button>
                  </div>
                  <div className="text-[10px] font-bold text-primary uppercase tracking-widest">Romantic Classic</div>
                </div>
              </div>
            </div>

            {/* Internal Linking */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
              <div className="p-6 bg-primary text-on-primary rounded-lg flex flex-col justify-between hover:shadow-xl hover:shadow-primary/20 transition-all">
                <div>
                  <h3 className="text-lg font-bold mb-1">Hashtag Generator</h3>
                  <p className="text-on-primary/70 text-sm mb-4">Boost your post reach with AI hashtags.</p>
                </div>
                <a href="#" className="inline-flex items-center gap-2 font-bold text-sm hover:underline">
                  Use Tool <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
              </div>
              <div className="p-6 bg-primary-container text-on-primary-container rounded-lg flex flex-col justify-between hover:bg-primary-container/80 transition-all">
                <div>
                  <h3 className="text-lg font-bold mb-1">SEO Keyword Tool</h3>
                  <p className="text-on-primary-container/70 text-sm mb-4">Analyze trending topics for social.</p>
                </div>
                <a href="#" className="inline-flex items-center gap-2 font-bold text-sm text-primary hover:underline">
                  Get Started <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
              </div>
            </div>
          </section>
        </article>

        {/* Right Column: Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="glass-card rounded-lg p-6 border border-outline/10 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Trending Topics</h3>
            <div className="space-y-5">
              <a href="#" className="block group">
                <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors mb-1">Summer Vibes 2026</p>
                <p className="text-xs text-on-surface-variant">50+ Captions for the beach and sun.</p>
              </a>
              <a href="#" className="block group">
                <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors mb-1">Business Growth</p>
                <p className="text-xs text-on-surface-variant">How to leverage SEO for Instagram.</p>
              </a>
            </div>
          </div>

          <div className="sticky top-24">
            {/* Newsletter */}
            <div className="bg-surface-variant p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-sm uppercase tracking-widest text-primary mb-3">Stay Inspired</h3>
              <p className="text-xs text-on-surface-variant mb-4 font-medium leading-relaxed">Get weekly caption packs and growth tips in your inbox.</p>
              <div className="space-y-2">
                <input type="email" placeholder="Email Address" className="w-full bg-white border-none rounded-md px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary transition-all shadow-sm" />
                <button className="w-full bg-primary text-on-primary py-2.5 rounded-md font-bold text-sm shadow-md hover:opacity-90 transition-opacity">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default LoveCaptions;
