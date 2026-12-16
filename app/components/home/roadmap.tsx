import { cn } from 'cn';

const stepThemes = [
  {
    nodeBorder: 'border-emerald-600 shadow-[0_0_0_4px_rgba(5,150,105,0.12)]',
    nodePing: 'bg-emerald-500/25',
    nodeDot: 'bg-emerald-600',
    badgeActive: 'border-emerald-600 bg-emerald-600 text-white',
    badgeInactive: 'border-slate-200/90 bg-white/90 text-slate-600 group-hover:border-emerald-400 group-hover:text-emerald-700',
    cardActive: 'border-emerald-300/80 ring-1 ring-emerald-500/15',
    cardHover: 'hover:border-emerald-300/80',
    topBar: 'bg-linear-to-r from-emerald-500 to-teal-400',
    watermark: 'text-emerald-600/[0.08]',
    titleActive: 'text-emerald-950',
  },
  {
    nodeBorder: 'border-blue-600 shadow-[0_0_0_4px_rgba(37,99,235,0.12)]',
    nodePing: 'bg-blue-500/25',
    nodeDot: 'bg-blue-600',
    badgeActive: 'border-blue-600 bg-blue-600 text-white',
    badgeInactive: 'border-slate-200/90 bg-white/90 text-slate-600 group-hover:border-blue-400 group-hover:text-blue-700',
    cardActive: 'border-blue-300/80 ring-1 ring-blue-500/15',
    cardHover: 'hover:border-blue-300/80',
    topBar: 'bg-linear-to-r from-blue-500 to-cyan-400',
    watermark: 'text-blue-600/[0.08]',
    titleActive: 'text-blue-950',
  },
  {
    nodeBorder: 'border-violet-600 shadow-[0_0_0_4px_rgba(124,58,237,0.12)]',
    nodePing: 'bg-violet-500/25',
    nodeDot: 'bg-violet-600',
    badgeActive: 'border-violet-600 bg-violet-600 text-white',
    badgeInactive: 'border-slate-200/90 bg-white/90 text-slate-600 group-hover:border-violet-400 group-hover:text-violet-700',
    cardActive: 'border-violet-300/80 ring-1 ring-violet-500/15',
    cardHover: 'hover:border-violet-300/80',
    topBar: 'bg-linear-to-r from-violet-500 to-purple-400',
    watermark: 'text-violet-600/[0.08]',
    titleActive: 'text-violet-950',
  },
  {
    nodeBorder: 'border-amber-500 shadow-[0_0_0_4px_rgba(245,158,11,0.14)]',
    nodePing: 'bg-amber-500/25',
    nodeDot: 'bg-amber-500',
    badgeActive: 'border-amber-500 bg-amber-500 text-white',
    badgeInactive: 'border-slate-200/90 bg-white/90 text-slate-600 group-hover:border-amber-400 group-hover:text-amber-700',
    cardActive: 'border-amber-300/80 ring-1 ring-amber-500/15',
    cardHover: 'hover:border-amber-300/80',
    topBar: 'bg-linear-to-r from-amber-500 to-orange-400',
    watermark: 'text-amber-600/[0.09]',
    titleActive: 'text-amber-950',
  },
] as const;

interface Milestone {
  year: string;
  title: string;
  desc: string;
  active?: boolean;
}

const milestones: Milestone[] = [
  { year: '第1年', title: '基础平台与资源生态', desc: '初中数学代数式模块 + 基础组卷 + 贡献机制', active: true },
  { year: '第2年', title: '教学闭环与数据沉淀', desc: '布置-作答-批改-分析全闭环 + 学情报告' },
  { year: '第3年', title: '个性化与智能化突破', desc: 'AI推荐 + 辅助评阅 + 错题溯源' },
  { year: '3-5年', title: '开放生态多学科融合', desc: 'API开放 + 多学科 + 区域应用' },
];

export default function Roadmap() {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/70 bg-linear-to-b from-slate-50 via-blue-50/40 to-slate-100/80 py-22 lg:py-28">
      {/* 大尺度斜切几何光面 */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-130 w-130 -skew-x-12 bg-linear-to-br from-blue-100/65 via-cyan-50/35 to-transparent" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-130 w-140 -skew-x-12 bg-linear-to-tl from-emerald-100/55 via-teal-50/30 to-transparent" />

      {/* 全幅宽屏容器 */}
      <div className="relative mx-auto w-full max-w-480 px-6 sm:px-10 lg:px-14">
        {/* 区块标题 */}
        <div className="mb-16 text-center">
          <div className="mb-3 inline-flex items-center gap-2 border border-emerald-200/80 bg-white/90 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-800 shadow-2xs">
            <span className="inline-block h-2 w-2 bg-emerald-600" />
            <span>战略演进蓝图</span>
          </div>
          <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">发展里程碑</h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-500 sm:text-base">分阶段建设，稳步迈向智能开放教育生态</p>
        </div>

        {/* 桌面端四色光谱演进时间轴线 */}
        <div className="relative">
          <div className="pointer-events-none absolute top-4.5 right-[12.5%] left-[12.5%] hidden h-0.5 bg-linear-to-r from-emerald-400 via-blue-400 via-60% to-amber-400 opacity-45 lg:block" />

          {/* 四阶段卡片矩阵：翡翠绿 -> 科技蓝 -> 紫罗兰 -> 琥珀橙 递进配色 */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {milestones.map((m, i) => {
              const isActive = Boolean(m.active);
              const theme = stepThemes[i % stepThemes.length];

              return (
                <div key={i} className="group relative flex flex-col">
                  {/* 顶部时间轴节点区 */}
                  <div className="mb-5 flex items-center gap-3 lg:flex-col lg:items-center lg:gap-2.5">
                    {/* 零圆角方形双层坐标节点 */}
                    <div
                      className={cn(
                        'relative z-10 flex size-9 shrink-0 items-center justify-center rounded-none border bg-white transition-transform duration-300 group-hover:scale-110',
                        isActive ? theme.nodeBorder : 'border-slate-300',
                      )}
                    >
                      {isActive && <span className={cn('pointer-events-none absolute -inset-1 animate-ping', theme.nodePing)} />}
                      <span
                        className={cn(
                          'size-3 rounded-none transition-colors',
                          isActive ? theme.nodeDot : cn('bg-slate-300 group-hover:opacity-90', `group-hover:${theme.nodeDot}`),
                        )}
                      />
                    </div>

                    {/* 阶段年份标签：统一固定高度 h-6.5 + leading-none + items-center，解决中英文混排基线偏上问题 */}
                    <span
                      className={cn(
                        'inline-flex h-6.5 items-center justify-center gap-1.5 border px-3 text-xs leading-none font-bold tracking-wider transition-colors',
                        isActive ? theme.badgeActive : theme.badgeInactive,
                      )}
                    >
                      <span>{m.year}</span>
                      {isActive && <span className="text-[11px] leading-none font-normal opacity-95">· 当前阶段</span>}
                    </span>
                  </div>

                  {/* 下方零圆角阶段详情卡片 */}
                  <div
                    className={cn(
                      'relative flex flex-1 flex-col justify-between overflow-hidden rounded-none border bg-white/95 p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] backdrop-blur-xs transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_18px_38px_rgba(15,23,42,0.08)]',
                      isActive ? theme.cardActive : cn('border-slate-200/60', theme.cardHover),
                    )}
                  >
                    {/* 顶部 2px 阶段专属渐变色条 */}
                    <div
                      className={cn(
                        'absolute inset-x-0 top-0 h-0.5 transition-opacity duration-300',
                        theme.topBar,
                        isActive ? 'opacity-100' : 'opacity-45 group-hover:opacity-100',
                      )}
                    />

                    {/* 右上角阶段水印编号 */}
                    <span
                      className={cn(
                        'pointer-events-none absolute top-4 right-5 font-mono text-4xl leading-none font-black tracking-tighter select-none transition-transform duration-300 group-hover:scale-105',
                        theme.watermark,
                      )}
                    >
                      0{i + 1}
                    </span>

                    <div>
                      <h3
                        className={cn('mb-3 pr-8 text-lg font-extrabold tracking-tight sm:text-xl', isActive ? theme.titleActive : 'text-slate-900')}
                      >
                        {m.title}
                      </h3>
                      <p className="text-sm leading-[1.8] text-slate-500">{m.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
