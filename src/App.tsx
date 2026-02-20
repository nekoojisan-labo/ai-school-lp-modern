import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, Brain, Zap, Target, Users, Code, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="min-h-screen bg-dark-900 overflow-hidden text-slate-300">

      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-glow-blue rounded-full blur-[120px] opacity-70 animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-glow-purple rounded-full blur-[150px] opacity-60 animate-pulse" style={{ animationDuration: '12s' }} />
      </div>

      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 glass-panel border-b-0 border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Brain className="w-8 h-8 text-accent-blue" />
            <span className="text-xl font-bold text-white tracking-wider">AI MASTERY</span>
          </div>
          <button className="hidden md:flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors px-6 py-2.5 rounded-full text-white font-medium border border-white/10">
            無料カウンセリング <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </nav>

      <main className="relative z-10 pt-32">
        {/* HERO SECTION */}
        <section className="min-h-[90vh] flex items-center justify-center relative px-6">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 text-accent-blue border-accent-blue/30 text-sm font-semibold tracking-wide uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-blue opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-blue"></span>
                </span>
                The Next Generation of Work
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tighter mb-8">
                AIが<span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">あなたの脳</span>を<br className="hidden md:block" />
                拡張する時代。
              </h1>

              <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
                コードは書かなくていい。必要なのは<strong className="text-white font-semibold">「プロンプト」</strong>という新しい言語。<br />
                圧倒的な生産性を手に入れ、市場価値を最大化する特別プログラム。
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="group relative px-8 py-4 bg-accent-blue hover:bg-blue-600 transition-all rounded-full text-white font-bold text-lg overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.5)] hover:shadow-[0_0_60px_rgba(59,130,246,0.7)] hover:-translate-y-1">
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                  <span className="relative flex items-center gap-2">
                    無料マニュアルをダウンロード <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </div>
            </motion.div>
          </div>

          <motion.div
            style={{ opacity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
          >
            <span className="text-sm tracking-widest uppercase">Scroll to explore</span>
            <div className="w-px h-12 bg-gradient-to-b from-slate-500 to-transparent"></div>
          </motion.div>
        </section>

        {/* PARALLAX DIVIDER */}
        <div className="h-40 relative overflow-hidden flex items-center justify-center border-y border-white/5 bg-black/20 backdrop-blur-sm">
          <motion.div style={{ x: y1 }} className="absolute whitespace-nowrap opacity-5 text-6xl md:text-8xl font-black uppercase pointer-events-none">
            Generative AI • Prompt Engineering • Automation • Efficiency
          </motion.div>
        </div>

        {/* PROBLEMS SECTION */}
        <section className="py-32 px-6 relative">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">時代に取り残されていませんか？</h2>
                <p className="text-xl text-slate-400">AIの進化スピードは人間の学習を遥かに超えています。</p>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: <Zap />, title: "ChatGPTを使ってもテンプレ回答ばかり", desc: "指示出し（プロンプト）の基礎を知らないため、AIの真のポテンシャルを引き出せていない状態です。" },
                { icon: <Code />, title: "プログラミング知識ゼロの壁", desc: "AIツールを連携させるには技術が必要だと勘違いし、手作業や古いシステムに依存していませんか？" },
                { icon: <Target />, title: "実務への落とし込み方が不明", desc: "「AIはすごい」と知っていても、自分自身の日常業務（企画、営業、事務）への応用方法が見えていない。" }
              ].map((item, i) => (
                <FadeIn delay={i * 0.2} key={i}>
                  <div className="glass-panel p-8 rounded-3xl h-full hover:bg-white/[0.08] transition-colors group cursor-default">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-accent-purple group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES SECTION (Bento Grid Style) */}
        <section className="py-32 px-6 bg-black/40 relative">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <div className="text-center mb-20">
                <span className="text-accent-blue font-bold tracking-widest uppercase text-sm mb-4 block">The Solution</span>
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">AIを<span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-pink-500">「使う側」</span>へ回る。</h2>
                <p className="text-xl text-slate-400 max-w-2xl mx-auto">当スクールが提供する、実践的かつ革新的なカリキュラムの特徴。</p>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
              <div className="md:col-span-2 glass-panel rounded-3xl p-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/20 blur-[80px] rounded-full group-hover:bg-accent-blue/30 transition-colors"></div>
                <h3 className="text-3xl font-bold text-white mb-4 relative z-10">プログラミング一切不要</h3>
                <p className="text-lg text-slate-400 relative z-10 max-w-md">自然言語でAIを自在に操る「プロンプトエンジニアリング」に特化。理系知識がなくても初日から業務を劇的に効率化できます。</p>
                <div className="absolute bottom-6 right-6 opacity-20 group-hover:opacity-40 transition-opacity">
                  <MessageSquare className="w-32 h-32" />
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-40 h-40 bg-pink-500/20 blur-[60px] rounded-full group-hover:bg-pink-500/30 transition-colors"></div>
                <h3 className="text-2xl font-bold text-white mb-4 relative z-10">コピペで使える<br />100のプロンプト集</h3>
                <p className="text-slate-400 relative z-10">実務ですぐに使える厳選されたプロンプトテンプレートを無償提供。</p>
                <div className="absolute bottom-6 right-6 opacity-20 group-hover:opacity-40 transition-opacity">
                  <CheckCircle2 className="w-20 h-20" />
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-10 relative overflow-hidden group">
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-emerald-500/20 blur-[60px] rounded-full group-hover:bg-emerald-500/30 transition-colors"></div>
                <h3 className="text-2xl font-bold text-white mb-4 relative z-10">現役プロによる<br />伴走サポート</h3>
                <p className="text-slate-400 relative z-10">学習でつまずくことはありません。第一線で活躍するエンジニアが24時間体制でチャットサポート。</p>
                <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-40 transition-opacity">
                  <Users className="w-20 h-20" />
                </div>
              </div>

              <div className="md:col-span-2 glass-panel rounded-3xl p-10 flex flex-col justify-center items-center text-center relative overflow-hidden group border-accent-purple/30">
                <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/10 to-transparent"></div>
                <h3 className="text-3xl font-bold text-white mb-6 relative z-10 border-b border-white/10 pb-6 w-full mt-auto">圧倒的な受講生実績</h3>
                <div className="flex justify-around w-full relative z-10 mb-auto">
                  <div>
                    <div className="text-5xl font-black text-white mb-2 text-glow">1,000<span className="text-2xl text-accent-purple">+</span></div>
                    <div className="text-slate-400 font-medium tracking-wide">累計受講者数</div>
                  </div>
                  <div>
                    <div className="text-5xl font-black text-white mb-2 text-glow">98<span className="text-2xl text-accent-purple">%</span></div>
                    <div className="text-slate-400 font-medium tracking-wide">顧客満足度</div>
                  </div>
                  <div>
                    <div className="text-5xl font-black text-white mb-2 text-glow">2.5<span className="text-2xl text-accent-purple">h</span></div>
                    <div className="text-slate-400 font-medium tracking-wide">平均残業削減/日</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-40 px-6 relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-accent-blue/5"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-accent-blue/20 rounded-full animate-[spin_60s_linear_infinite]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent-purple/20 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>

          <div className="max-w-4xl mx-auto text-center relative z-10 glass-panel p-12 md:p-20 rounded-[3rem] border-white/20 shadow-2xl">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
                未来の働き方を、<br />今ここから。
              </h2>
              <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
                まずは無料の完全ガイドブックを受け取り、AIによる業務革命の第一歩を踏み出しましょう。
              </p>

              <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="flex-1 bg-white/5 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
                  required
                />
                <button type="submit" className="bg-white text-dark-900 font-bold px-8 py-4 rounded-2xl hover:bg-slate-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                  無料でガイドを受け取る
                </button>
              </form>
              <p className="text-sm text-slate-500 mt-6">※いつでも配信解除が可能です。スパム行為は一切行いません。</p>
            </FadeIn>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/50 py-12 px-6 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <Brain className="w-6 h-6" />
            <span className="font-bold tracking-wider">AI MASTERY</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">特定商取引法に基づく表記</a>
            <a href="#" className="hover:text-white transition-colors">プライバシーポリシー</a>
            <a href="#" className="hover:text-white transition-colors">運営会社</a>
          </div>
          <div className="text-slate-600 text-sm">
            &copy; 2026 AI Mastery Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
