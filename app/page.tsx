import Navbar from "@/components/Navbar";
import { PenSquare, ArrowRight, BookOpen, Users, Heart, Globe, Layers, Shield, Zap } from "lucide-react";

const stories = [
  { tag: "Story", tagColor: "bg-purple-600", title: "The Night That Changed Everything", excerpt: "Sometimes, one moment can change the way you see the world forever.", author: "Alex R.", likes: 128, comments: 24, img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=260&fit=crop" },
  { tag: "Moment", tagColor: "bg-pink-600", title: "Our First Concert", excerpt: "The energy, the music, the people. Unforgettable.", author: "Maya L.", likes: 98, comments: 16, img: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400&h=260&fit=crop" },
  { tag: "Life Lesson", tagColor: "bg-cyan-600", title: "Notes from the Past", excerpt: "Old notes, big dreams, and everything in between.", author: "Jordan K.", likes: 76, comments: 12, img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=260&fit=crop" },
  { tag: "Adventure", tagColor: "bg-emerald-600", title: "Lost in Nature, Found Myself", excerpt: "Sometimes you need to get lost to find yourself.", author: "Chris T.", likes: 112, comments: 18, img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&h=260&fit=crop" },
];

const stats = [
  { icon: BookOpen, value: "1,250+", label: "Stories Shared" },
  { icon: Users, value: "3,400+", label: "Community Members" },
  { icon: Heart, value: "8,900+", label: "Memories Liked" },
  { icon: Globe, value: "50+", label: "Countries Connected" },
];

const features = [
  { icon: Layers, title: "On-Chain Storage", desc: "Permanent memories anchored to GenLayer's intelligent contract layer — immutable, verifiable, yours forever." },
  { icon: Shield, title: "Off-Chain Privacy", desc: "Choose to keep personal memories private or share selectively with your trusted circle." },
  { icon: Zap, title: "Intelligent Contracts", desc: "GenLayer's unique LLM-powered contracts can curate, tag, and surface your memories intelligently." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0F]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 pb-20 px-4 hero-grid overflow-hidden">
        {/* Glow orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-700/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-64 h-64 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-96px)]">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 chain-badge px-3 py-1.5 rounded-full mb-6">
              <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse" />
              <span className="text-purple-300 text-xs font-display tracking-wider uppercase">Welcome to GenLayer Chronicles</span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6 text-white">
              Share Your <br />
              <span className="gradient-text glow-text">GenLayer Story</span>
            </h1>

            <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-md font-body">
              A space for our generation to share memories, moments, and milestones. Your story becomes our legacy — stored on GenLayer&apos;s intelligent blockchain.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#" className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 glow-purple text-white font-display font-semibold px-6 py-3 rounded-xl transition-all hover:scale-105">
                <PenSquare size={18} /> Post Your Memory
              </a>
              <a href="#" className="flex items-center gap-2 text-slate-300 hover:text-white font-body px-6 py-3 rounded-xl border border-white/10 hover:border-purple-500/50 transition-all">
                Explore Stories <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Mascot placeholder — stylized robot cat silhouette */}
          <div className="hidden lg:flex items-center justify-center animate-float">
            <div className="relative w-80 h-80">
              <div className="absolute inset-0 bg-purple-600/10 rounded-3xl rotate-6" />
              <div className="absolute inset-4 bg-[#111118] rounded-3xl border border-purple-500/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12 text-white" stroke="currentColor" strokeWidth={1.5}>
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <p className="text-purple-300 font-display text-sm">Your memories, on-chain</p>
                  <div className="mt-3 flex gap-2 justify-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                    <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse animate-delay-1" />
                    <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse animate-delay-2" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-4 p-4">
              <div className="w-10 h-10 rounded-xl bg-purple-600/20 flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-purple-400" />
              </div>
              <div>
                <div className="font-display font-bold text-xl text-white">{value}</div>
                <div className="text-xs text-slate-500 font-body">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">Stories from our community</h2>
            <a href="#" className="hidden sm:flex items-center gap-1 text-purple-400 hover:text-purple-300 text-sm font-body transition-colors">
              View all stories <ArrowRight size={14} />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stories.map((s) => (
              <div key={s.title} className="bg-[#111118] rounded-2xl overflow-hidden border border-white/5 card-hover cursor-pointer">
                <div className="h-44 overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111118] via-transparent to-transparent" />
                  <span className={`absolute bottom-3 left-3 ${s.tagColor} text-white text-xs px-2 py-0.5 rounded-md font-display`}>{s.tag}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-display font-semibold text-white text-sm mb-2 leading-snug">{s.title}</h3>
                  <p className="text-slate-500 text-xs font-body leading-relaxed mb-4">{s.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-purple-600/40 flex items-center justify-center text-xs text-white font-display">{s.author[0]}</div>
                      <span className="text-slate-400 text-xs font-body">{s.author}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 text-xs">
                      <span className="flex items-center gap-1"><Heart size={11} /> {s.likes}</span>
                      <span className="flex items-center gap-1">💬 {s.comments}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="sm:hidden mt-6 text-center">
            <a href="#" className="text-purple-400 text-sm font-body flex items-center gap-1 justify-center">View all stories <ArrowRight size={14} /></a>
          </div>
        </div>
      </section>

      {/* GenLayer Features */}
      <section className="py-20 px-4 bg-[#0D0D15]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-purple-400 text-xs font-display tracking-widest uppercase">Powered by GenLayer</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-3">Why blockchain memories?</h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto font-body">GenLayer&apos;s intelligent contracts don&apos;t just store — they understand. Your memories are verifiable, permanent, and intelligent.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass rounded-2xl p-6 card-hover">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600/30 to-cyan-600/20 flex items-center justify-center mb-5">
                  <Icon size={22} className="text-purple-400" />
                </div>
                <h3 className="font-display font-semibold text-white text-lg mb-2">{title}</h3>
                <p className="text-slate-500 text-sm font-body leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-gradient-to-r from-purple-900/40 to-cyan-900/20 rounded-3xl p-8 sm:p-12 border border-purple-500/20 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl" />
            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-purple-600/30 flex items-center justify-center flex-shrink-0">
                  <Users size={26} className="text-purple-300" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-white">Your story matters.</h3>
                  <p className="text-slate-400 text-sm font-body mt-1">Every memory you share adds a layer to our generation&apos;s legacy.</p>
                </div>
              </div>
              <a href="#" className="flex-shrink-0 flex items-center gap-2 bg-purple-600 hover:bg-purple-700 glow-purple text-white font-display font-semibold px-6 py-3 rounded-xl transition-all hover:scale-105">
                <PenSquare size={16} /> Post Your Memory
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-purple-600 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth={2}>
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div>
              <span className="font-display font-bold text-white text-xs">GenLayer</span>
              <span className="text-purple-400 text-xs font-display ml-1">Chronicles</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-slate-500 text-xs font-body">
            {["About","Community","Guidelines","Privacy","Terms"].map((l) => (
              <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
            ))}
          </div>
          <div className="flex items-center gap-4 text-slate-500">
            {/* Twitter */}
            <a href="#" className="hover:text-white transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            {/* Instagram */}
            <a href="#" className="hover:text-white transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" strokeWidth={0}/></svg>
            </a>
            {/* Discord */}
            <a href="#" className="hover:text-white transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.033.05a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
            </a>
          </div>
        </div>
      </footer>


      {/* <!-- ProvidiusTech Webchat Widget --> */}
<script 
  src="/widget.js"
  data-org-id="80537e55-746d-4186-927a-48834418765f"
  data-color="#14A085"
  data-bot-name="Support"
  data-greeting="Hi! How can we help you today?"
  data-position="right">
</script>

    </main>
  );
}