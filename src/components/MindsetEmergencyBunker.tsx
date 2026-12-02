import React, { useState, useEffect } from 'react';
import {
  MINDSET_CARDS,
  BOOST_QUOTES,
  MOCK_EXAM_COUNSELING_CHAPTERS,
  CounselingCallout,
} from '../data/mindsetCards';
import {
  HeartHandshake,
  ShieldCheck,
  AlertTriangle,
  Flame,
  RefreshCw,
  Wind,
  CheckCircle2,
  BookOpen,
  Lightbulb,
  Info,
  MessageSquareQuote,
  Compass,
} from 'lucide-react';

const MOCK_EXAM_CARD_IDS = new Set(['mock-self-handicapping', 'mock-chain-break-pain']);

const CounselingCalloutBox: React.FC<{ callout: CounselingCallout }> = ({ callout }) => {
  const styles =
    callout.variant === 'warning'
      ? {
          container: 'border-amber-800/60 bg-amber-950/20',
          header: 'text-amber-300',
          badge: 'bg-amber-950/80 text-amber-300 border-amber-800/60',
          icon: <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />,
        }
      : callout.variant === 'tip'
      ? {
          container: 'border-emerald-800/60 bg-emerald-950/20',
          header: 'text-emerald-300',
          badge: 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60',
          icon: <Lightbulb className="h-4 w-4 text-emerald-400 shrink-0" />,
        }
      : {
          container: 'border-cyan-800/60 bg-cyan-950/20',
          header: 'text-cyan-300',
          badge: 'bg-cyan-950/80 text-cyan-300 border-cyan-800/60',
          icon: <Info className="h-4 w-4 text-cyan-400 shrink-0" />,
        };

  return (
    <div className={`rounded-xl border p-4 space-y-3 ${styles.container}`}>
      <div className={`flex items-center gap-2 text-xs sm:text-sm font-bold ${styles.header}`}>
        {styles.icon}
        <span>{callout.title}</span>
      </div>

      {callout.body && (
        <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">{callout.body}</p>
      )}

      {callout.items && callout.items.length > 0 && (
        <div className="space-y-2.5 pt-1">
          {callout.items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-lg bg-slate-950/70 border border-slate-800/80 p-3 flex items-start gap-3"
            >
              <span
                className={`text-[11px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0 mt-0.5 ${styles.badge}`}
              >
                0{idx + 1}
              </span>
              <div className="space-y-1 text-xs leading-relaxed">
                <div className="font-bold text-white">{item.label}</div>
                <p className="text-slate-300">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const MindsetEmergencyBunker: React.FC = () => {
  const [activeCardId, setActiveCardId] = useState<string>(MINDSET_CARDS[0].id);
  const [breathingStep, setBreathingStep] = useState<'idle' | 'inhale' | 'hold' | 'exhale'>('idle');
  const [breathingTimer, setBreathingTimer] = useState(0);
  const [randomQuote, setRandomQuote] = useState(BOOST_QUOTES[0]);
  const [counselingFilter, setCounselingFilter] = useState<string>('all');

  const activeCard = MINDSET_CARDS.find((c) => c.id === activeCardId) || MINDSET_CARDS[0];
  const visibleChapters =
    counselingFilter === 'all'
      ? MOCK_EXAM_COUNSELING_CHAPTERS
      : MOCK_EXAM_COUNSELING_CHAPTERS.filter((ch) => ch.id === counselingFilter);

  const rollQuote = () => {
    const next = BOOST_QUOTES[Math.floor(Math.random() * BOOST_QUOTES.length)];
    setRandomQuote(next);
  };

  // 4-7-8 Breathing logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (breathingStep === 'inhale') {
      interval = setInterval(() => {
        setBreathingTimer((prev) => {
          if (prev >= 4) {
            setBreathingStep('hold');
            return 1;
          }
          return prev + 1;
        });
      }, 1000);
    } else if (breathingStep === 'hold') {
      interval = setInterval(() => {
        setBreathingTimer((prev) => {
          if (prev >= 7) {
            setBreathingStep('exhale');
            return 1;
          }
          return prev + 1;
        });
      }, 1000);
    } else if (breathingStep === 'exhale') {
      interval = setInterval(() => {
        setBreathingTimer((prev) => {
          if (prev >= 8) {
            setBreathingStep('inhale');
            return 1;
          }
          return prev + 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [breathingStep]);

  const startBreathing = () => {
    setBreathingStep('inhale');
    setBreathingTimer(1);
  };

  const stopBreathing = () => {
    setBreathingStep('idle');
    setBreathingTimer(0);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div className="border-b border-rose-950/80 pb-4">
        <div className="flex items-center gap-2">
          <HeartHandshake className="h-5 w-5 text-rose-400" />
          <h1 className="text-lg sm:text-xl font-bold text-white font-['Plus_Jakarta_Sans',sans-serif]">
            心理急救箱 (Mental Resilience Bunker)
          </h1>
        </div>
        <p className="text-xs text-rose-300/80 mt-1">
          专治模拟卷受挫逃避、后视镜懊悔、沉没成本痛感、完蛋恐慌与无力感。你比想象中更强大！
        </p>
      </div>

      {/* 2. Emergency Breathing Station & Hero Quote */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Breathing pacer */}
        <div className="rounded-xl border border-rose-900/50 bg-gradient-to-b from-rose-950/40 to-slate-950 p-5 flex flex-col items-center justify-between text-center">
          <div className="w-full flex items-center justify-between text-xs text-rose-400 font-semibold mb-2">
            <span className="flex items-center gap-1.5">
              <Wind className="h-4 w-4" />
              <span>4-7-8 神经重置呼吸法</span>
            </span>
            <span className="text-[11px] text-slate-500 font-mono">1分钟降皮质醇</span>
          </div>

          <div className="my-6 relative flex items-center justify-center">
            {/* Animated circle */}
            <div
              className={`h-32 w-32 rounded-full border-2 flex flex-col items-center justify-center transition-all duration-1000 ${
                breathingStep === 'inhale'
                  ? 'border-cyan-400 bg-cyan-950/40 scale-110 shadow-lg shadow-cyan-950'
                  : breathingStep === 'hold'
                  ? 'border-amber-400 bg-amber-950/40 scale-110 shadow-lg shadow-amber-950'
                  : breathingStep === 'exhale'
                  ? 'border-emerald-400 bg-emerald-950/40 scale-90'
                  : 'border-slate-800 bg-slate-900/60'
              }`}
            >
              <span className="text-xs font-bold text-white">
                {breathingStep === 'idle'
                  ? '准备开始'
                  : breathingStep === 'inhale'
                  ? '吸气 (4秒)'
                  : breathingStep === 'hold'
                  ? '屏息 (7秒)'
                  : '慢呼气 (8秒)'}
              </span>
              {breathingStep !== 'idle' && (
                <span className="text-2xl font-mono font-black text-rose-300 mt-1">
                  {breathingTimer}s
                </span>
              )}
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
            感到恐慌或手心发凉时，跟随节律呼吸3次，物理打断交感神经的急性过载。
          </p>

          {breathingStep === 'idle' ? (
            <button
              onClick={startBreathing}
              className="w-full py-2 rounded-lg bg-rose-950/80 hover:bg-rose-900 border border-rose-800/60 text-xs font-semibold text-rose-200 transition-colors"
            >
              启动呼吸急救
            </button>
          ) : (
            <button
              onClick={stopBreathing}
              className="w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 transition-colors"
            >
              结束呼吸练习
            </button>
          )}
        </div>

        {/* Real Battle Reality Card */}
        <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-slate-900/50 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-amber-400 font-semibold mb-3">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" />
                <span>工科考研客观现实审判：为什么你绝对没有完蛋？</span>
              </span>
              <span className="text-slate-500 font-mono">理性数据核验</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs mb-4">
              <div className="rounded-lg bg-slate-950/60 p-3 border border-slate-800/80">
                <span className="font-bold text-cyan-400">底牌 1：数据结构已拿下</span>
                <p className="text-slate-300 text-[11px] leading-relaxed mt-1">
                  408最让人闻风丧胆的代码大题和树/图算法已被你9月份死磕通关。最硬的盾已经打造完毕，你已经甩开了大批跨考生！
                </p>
              </div>

              <div className="rounded-lg bg-slate-950/60 p-3 border border-slate-800/80">
                <span className="font-bold text-amber-400">底牌 2：考的是数二而不是数一</span>
                <p className="text-slate-300 text-[11px] leading-relaxed mt-1">
                  高数下册数二不考三重积分、曲面积分、级数，更没有概率论！内容体量不到数一的三分之一，15天完全可以打穿！
                </p>
              </div>

              <div className="rounded-lg bg-slate-950/60 p-3 border border-slate-800/80">
                <span className="font-bold text-emerald-400">底牌 3：英语每天保持在正轨</span>
                <p className="text-slate-300 text-[11px] leading-relaxed mt-1">
                  每天一篇精做+复盘，基本功每天在累积。远强于那些单词没背完、不敢碰真题的同学，下旬加上作文即可从容过线。
                </p>
              </div>

              <div className="rounded-lg bg-slate-950/60 p-3 border border-slate-800/80">
                <span className="font-bold text-indigo-400">底牌 4：政治10月起步是常态</span>
                <p className="text-slate-300 text-[11px] leading-relaxed mt-1">
                  数二+408的高分考生，政治10月看手册、11月刷肖八、12月背肖四稳拿65-72分是常规操作。你现在的启动时间完全属于第一梯队！
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-slate-950/80 p-3 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-xs text-rose-300 italic">
              {randomQuote}
            </span>
            <button
              onClick={rollQuote}
              className="text-[11px] text-slate-400 hover:text-rose-300 flex items-center gap-1 shrink-0"
            >
              <RefreshCw className="h-3 w-3" />
              <span>换一句</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Deep Mental Antidotes Tabs */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Flame className="h-4 w-4 text-rose-400" />
          <span>七大心魔靶向急救药箱 (Targeted Mental Antidotes)</span>
        </h2>

        {/* Tab Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {MINDSET_CARDS.map((card) => {
            const isMockExamCard = MOCK_EXAM_CARD_IDS.has(card.id);
            return (
              <button
                key={card.id}
                onClick={() => setActiveCardId(card.id)}
                className={`p-2.5 rounded-lg text-left border transition-all text-xs font-semibold ${
                  activeCardId === card.id
                    ? 'border-rose-700 bg-rose-950/50 text-rose-200 shadow-xs'
                    : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <div
                  className={`text-[11px] font-mono mb-0.5 ${
                    isMockExamCard ? 'text-amber-400' : 'text-slate-500'
                  }`}
                >
                  {isMockExamCard ? '模拟卷专项' : '心魔诊断'}
                </div>
                <div className="truncate">{card.trigger.slice(0, 14)}...</div>
              </button>
            );
          })}
        </div>

        {/* Active Antidote Article Card */}
        <div className="rounded-xl border border-rose-900/40 bg-slate-900/60 p-5 space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <span className="text-xs font-mono text-rose-400 font-bold">
              [急救处方] {activeCard.trigger}
            </span>
            <h3 className="text-base font-bold text-white mt-1">
              情绪症候：{activeCard.feeling}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-lg bg-slate-950/60 p-3.5 border border-slate-800/80 space-y-1.5">
              <span className="font-bold text-amber-400">底层心魔剖析 (Root Cause)：</span>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {activeCard.rootCause}
              </p>
            </div>

            <div className="rounded-lg bg-rose-950/20 p-3.5 border border-rose-950/60 space-y-1.5">
              <span className="font-bold text-rose-300">战地反击解药 (Antidote)：</span>
              <p className="text-rose-200/90 text-[11px] leading-relaxed">
                {activeCard.antidote}
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-slate-950/40 p-3.5 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-emerald-400">未来 24 小时行动协议 (Action Protocol)：</span>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {activeCard.actionProtocol.map((action, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{action}</span>
                </li>
              ))}
            </ul>
          </div>

          <blockquote className="border-l-2 border-rose-500 pl-3 py-1 text-xs italic text-slate-300">
            {activeCard.quote}
          </blockquote>
        </div>
      </div>

      {/* 4. Full Psychological Counseling & Behavioral Correction Guide */}
      <div className="space-y-4 pt-2 border-t border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-amber-400" />
              <span>考研备考心理调节与纠正 · 逃避心理深度疏导</span>
            </h2>
            <p className="text-[11px] text-slate-400 mt-0.5">
              针对模拟卷打击引发的畏难逃避、自我设障与“学了这么久还是不会”的挫败感，完整实录与强制矫正规范。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setCounselingFilter('all')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                counselingFilter === 'all'
                  ? 'border-amber-600/80 bg-amber-950/50 text-amber-200'
                  : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:text-slate-200'
              }`}
            >
              全文通读
            </button>
            {MOCK_EXAM_COUNSELING_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                onClick={() => setCounselingFilter(ch.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  counselingFilter === ch.id
                    ? 'border-amber-600/80 bg-amber-950/50 text-amber-200'
                    : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:text-slate-200'
                }`}
              >
                {ch.chapterNumber}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {visibleChapters.map((chapter) => (
            <article
              key={chapter.id}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6 space-y-5"
            >
              {/* Chapter Header */}
              <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-800 pb-3.5">
                <span className="px-2 py-0.5 rounded bg-rose-950/70 border border-rose-800/60 text-[11px] font-mono font-bold text-rose-300">
                  {chapter.chapterNumber}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white">{chapter.shortTitle}</h3>
              </div>

              {/* User Voice Quote */}
              <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-4 flex items-start gap-3">
                <MessageSquareQuote className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-[11px] font-mono text-rose-400/90 font-semibold">
                    备考心声 · 真实困扰
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                    “{chapter.userVoice}”
                  </p>
                </div>
              </div>

              {/* Opening Analysis */}
              <div className="space-y-2.5">
                {chapter.openingParagraphs.map((para, idx) => (
                  <p key={idx} className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              {/* Primary Callout */}
              <CounselingCalloutBox callout={chapter.primaryCallout} />

              {/* Breakdown Section */}
              <div className="space-y-3">
                <p className="text-xs sm:text-[13px] font-semibold text-slate-200">
                  {chapter.breakdownIntro}
                </p>
                <div className="space-y-3">
                  {chapter.breakdownPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-slate-950/60 border border-slate-800/80 p-4 space-y-2"
                    >
                      <h4 className="text-xs sm:text-[13px] font-bold text-amber-300">
                        {point.title}
                      </h4>
                      {point.paragraphs.map((p, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-xs sm:text-[13px] text-slate-300 leading-relaxed"
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Callout */}
              <div className="space-y-3">
                {chapter.actionIntro && (
                  <p className="text-xs sm:text-[13px] font-semibold text-slate-200">
                    {chapter.actionIntro}
                  </p>
                )}
                <CounselingCalloutBox callout={chapter.actionCallout} />
              </div>

              {/* Closing Encouragement */}
              <div className="rounded-lg border border-rose-900/50 bg-rose-950/20 p-4 flex items-start gap-3">
                <Compass className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-2">
                  {chapter.closingParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-xs sm:text-[13px] text-rose-100/90 leading-relaxed font-medium"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
