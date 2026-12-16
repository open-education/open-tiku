import { Badge } from '@/components/ui/badge';
import { cn } from 'cn';

const badgeTags = [
  { name: '题型标签', dot: 'bg-blue-500' },
  { name: '核心素养', dot: 'bg-emerald-500' },
  { name: '知识点', dot: 'bg-violet-500' },
  { name: '难度星级', dot: 'bg-amber-500' },
  { name: '适用场景', dot: 'bg-rose-500' },
];

const variantColorMap = {
  emerald: {
    topBar: 'bg-emerald-500',
    headerBg: 'from-emerald-50/90 to-white',
    titleText: 'text-emerald-700',
    hoverShadow: 'hover:shadow-[0_12px_24px_rgba(16,185,129,0.14)] hover:border-emerald-300',
    dotActive: 'bg-emerald-500',
  },
  blue: {
    topBar: 'bg-blue-500',
    headerBg: 'from-blue-50/90 to-white',
    titleText: 'text-blue-700',
    hoverShadow: 'hover:shadow-[0_12px_24px_rgba(59,130,246,0.14)] hover:border-blue-300',
    dotActive: 'bg-blue-500',
  },
  amber: {
    topBar: 'bg-amber-500',
    headerBg: 'from-amber-50/90 to-white',
    titleText: 'text-amber-700',
    hoverShadow: 'hover:shadow-[0_12px_24px_rgba(245,158,11,0.16)] hover:border-amber-300',
    dotActive: 'bg-amber-500',
  },
  red: {
    topBar: 'bg-rose-500',
    headerBg: 'from-rose-50/90 to-white',
    titleText: 'text-rose-700',
    hoverShadow: 'hover:shadow-[0_12px_24px_rgba(244,63,94,0.14)] hover:border-rose-300',
    dotActive: 'bg-rose-500',
  },
} as const;

const variants = [
  { level: 1, label: '基础变式', desc: '概念理解', color: 'emerald' },
  { level: 2, label: '提升变式', desc: '思维进阶', color: 'blue' },
  { level: 3, label: '应用变式', desc: '实际应用', color: 'amber' },
  { level: 4, label: '拓展变式', desc: '创新挑战', color: 'red' },
] as const;

export default function Layered() {
  return (
    <section className="relative overflow-hidden border-b border-emerald-200/60 bg-linear-to-b from-white via-emerald-50/45 to-teal-50/65 py-22 lg:py-28">
      {/* 大尺度几何斜切光面 */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-130 w-130 -skew-x-12 bg-linear-to-bl from-emerald-100/60 via-teal-50/35 to-transparent" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-130 w-140 -skew-x-12 bg-linear-to-tr from-blue-100/50 via-cyan-50/30 to-transparent" />

      <div className="relative mx-auto max-w-360 px-6 sm:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* 左侧 5 栏：核心理念与五维标签 */}
          <div className="lg:col-span-5">
            <div className="mb-4 inline-flex items-center gap-2 border border-emerald-200/80 bg-white/90 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-800 shadow-2xs">
              <span className="inline-block h-2 w-2 bg-amber-500" />
              <span>分层知识图谱</span>
            </div>

            <h2 className="mb-5 text-2xl leading-[1.35] font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              以母子题为核心的
              <span className="text-emerald-700">分层资源体系</span>
            </h2>

            <p className="mb-8 text-sm leading-[1.9] text-slate-600 sm:text-base">
              每一道母题对应四类变式题：基础变式 → 提升变式 → 应用变式 → 拓展变式。
              每道题配套五维标签（题型/核心素养/知识点/难度/适用场景）与完整解析，满足不同层次学生的学习需求。
            </p>

            <div className="flex flex-wrap gap-2.5">
              {badgeTags.map((t) => (
                <Badge
                  key={t.name}
                  variant="outline"
                  className="rounded-none border-emerald-200/80 bg-white/90 px-3.5 py-2 text-xs font-medium text-slate-700 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-white"
                >
                  <span className={cn('mr-1.5 inline-block h-1.5 w-1.5', t.dot)} />
                  {t.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* 右侧 7 栏：强色彩对比 + 微交互动画的母子题分层图谱 */}
          <div className="flex flex-col items-center lg:col-span-7">
            {/* 母题核心节点 */}
            <div className="group relative">
              <div className="pointer-events-none absolute -inset-1.5 animate-pulse bg-amber-400/25 blur-xs" />
              <div className="relative w-58 border border-amber-400/50 bg-linear-to-br from-amber-500 via-amber-500 to-orange-600 px-5 py-3.5 text-center text-white shadow-[0_10px_24px_rgba(245,158,11,0.28)] transition-transform duration-300 group-hover:scale-[1.03]">
                <div className="mb-0.5 text-[15px] font-extrabold tracking-wider">母题</div>
                <div className="text-[11px] font-medium text-amber-50">中考经典考法</div>
              </div>
            </div>

            {/* 树状连接线 */}
            <div className="h-7 w-0.5 bg-linear-to-b from-amber-400 to-emerald-400" />

            <div className="relative w-full">
              <div className="absolute inset-x-[12.5%] top-0 h-0.5 bg-emerald-400/70" />
              <div className="grid grid-cols-4">
                {variants.map((v) => (
                  <div key={v.label} className="flex justify-center">
                    <div className="h-6 w-0.5 bg-emerald-400/70" />
                  </div>
                ))}
              </div>
            </div>

            {/* 四类变式子节点：去掉 LV 标签，纯中文排版更干净 */}
            <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3.5">
              {variants.map((v) => {
                const style = variantColorMap[v.color];
                return (
                  <div
                    key={v.label}
                    className={cn(
                      'group relative overflow-hidden border border-slate-200/80 bg-white text-center shadow-[0_6px_16px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1.5',
                      style.hoverShadow,
                    )}
                  >
                    {/* 顶部主题色条 */}
                    <div className={cn('h-1 w-full transition-all duration-300 group-hover:h-1.5', style.topBar)} />

                    {/* 柔和同色系浅底头部 */}
                    <div className={cn('bg-linear-to-b px-3 pt-4 pb-1.5', style.headerBg)}>
                      <div className={cn('text-sm font-extrabold tracking-tight', style.titleText)}>{v.label}</div>
                    </div>

                    {/* 底部描述与阶梯难度进度方块 */}
                    <div className="px-3 pt-0.5 pb-4">
                      <div className="text-[11px] font-medium text-slate-500">{v.desc}</div>
                      <div className="mt-2.5 flex items-center justify-center gap-1">
                        {[1, 2, 3, 4].map((step) => (
                          <span
                            key={step}
                            className={cn(
                              'h-1.5 w-3 transition-transform duration-300 group-hover:scale-y-125',
                              step <= v.level ? style.dotActive : 'bg-slate-200',
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 底部五维结构化标签说明条 */}
            <div className="mt-7 w-full border border-emerald-200/80 bg-white/95 p-5 shadow-[0_8px_20px_rgba(15,23,42,0.04)] backdrop-blur-xs transition-colors hover:border-emerald-300">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
                  <span className="inline-block h-2.5 w-2.5 bg-emerald-600" />
                  <span>五维结构化标签体系</span>
                </div>
                <span className="text-[11px] font-medium text-emerald-700">完整解析 · 思路介绍 · 易错点提示</span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {badgeTags.map((tag) => (
                  <div
                    key={tag.name}
                    className="flex items-center justify-center gap-1.5 border border-slate-100 bg-slate-50/80 px-2.5 py-2 text-xs font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50/50 hover:text-emerald-900"
                  >
                    <span className={cn('h-1.5 w-1.5 shrink-0', tag.dot)} />
                    <span>{tag.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
