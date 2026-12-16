import { Card } from '@/components/ui/card';
import { cn } from 'cn';
import { ArrowUpRight, Book, Check, Clock, Target, Wand, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router';

const colorMap = {
  blue: {
    headerBg: 'from-blue-50/80 via-blue-50/30 to-white',
    iconBox: 'bg-blue-600 text-white shadow-[0_6px_16px_rgba(37,99,235,0.22)]',
    watermark: 'text-blue-600/[0.08]',
    subTag: 'text-blue-600',
    topBar: 'bg-linear-to-r from-blue-500 to-cyan-400',
    hoverBorder: 'hover:border-blue-300/70',
    footerHover: 'group-hover:bg-blue-600 group-hover:text-white',
    footerText: 'text-blue-600',
  },
  purple: {
    headerBg: 'from-violet-50/80 via-violet-50/30 to-white',
    iconBox: 'bg-violet-600 text-white shadow-[0_6px_16px_rgba(124,58,237,0.22)]',
    watermark: 'text-violet-600/[0.08]',
    subTag: 'text-violet-600',
    topBar: 'bg-linear-to-r from-violet-500 to-purple-400',
    hoverBorder: 'hover:border-violet-300/70',
    footerHover: 'group-hover:bg-violet-600 group-hover:text-white',
    footerText: 'text-violet-600',
  },
  green: {
    headerBg: 'from-emerald-50/80 via-emerald-50/30 to-white',
    iconBox: 'bg-emerald-600 text-white shadow-[0_6px_16px_rgba(5,150,105,0.22)]',
    watermark: 'text-emerald-600/[0.08]',
    subTag: 'text-emerald-600',
    topBar: 'bg-linear-to-r from-emerald-500 to-teal-400',
    hoverBorder: 'hover:border-emerald-300/70',
    footerHover: 'group-hover:bg-emerald-600 group-hover:text-white',
    footerText: 'text-emerald-600',
  },
  orange: {
    headerBg: 'from-amber-50/80 via-amber-50/30 to-white',
    iconBox: 'bg-amber-500 text-white shadow-[0_6px_16px_rgba(245,158,11,0.24)]',
    watermark: 'text-amber-600/[0.09]',
    subTag: 'text-amber-600',
    topBar: 'bg-linear-to-r from-amber-500 to-orange-400',
    hoverBorder: 'hover:border-amber-300/70',
    footerHover: 'group-hover:bg-amber-500 group-hover:text-white',
    footerText: 'text-amber-600',
  },
} as const;

type FeatureColor = keyof typeof colorMap;

type Feature = {
  id: number;
  icon: LucideIcon;
  title: string;
  desc: string;
  color: FeatureColor;
  url: string;
};

const coreFeatures: Feature[] = [
  {
    id: 1,
    icon: Book,
    title: '题库中心·精准选题',
    desc: '按学段/科目/年级/知识点五级目录精确定位，母子题分层体系。',
    color: 'blue',
    url: '/question',
  },
  {
    id: 2,
    icon: Wand,
    title: '智能组卷·一键成卷',
    desc: 'AI智能组卷+手动组卷+分层组卷，多种模式灵活选择。',
    color: 'purple',
    url: '/ops/paper',
  },
  {
    id: 3,
    icon: Check,
    title: '作业闭环·教学评补',
    desc: '布置→作答→批改→学情分析一站式闭环，解放教师时间。',
    color: 'green',
    url: '',
  },
  {
    id: 4,
    icon: Target,
    title: '精准学·个性路径',
    desc: '水平测试→诊断报告→个性化推送，因材施教精准提分。',
    color: 'orange',
    url: '',
  },
];

export default function Feature() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/60 bg-linear-to-b from-slate-50 via-blue-50/45 to-slate-100/90 py-22 lg:py-28">
      {/* 大尺度几何斜切色面 */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-130 w-130 -skew-x-12 bg-linear-to-br from-blue-100/70 via-cyan-50/40 to-transparent" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-130 w-140 -skew-x-12 bg-linear-to-tl from-emerald-100/60 via-teal-50/35 to-transparent" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-280 -translate-x-1/2 -translate-y-1/2 bg-white/60 blur-3xl" />

      <div className="relative mx-auto max-w-360 px-6 sm:px-10">
        {/* 区块标题 */}
        <div className="mb-14 text-center">
          <div className="mb-3 inline-flex items-center gap-2 border border-slate-200/80 bg-white/90 px-3.5 py-1 text-xs font-semibold tracking-wider text-slate-700 shadow-2xs">
            <span className="inline-block h-2 w-2 bg-emerald-500" />
            <span>全流程智能教学闭环</span>
          </div>
          <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">四大核心能力</h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-500 sm:text-base">覆盖精准教学全流程，助力教师高效教学、学生个性发展</p>
        </div>

        {/* 四张独立零圆角卡片 */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {coreFeatures.map((item, index) => {
            const IconComp = item.icon;
            const theme = colorMap[item.color];
            const isAvailable = Boolean(item.url);
            const [moduleName, mainTitle] = item.title.split('·');

            const cardContent = (
              <Card
                className={cn(
                  'group relative flex h-full flex-col justify-between gap-0 overflow-hidden rounded-none border border-slate-200/55 bg-white/95 p-0 shadow-[0_8px_24px_rgba(15,23,42,0.035)] transition-all duration-300',
                  isAvailable
                    ? cn('cursor-pointer hover:-translate-y-1.5 hover:shadow-[0_18px_38px_rgba(15,23,42,0.08)]', theme.hoverBorder)
                    : 'cursor-default',
                )}
              >
                {/* 顶部 2px 微渐变细线，精致不生硬 */}
                <div className={cn('h-0.5 w-full', theme.topBar)} />

                {/* 卡片上半部分：柔和同色系渐层头部 + 图标框 + 位置适中的水印编号 */}
                <div className={cn('relative bg-linear-to-b px-6 pt-7 pb-5', theme.headerBg)}>
                  <span
                    className={cn(
                      'pointer-events-none absolute top-5 right-6 font-mono text-5xl leading-none font-black tracking-tighter select-none transition-transform duration-300 group-hover:scale-105',
                      theme.watermark,
                    )}
                  >
                    0{index + 1}
                  </span>

                  <div
                    className={cn(
                      'relative z-10 flex size-13 items-center justify-center rounded-none transition-transform duration-300',
                      theme.iconBox,
                      isAvailable && 'group-hover:-translate-y-0.5',
                    )}
                  >
                    <IconComp className="size-6" />
                  </div>
                </div>

                {/* 卡片主体文案区 */}
                <div className="flex flex-1 flex-col px-6 pt-2 pb-6">
                  <div className={cn('mb-1 text-xs font-bold tracking-wider', theme.subTag)}>{moduleName}</div>
                  <h3 className="mb-3 text-xl font-extrabold tracking-tight text-slate-900">{mainTitle || item.title}</h3>
                  <p className="text-sm leading-[1.75] text-slate-500">{item.desc}</p>
                </div>

                {/* 全幅底部操作栏：极淡分割线 */}
                <div className="border-t border-slate-100/80">
                  {isAvailable ? (
                    <div
                      className={cn(
                        'flex items-center justify-between bg-slate-50/50 px-6 py-3.5 text-xs font-bold tracking-wide transition-colors duration-200',
                        theme.footerText,
                        theme.footerHover,
                      )}
                    >
                      <span>立即进入模块</span>
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  ) : (
                    <div className="flex items-center justify-between bg-slate-50/40 px-6 py-3.5 text-xs font-medium text-slate-400">
                      <span>功能建设中</span>
                      <Clock className="size-3.5 text-slate-300" />
                    </div>
                  )}
                </div>
              </Card>
            );

            return isAvailable ? (
              <Link key={item.id} to={item.url} className="block h-full">
                {cardContent}
              </Link>
            ) : (
              <div key={item.id} className="h-full">
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
