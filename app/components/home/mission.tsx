import { cn } from 'cn';
import { BookOpen, ChartArea, GraduationCap, Users } from 'lucide-react';

const themeMap = {
  emerald: {
    topBar: 'bg-linear-to-r from-emerald-500 to-teal-400',
    headerBg: 'from-emerald-50/80 via-emerald-50/30 to-white',
    iconBox: 'bg-emerald-600 text-white shadow-[0_6px_16px_rgba(5,150,105,0.22)]',
    watermark: 'text-emerald-600/[0.08]',
    hoverBorder: 'hover:border-emerald-300/80',
  },
  blue: {
    topBar: 'bg-linear-to-r from-blue-500 to-cyan-400',
    headerBg: 'from-blue-50/80 via-blue-50/30 to-white',
    iconBox: 'bg-blue-600 text-white shadow-[0_6px_16px_rgba(37,99,235,0.22)]',
    watermark: 'text-blue-600/[0.08]',
    hoverBorder: 'hover:border-blue-300/80',
  },
  amber: {
    topBar: 'bg-linear-to-r from-amber-500 to-orange-400',
    headerBg: 'from-amber-50/80 via-amber-50/30 to-white',
    iconBox: 'bg-amber-500 text-white shadow-[0_6px_16px_rgba(245,158,11,0.24)]',
    watermark: 'text-amber-600/[0.09]',
    hoverBorder: 'hover:border-amber-300/80',
  },
  violet: {
    topBar: 'bg-linear-to-r from-violet-500 to-purple-400',
    headerBg: 'from-violet-50/80 via-violet-50/30 to-white',
    iconBox: 'bg-violet-600 text-white shadow-[0_6px_16px_rgba(124,58,237,0.22)]',
    watermark: 'text-violet-600/[0.08]',
    hoverBorder: 'hover:border-violet-300/80',
  },
} as const;

type ThemeKey = keyof typeof themeMap;

const missionItems: Array<{
  icon: typeof GraduationCap;
  title: string;
  desc: string;
  theme: ThemeKey;
}> = [
  {
    icon: GraduationCap,
    title: '为教师减负提效',
    desc: '一站式出题/组卷/批改/学情工具，让教师从重复劳动中解放。',
    theme: 'emerald',
  },
  {
    icon: Users,
    title: '为学生精准赋能',
    desc: '学情数据定位薄弱点，个性化推送练习，针对性提升。',
    theme: 'blue',
  },
  {
    icon: BookOpen,
    title: '为教育资源增值',
    desc: '共建共享动态生长的区域数字化资源库，优质资源流动。',
    theme: 'amber',
  },
  {
    icon: ChartArea,
    title: '为管理提供支撑',
    desc: '数据驱动的教学决策依据，助力教学改革与质量提升。',
    theme: 'violet',
  },
];

export default function Mission() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-white via-emerald-50/50 to-teal-100/60 py-22 lg:py-28">
      {/* 与前四屏统一的大尺度斜切几何光面：无格子线、通透自然 */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-130 w-130 -skew-x-12 bg-linear-to-bl from-emerald-100/65 via-teal-50/35 to-transparent" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-130 w-140 -skew-x-12 bg-linear-to-tr from-blue-100/45 via-cyan-50/25 to-transparent" />

      {/* 全幅宽屏容器：与 Board 第四屏左右边缘对齐 */}
      <div className="relative mx-auto w-full max-w-480 px-6 sm:px-10 lg:px-14">
        {/* 区块标题：居中对称排版，与前几屏保持统一视觉节奏 */}
        <div className="mb-14 text-center">
          <div className="mb-3 inline-flex items-center gap-2 border border-emerald-200/80 bg-white/90 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-800 shadow-2xs">
            <span className="inline-block h-2 w-2 bg-emerald-600" />
            <span>生态愿景与使命</span>
          </div>
          <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">平台价值</h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-500 sm:text-base">开放协作汇聚教育智慧，人工智能赋能因材施教</p>
        </div>

        {/* 四列零圆角卡片：去除 rounded-full，统一左对齐高级展板排版 */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {missionItems.map((m, i) => {
            const IconComp = m.icon;
            const style = themeMap[m.theme];

            return (
              <div
                key={i}
                className={cn(
                  'group relative flex flex-col justify-between overflow-hidden rounded-none border border-slate-200/60 bg-white/95 shadow-[0_8px_24px_rgba(15,23,42,0.035)] backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_38px_rgba(15,23,42,0.08)]',
                  style.hoverBorder,
                )}
              >
                {/* 顶部 2px 微渐变主题色线 */}
                <div className={cn('h-0.5 w-full', style.topBar)} />

                {/* 上半部分：微渐变头部 + 零圆角实心图标框 + 右上角适中水印序号 */}
                <div className={cn('relative bg-linear-to-b px-6 pt-7 pb-5', style.headerBg)}>
                  <span
                    className={cn(
                      'pointer-events-none absolute top-5 right-6 font-mono text-5xl leading-none font-black tracking-tighter select-none transition-transform duration-300 group-hover:scale-105',
                      style.watermark,
                    )}
                  >
                    0{i + 1}
                  </span>

                  <div
                    className={cn(
                      'relative z-10 flex size-13 items-center justify-center rounded-none transition-transform duration-300 group-hover:-translate-y-0.5',
                      style.iconBox,
                    )}
                  >
                    <IconComp className="size-6" />
                  </div>
                </div>

                {/* 下半部分：标题与描述 */}
                <div className="flex-1 px-6 pt-2 pb-8">
                  <h3 className="mb-3 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">{m.title}</h3>
                  <p className="text-sm leading-[1.8] text-slate-500">{m.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
