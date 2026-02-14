
import React, { useState, useEffect } from 'react';
import { ColumnType, Note } from './types';
import Column from './components/Column';
import AboutMe from './components/AboutMe';
import Welcome from './components/Welcome';
import Toast from './components/Toast';
import SplashScreen from './components/SplashScreen';
import PasswordLock from './components/PasswordLock';

const STORAGE_KEY = 'notestream_dashboard_v1';

// PERMANENT MARKETING PRESETS
const MARKETING_PRESETS: Note[] = [
  "Hi, I checked your YouTube Channel and your content quality is really good. However, due to weak SEO and the lack of a proper Google & Meta Ads strategy, your growth and sales seem limited. I work with SEO, Google Ads, Meta Ads, and social media management to help businesses get targeted traffic, quality leads, and real sales.",
  "Hi, I reviewed your YouTube Channel and your content quality looks impressive. But without strong SEO and a well-optimized Google & Meta Ads strategy, growth and sales often stay low. I specialize in SEO, Google Ads, Meta Ads, and social media management to drive targeted traffic.",
  "I checked your YouTube Channel and the content quality is quite good. Still, weak SEO and the absence of a proper Google & Meta Ads setup may be holding back your growth and sales. I help businesses grow using SEO, Google Ads, Meta Ads, and social media management.",
  "Hi, after reviewing your YouTube Channel, I noticed your content quality is strong. However, limited SEO strength and no clear Google & Meta Ads strategy can restrict growth and sales. I work with SEO, paid ads, and social media management to generate traffic, leads, and sales.",
  "I went through your YouTube Channel and really liked the content quality. That said, weak SEO and an unstructured Google & Meta Ads strategy may be slowing your growth. I help businesses improve traffic and sales through SEO, Google Ads, Meta Ads, and social media management.",
  "Hi, your content quality looks very good after reviewing your YouTube Channel. Still, without strong SEO and a proper Google & Meta Ads approach, growth often stays slow. I work with SEO, paid ads, and social media management to generate traffic and sales.",
  "I reviewed your YouTube Channel and found the content quality to be good. But weak SEO and missing Google & Meta Ads optimization may be affecting your sales growth. I help businesses grow through SEO, Google Ads, Meta Ads, and social media management.",
  "Are you looking to scale your reach? I noticed your content is top-tier, but the SEO backend needs optimization. I specialize in driving organic growth and high-conversion ad campaigns.",
  "Your channel has massive potential! With a professional SEO audit and a targeted Facebook Ads strategy, we could double your engagement in 30 days. Let's discuss a growth plan.",
  "Quality content deserves quality traffic. I help creators like you master the YouTube algorithm through advanced keyword research and metadata optimization.",
  "Stop leaving money on the table. A proper SEO and Ads strategy is the difference between a hobby and a business. I can help you implement a professional marketing funnel.",
  "I've helped numerous channels hit their growth milestones by fixing their SEO bottlenecks. Your content is ready; let's make sure the audience can find it.",
  "Facebook & Instagram Ads are a goldmine for your niche. I can set up high-performing campaigns that bring real leads to your brand. Interested in a trial run?",
  "Growth isn't accidental; it's engineered. I use data-driven SEO and paid marketing to ensure your brand stands out in a crowded market. Let's talk strategy.",
  "Your videos are great, but are they ranking? I provide deep-dive SEO services to ensure you show up at the top of search results for your most profitable keywords."
].map((content, i) => ({ id: `p-mkt-${i}`, content, createdAt: Date.now(), isPreset: true }));

// PERMANENT COMMENT PRESETS
const COMMENT_PRESETS: Note[] = [
  "Really clean and professional content 👏 You’ve done a great job with this post.",
  "This looks very well structured and visually appealing. Nice work 👍",
  "Your content quality is impressive. You clearly know what you’re doing 🔥",
  "Love how simple and clear this post is. Very professional presentation.",
  "Great content 👌 With the right reach, this could perform even better.",
  "This post definitely stands out. Quality like this deserves more attention.",
  "Nice work! Everything looks clean, organized, and professional.",
  "Really liked this content. You have strong potential with posts like this.",
  "This is very well done. Keep posting content like this 🔥",
  "Your page looks professional and well-maintained. Great effort 👏",
  "High-quality content 👍 Consistency like this always pays off.",
  "This is a solid post. Simple, clean, and effective.",
  "Your content presentation is really nice. Well done 👌",
  "This is exactly what the audience needs to see. Brilliant execution!",
  "The attention to detail here is incredible. You're setting a high bar! 🚀"
].map((content, i) => ({ id: `p-cmt-${i}`, content, createdAt: Date.now(), isPreset: true }));

const App: React.FC = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isGuestMode, setIsGuestMode] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [userMarketingNotes, setUserMarketingNotes] = useState<Note[]>([]);
  const [userCommentNotes, setUserCommentNotes] = useState<Note[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load user-added data from LocalStorage
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const { marketing, comments } = JSON.parse(savedData);
        setUserMarketingNotes(marketing || []);
        setUserCommentNotes(comments || []);
      } catch (e) {
        console.error("Failed to parse stored notes", e);
      }
    }
  }, []);

  // Save user-added data to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      marketing: userMarketingNotes,
      comments: userCommentNotes
    }));
  }, [userMarketingNotes, userCommentNotes]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 2000);
  };

  const handleAddNote = (type: ColumnType, content: string) => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      content,
      createdAt: Date.now(),
      isPreset: false
    };

    if (type === ColumnType.MARKETING) {
      setUserMarketingNotes(prev => [newNote, ...prev]);
    } else if (type === ColumnType.COMMENTS) {
      setUserCommentNotes(prev => [newNote, ...prev]);
    }
    showToast("Added successfully!");
  };

  const handleDeleteNote = (type: ColumnType, id: string) => {
    if (type === ColumnType.MARKETING) {
      setUserMarketingNotes(prev => prev.filter(n => n.id !== id));
    } else if (type === ColumnType.COMMENTS) {
      setUserCommentNotes(prev => prev.filter(n => n.id !== id));
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      showToast("Copied to clipboard!");
    });
  };

  const handleUnlock = (mode: 'full' | 'guest') => {
    setIsGuestMode(mode === 'guest');
    setIsUnlocked(true);
  };

  // Merge presets with user notes for rendering, but ONLY if not in guest mode
  const allMarketing = isGuestMode ? userMarketingNotes : [...MARKETING_PRESETS, ...userMarketingNotes];
  const allComments = isGuestMode ? userCommentNotes : [...COMMENT_PRESETS, ...userCommentNotes];

  if (!isUnlocked) {
    return <PasswordLock onUnlock={handleUnlock} />;
  }

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      
      <div className={`min-h-screen bg-slate-50 text-slate-900 pb-12 transition-opacity duration-1000 ${showSplash ? 'opacity-0' : 'opacity-100'}`}>
        {/* Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                SagorStream
              </h1>
            </div>
            <div className="flex items-center gap-4">
              {isGuestMode && (
                <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full border border-amber-200 animate-pulse">
                  GUEST MODE
                </span>
              )}
              <div className="text-sm text-slate-500 hidden sm:block">
                Sagor Team X • Official Dashboard
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
          {/* Welcome Section */}
          <Welcome />

          {/* Top Section: Notes Dashboard */}
          <section>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <Column
                title="Marketing Messages"
                subtitle={isGuestMode ? "My Private Marketing Hooks" : "Permanent Templates & My Notes"}
                type={ColumnType.MARKETING}
                notes={allMarketing}
                onAdd={handleAddNote}
                onDelete={handleDeleteNote}
                onCopy={handleCopy}
                bgColor="bg-blue-50/50"
                accentColor="text-blue-600"
                buttonColor="bg-blue-600 hover:bg-blue-700"
              />
              <Column
                title="Comment Templates"
                subtitle={isGuestMode ? "My Private Engagement Snippets" : "Engagement Snippets & My Notes"}
                type={ColumnType.COMMENTS}
                notes={allComments}
                onAdd={handleAddNote}
                onDelete={handleDeleteNote}
                onCopy={handleCopy}
                bgColor="bg-purple-50/50"
                accentColor="text-purple-600"
                buttonColor="bg-purple-600 hover:bg-purple-700"
              />
            </div>
          </section>

          {/* Bottom Section: About Developer */}
          <section className="pt-8 border-t border-slate-200">
            <AboutMe />
          </section>
        </main>

        {/* Toast Notification */}
        {toastMessage && <Toast message={toastMessage} />}

        {/* Footer */}
        <footer className="text-center py-8 text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Sagor Ahmed. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
};

export default App;
