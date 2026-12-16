import { Badge } from '@/components/ui/badge';
import type { CountInfo } from '@/type/bord';
import { formatNumber } from '@/util/fmt';
import { cn } from 'cn';

interface CountStatProps {
  id: number;
  count: string;
  className: string;
  title: string;
}

interface HeroProps {
  countInfo?: CountInfo;
}

export default function Hero({
  countInfo = {
    textbookNum: 0,
    questionNum: 0,
    paperNum: 0,
    teacherNum: 0,
    studentNum: 0,
  },
}: HeroProps) {
  const stats: CountStatProps[] = [
    {
      id: 1,
      count: formatNumber(countInfo.textbookNum),
      className: 'text-orange-600',
      title: '本教材',
    },
    {
      id: 2,
      count: formatNumber(countInfo.questionNum),
      className: 'text-emerald-600',
      title: '道优质题目',
    },
    {
      id: 3,
      count: formatNumber(countInfo.paperNum),
      className: 'text-blue-600',
      title: '套试卷',
    },
    {
      id: 4,
      count: formatNumber(countInfo.teacherNum),
      className: 'text-pink-600',
      title: '位共建教师',
    },
    {
      id: 5,
      count: formatNumber(countInfo.studentNum),
      className: 'text-sky-600',
      title: '位学生',
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-emerald-200/70 bg-linear-to-br from-emerald-50 via-emerald-100/75 to-teal-100/85 pt-22 pb-24">
      {/* 去掉格子背景，改用干净的大尺度几何斜切光影，与第二屏保持一致的通透质感 */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-120 w-130 -skew-x-12 bg-linear-to-br from-white/55 via-emerald-50/30 to-transparent" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-120 w-140 -skew-x-12 bg-linear-to-tl from-teal-200/45 via-cyan-100/25 to-transparent" />

      <div className="relative mx-auto max-w-360 px-6 sm:px-10">
        <div className="mx-auto max-w-4xl text-center">
          {/* 零圆角翡翠绿徽章 */}
          <Badge className="mb-7 rounded-none border border-emerald-300/80 bg-white/85 px-4 py-3 text-[13px] font-medium text-emerald-900 shadow-none backdrop-blur-xs hover:bg-white">
            📚 协同共创 · 智能开放教育生态
          </Badge>

          {/* 主标题：深墨绿主字 + 科技蓝青渐变高亮词 */}
          <h1 className="mb-5 text-3xl leading-[1.4] font-bold tracking-tight text-emerald-950 sm:text-4xl lg:text-[42px]">
            优质题库协同共创，
            <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">AI 助力精准教学</span>
            ，让每个学生获得适配自身的个性化学习路径
          </h1>

          {/* 副标题 */}
          <p className="mx-auto mb-11 max-w-3xl text-base leading-[1.8] text-slate-700 sm:text-lg">
            依托母子题分层资源，打造「教-学-练-评-补」全闭环智能开放教育生态
          </p>

          {/* 统计栏 */}
          <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
            {stats.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center justify-center border border-emerald-200/70 bg-white/85 px-3 py-4 backdrop-blur-xs transition-colors hover:border-emerald-400 hover:bg-white"
              >
                <div className={cn('text-2xl font-bold tracking-tight', item.className)}>{item.count}</div>
                <div className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
