/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Menu, Search, Share2, Home, Newspaper, Trophy, ShoppingBag, Ticket } from 'lucide-react';
import { motion } from 'motion/react';

// --- Data ---

const NEWS_ARTICLES = [
  {
    id: 1,
    category: 'SOCIAL',
    title: 'ROYALTY ATTENDING: REUBEN AND FELIZALA',
    description: "The special guests were seen enjoying the atmosphere of the new stadium's first match.",
    image: '/felizala-reuben.png',
  },
  {
    id: 2,
    category: 'RESULT',
    title: 'Crusaders Secure Vital Away Win',
    description: 'A hard-fought battle in difficult conditions sees the team climb the league table.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2yuqifAmkVnjoV0GfzsNNdZbAnqAY4eYiC-8pB1ces8RxRzkydPHCQxFiqr2vyFZ5wbjd_cPR9DF0nf_wW7M9YmvEaonlwMmDzpmur1IRZjCILtCyQzn6G3L-_JeGn5VMGVGdD2RooEYvaCZeAS530Up3JT1NOz8yNTBXUm9kvC1KnT2Rz3AGXB8RGtNQl8oewb7ql4ncZarco9DBG4-ipuaQcEHjFgvkzbykG_cIm-pKTZ6tOmfz6XrVosgwseM253xyFub9LMGp',
  },
  {
    id: 3,
    category: 'INTERVIEW',
    title: "Captain's Log: Preparing for the Final",
    description: 'Exclusive insights from the skipper on the mental preparation required for the big stage.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnDnoxtfFVUVRpzvWUMvTbKWaM2OC9eg70-h850jNuNDNQADUH96BSwx49hqwmeD6hYYCrBCUVwfDBqT6JZjQYupugHuRZHGyC-caqwT58T5JkR79tq9T-BoRJ7Y9OvnI4RGq-wf7ruE7kppR2TXjRBhNq4uoMmvYd03mPAUzddi1f6AvP44P11bzXLTXIgEfyakg8H43pU8n205NORj1jVJ61jXA-Cg4iaRXSD5-m9FQf5IyA_odqGxhls3g05OLVGpWEz6kmCaz0',
  }
];

// --- Components ---

function Header() {
  return (
    <header className="sticky top-0 w-full flex justify-between items-center px-4 h-16 bg-black border-b-2 border-primary z-50">
      <div className="flex items-center gap-4">
        <button className="text-white hover:text-primary transition-colors p-2" id="menu-toggle">
          <Menu size={24} />
        </button>
        <span className="text-2xl font-black text-primary italic font-headline uppercase tracking-tighter">
          CRUSADERS
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button className="text-white hover:text-primary transition-colors p-2" id="search-toggle">
          <Search size={24} />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <article className="relative w-full border-b border-neutral-900">
      <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
        <img
          className="w-full h-full object-cover grayscale-[20%] brightness-75"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYUTd3cOg12xluLLLT2i7ii9rqm0smCjM3YmwKmC9nydgCBdMKe51K2fek32Od7s6Lef4QUu0o8VWsefstUABdEcX2bPRrzQBbICWvxSvQs0Im4Dvt7XxHIAASADTk8ALHak5HUXSabif1YLlU3k2FL770f3-0Fp_ntAZq47pt4xJL6Qa4p3yTLq8pdDadFD72zFOPI5QLTZX1bvXUVOUxsrpB5O-cwpc7HifJrEE4Zf9-OvXAFqiPZ6DRZ10hED0HG1UHi4qhrwco"
          alt="Crusaders Stadium"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full max-w-5xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="bg-primary text-white font-headline font-bold text-xs px-3 py-1 uppercase tracking-widest mb-4 inline-block">
              MATCH DAY NEWS
            </span>
            <h1 className="text-4xl md:text-6xl font-headline font-extrabold text-white mb-6 uppercase leading-[1.05] tracking-tight">
              Felizala and Reuben attending the first game in the new stadium
            </h1>
            <p className="text-xl md:text-3xl font-headline font-bold text-primary italic leading-tight">
              The atmosphere was electric as fans gathered for the historic debut of the new Crusaders stadium.
            </p>
          </motion.div>
        </div>
      </div>
    </article>
  );
}

function NewsSection() {
  return (
    <div className="px-6 md:px-12 py-12 flex flex-col md:flex-row gap-12">
      <div className="md:w-2/3">
        <div className="flex items-center gap-8 mb-8 border-y border-neutral-800 py-4">
          <div className="flex flex-col">
            <span className="text-neutral-500 font-headline font-semibold text-[10px] tracking-widest uppercase mb-1">PUBLISHED</span>
            <span className="text-white font-bold font-headline text-lg italic uppercase">APRIL 24, 2026</span>
          </div>
          <div className="flex flex-col">
            <span className="text-neutral-500 font-headline font-semibold text-[10px] tracking-widest uppercase mb-1">BY</span>
            <span className="text-white font-bold font-headline text-lg italic uppercase">CRUSADERS MEDIA</span>
          </div>
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-xl md:text-2xl text-white font-medium mb-8 leading-tight italic">
            "The Crusaders family grew a little larger this weekend as Felizala and Reuben joined thousands of supporters for the inaugural match at our brand-new home. The energy in the stands was palpable from the first whistle to the last."
          </p>
          <p className="text-lg text-neutral-400 mb-8 leading-relaxed">
            The new state-of-the-art facility represents a new chapter for the franchise. Designed with every detail focused on enhancing the fan experience, the stadium provided the perfect backdrop for what will be many future victories. Felizala and Reuben were seen interacting with the crowd and enjoying the pre-match festivities, embodying the community spirit that defines the Crusaders.
          </p>
        </div>

        <button className="bg-primary hover:bg-white hover:text-black transition-colors text-white font-headline font-bold uppercase py-4 px-8 flex items-center gap-3 active:scale-95 transition-transform" id="share-button">
          SHARE THIS STORY <Share2 size={20} />
        </button>
      </div>

      <aside className="md:w-1/3">
        <div className="bg-surface p-8 border-l-4 border-primary">
          <h3 className="font-headline font-bold text-2xl mb-6 text-white uppercase tracking-tight">Stadium Facts</h3>
          <div className="space-y-6">
            <div className="flex justify-between border-b border-neutral-800 pb-3">
              <span className="text-neutral-500 font-headline text-xs font-bold tracking-widest uppercase">CAPACITY</span>
              <span className="text-white font-bold font-headline">30,000+</span>
            </div>
            <div className="flex justify-between border-b border-neutral-800 pb-3">
              <span className="text-neutral-500 font-headline text-xs font-bold tracking-widest uppercase">TURF</span>
              <span className="text-white font-bold font-headline uppercase leading-none">Hybrid Grass</span>
            </div>
            <div className="flex justify-between border-b border-neutral-800 pb-3">
              <span className="text-neutral-500 font-headline text-xs font-bold tracking-widest uppercase">OPENED</span>
              <span className="text-white font-bold font-headline uppercase leading-none">OCT 2024</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

function LatestNews() {
  return (
    <section className="px-6 md:px-12 py-16 bg-black text-on-surface">
      <div className="flex items-end justify-between mb-10 border-b-4 border-neutral-800 pb-4">
        <h2 className="text-3xl md:text-5xl font-headline font-black uppercase text-white tracking-tighter  id='latest-news-title'">Latest News</h2>
        <a href="#" className="text-primary font-headline font-bold text-sm hover:underline tracking-widest uppercase">VIEW ALL NEWS</a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {NEWS_ARTICLES.map((article) => (
          <motion.div
            key={article.id}
            whileHover={{ y: -8 }}
            className="bg-surface group cursor-pointer overflow-hidden flex flex-col"
            id={`news-card-${article.id}`}
          >
            <div className="aspect-video overflow-hidden relative">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[40%] group-hover:grayscale-0"
              />
              <div className="absolute top-0 left-0 bg-primary text-white font-headline font-bold text-[10px] px-3 py-1 m-4 uppercase tracking-widest">
                {article.category}
              </div>
            </div>
            <div className="p-8 flex-grow border-t-2 border-transparent group-hover:border-primary transition-colors">
              <h3 className="text-xl font-headline font-bold text-white group-hover:text-primary transition-colors uppercase leading-tight mb-4">
                {article.title}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {article.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="w-full py-16 px-6 flex flex-col items-center bg-black border-t border-neutral-900 mb-16 md:mb-0">
      <span className="font-black text-primary text-3xl font-headline italic uppercase tracking-tighter mb-8">
        CRUSADERS
      </span>
      <div className="flex flex-wrap justify-center gap-10 mb-8">
        {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((link) => (
          <a key={link} href="#" className="font-headline font-bold text-[10px] uppercase tracking-[0.2em] text-neutral-500 hover:text-primary transition-colors">
            {link}
          </a>
        ))}
      </div>
      <p className="font-headline font-semibold text-[10px] uppercase tracking-[0.2em] text-neutral-600">
        © 2026 CRUSADERS ATHLETIC. ALL RIGHTS RESERVED.
      </p>
    </footer>
  );
}

function BottomNav() {
  const items = [
    { icon: <Home size={20} />, label: 'Home', active: false },
    { icon: <Newspaper size={20} />, label: 'News', active: true },
    { icon: <Trophy size={20} />, label: 'Matches', active: false },
    { icon: <ShoppingBag size={20} />, label: 'Store', active: false },
    { icon: <Ticket size={20} />, label: 'Tickets', active: false },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center h-20 bg-black border-t-2 border-neutral-900 md:hidden z-50">
      {items.map((item) => (
        <button
          key={item.label}
          className={`flex flex-col items-center justify-center gap-1 w-full h-full transition-colors ${
            item.active ? 'text-primary border-t-4 border-primary' : 'text-neutral-500'
          }`}
        >
          {item.icon}
          <span className="font-headline font-bold text-[9px] uppercase tracking-wider">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary selection:text-white">
      <Header />
      <main className="max-w-[1400px] mx-auto">
        <Hero />
        <NewsSection />
        <LatestNews />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
