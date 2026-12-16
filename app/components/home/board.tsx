import { TitleShow } from '@/components/common/title';
import type { BoardResp } from '@/type/bord';
import type { TextbookResp } from '@/type/textbook';
import { formatNumber } from '@/util/fmt';
import { cn } from 'cn';
import { BookOpen, Clock, TrendingUp, Upload, Users } from 'lucide-react';

interface BoardProps {
  pathMap: Map<string, TextbookResp[]>;
  boardResp: BoardResp;
}

export default function Board({ pathMap, boardResp }: BoardProps) {
  const TOP_QUESTIONS = [
    { title: '一元二次方程求根公式应用综合题', grade: '初三', edition: '人教版', count: 8420 },
    { title: '直角三角形三角函数基础计算', grade: '初三', edition: '人教版', count: 7350 },
    { title: '整式加减运算（合并同类项）', grade: '七年级', edition: '人教版', count: 6890 },
    { title: '二次函数图象与性质综合', grade: '初三', edition: '人教版', count: 6210 },
    { title: '用字母表示数（列代数式）', grade: '七年级', edition: '湘教版', count: 5980 },
  ];

  const TOP_STUDENTS = [
    { name: '王**同学', school: '湖南省实验中学', count: 1240 },
    { name: '李**同学', school: '长沙市雅礼中学', count: 1182 },
    { name: '张**同学', school: '北京市第四中学', count: 1056 },
    { name: '陈**同学', school: '广州市第二中学', count: 987 },
    { name: '刘**同学', school: '南京市金陵中学', count: 943 },
    { name: '赵**同学', school: '武汉外国语学校', count: 912 },
    { name: '孙**同学', school: '成都市第七中学', count: 876 },
    { name: '周**同学', school: '杭州市第二中学', count: 845 },
  ];

  function RankBadge({ n }: { n: number }) {
    const rankStyle =
      n === 1
        ? 'bg-amber-500 text-white font-bold shadow-[0_2px_8px_rgba(245,158,11,0.3)]'
        : n === 2
          ? 'bg-slate-400 text-white font-bold'
          : n === 3
            ? 'bg-orange-400/90 text-white font-bold'
            : 'bg-slate-100 text-slate-500 font-semibold';

    return (
      <span
        className={cn(
          'flex size-6 shrink-0 items-center justify-center rounded-none font-mono text-xs transition-transform duration-200 group-hover:scale-105',
          rankStyle,
        )}
      >
        {n}
      </span>
    );
  }

  const getTextbookNameById = (textbookId: number) => {
    if (textbookId <= 0) {
      return '';
    }

    const nodes = pathMap.get(textbookId.toString()) ?? [];
    return nodes.map((n) => n.label).join('/');
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-linear-to-b from-slate-50 via-blue-50/40 to-slate-100/80 py-20 lg:py-24">
      {/* 大尺度斜切几何光面 */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-130 w-130 -skew-x-12 bg-linear-to-br from-blue-100/65 via-cyan-50/35 to-transparent" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-130 w-140 -skew-x-12 bg-linear-to-tl from-emerald-100/55 via-teal-50/30 to-transparent" />

      {/* 全幅宽屏容器 */}
      <div className="relative mx-auto w-full max-w-480 px-6 sm:px-10 lg:px-14">
        {/* 区块标题：回归与前几屏统一的居中对称排版，去掉底部分割线，干净协调 */}
        <div className="mb-14 text-center">
          <div className="mb-3 inline-flex items-center gap-2 border border-blue-200/80 bg-white/90 px-3.5 py-1 text-xs font-semibold tracking-wider text-blue-800 shadow-2xs">
            <span className="inline-block h-2 w-2 bg-blue-600" />
            <span>生态实时动态</span>
          </div>
          <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">热门资源推荐</h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-500 sm:text-base">一线教师高频使用的优质教学资源与共建生态榜单</p>
        </div>

        {/* 第一排：核心题目双榜（2 列超宽展示，长题干完整呈现） */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* 最新上传 */}
          <div className="flex flex-col overflow-hidden border border-slate-200/65 bg-white/95 shadow-[0_8px_24px_rgba(15,23,42,0.035)] backdrop-blur-xs">
            <div className="h-0.5 w-full bg-linear-to-r from-blue-500 to-cyan-400" />
            <div className="flex h-13 items-center justify-between border-b border-slate-100 bg-linear-to-r from-blue-50/70 to-white px-6">
              <div className="flex items-center gap-2.5 text-sm font-extrabold text-slate-900">
                <span className="flex size-7 items-center justify-center bg-blue-600 text-white">
                  <Clock className="size-4" />
                </span>
                <span>最新上传</span>
              </div>
              <span className="text-xs font-medium text-blue-600">实时同步</span>
            </div>

            <div className="flex-1 divide-y divide-slate-100/90">
              {boardResp.latestQuestions?.length ? (
                boardResp.latestQuestions.map((q, i) => (
                  <div key={q.id} className="group flex items-center justify-between gap-4 px-6 py-3.5 transition-colors hover:bg-blue-50/40">
                    <RankBadge n={i + 1} />
                    <div className="min-w-0 flex-1">
                      <a
                        href={`/question/info?id=${q.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="block transition-colors group-hover:text-blue-600"
                      >
                        <TitleShow title={q.title} comment="" images={[]} />
                      </a>
                    </div>
                    <span className="shrink-0 bg-slate-100/80 px-2.5 py-0.5 text-xs font-medium text-slate-500">{q.timeDesc}</span>
                  </div>
                ))
              ) : (
                <div className="px-6 py-12 text-center text-xs text-slate-400">暂无数据</div>
              )}
            </div>
          </div>

          {/* 热门题目 */}
          <div className="flex flex-col overflow-hidden border border-slate-200/65 bg-white/95 shadow-[0_8px_24px_rgba(15,23,42,0.035)] backdrop-blur-xs">
            <div className="h-0.5 w-full bg-linear-to-r from-amber-500 to-orange-400" />
            <div className="flex h-13 items-center justify-between border-b border-slate-100 bg-linear-to-r from-amber-50/70 to-white px-6">
              <div className="flex items-center gap-2.5 text-sm font-extrabold text-slate-900">
                <span className="flex size-7 items-center justify-center bg-amber-500 text-white">
                  <TrendingUp className="size-4" />
                </span>
                <span>热门题目</span>
              </div>
              <span className="text-xs font-medium text-amber-600">高频引用</span>
            </div>

            <div className="flex-1 divide-y divide-slate-100/90">
              {TOP_QUESTIONS.map((q, i) => (
                <a key={i} href="#" className="group flex items-center gap-4 px-6 py-3.5 transition-colors hover:bg-amber-50/40">
                  <RankBadge n={i + 1} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-800 transition-colors group-hover:text-amber-700">{q.title}</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {q.grade} · {q.edition}
                    </p>
                  </div>
                  <span className="shrink-0 bg-amber-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-700">
                    {formatNumber(q.count)} 次
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 第二排：生态三榜（3 列满幅等宽布局） */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* 热门教材 */}
          <div className="flex flex-col overflow-hidden border border-slate-200/65 bg-white/95 shadow-[0_8px_24px_rgba(15,23,42,0.035)] backdrop-blur-xs">
            <div className="h-0.5 w-full bg-linear-to-r from-emerald-500 to-teal-400" />
            <div className="flex h-13 items-center justify-between border-b border-slate-100 bg-linear-to-r from-emerald-50/70 to-white px-6">
              <div className="flex items-center gap-2.5 text-sm font-extrabold text-slate-900">
                <span className="flex size-7 items-center justify-center bg-emerald-600 text-white">
                  <BookOpen className="size-4" />
                </span>
                <span>热门教材</span>
              </div>
              <span className="text-xs font-medium text-emerald-600">题量排行</span>
            </div>

            <div className="flex-1 divide-y divide-slate-100/90">
              {boardResp.topTextbooks?.length > 0 ? (
                boardResp.topTextbooks.map((t, i) => (
                  <div key={i} className="group flex items-center gap-3.5 px-6 py-3.5 transition-colors hover:bg-emerald-50/40">
                    <RankBadge n={i + 1} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-800">{getTextbookNameById(t.textbookId)}</p>
                    </div>
                    <span className="shrink-0 bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700">
                      {formatNumber(t.cnt)} 题
                    </span>
                  </div>
                ))
              ) : (
                <div className="px-6 py-12 text-center text-xs text-slate-400">暂无数据</div>
              )}
            </div>
          </div>

          {/* 活跃教师 */}
          <div className="flex flex-col overflow-hidden border border-slate-200/65 bg-white/95 shadow-[0_8px_24px_rgba(15,23,42,0.035)] backdrop-blur-xs">
            <div className="h-0.5 w-full bg-linear-to-r from-violet-500 to-purple-400" />
            <div className="flex h-13 items-center justify-between border-b border-slate-100 bg-linear-to-r from-violet-50/70 to-white px-6">
              <div className="flex items-center gap-2.5 text-sm font-extrabold text-slate-900">
                <span className="flex size-7 items-center justify-center bg-violet-600 text-white">
                  <Upload className="size-4" />
                </span>
                <span>活跃教师</span>
              </div>
              <span className="text-xs font-medium text-violet-600">共创先锋</span>
            </div>

            <div className="flex-1 divide-y divide-slate-100/90">
              {boardResp.topTeacherQuestions?.length > 0 ? (
                boardResp.topTeacherQuestions.map((t, i) => (
                  <div key={i} className="group flex items-center gap-3.5 px-6 py-3.5 transition-colors hover:bg-violet-50/40">
                    <RankBadge n={i + 1} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-800">{t.authorName}</p>
                    </div>
                    <span className="shrink-0 bg-violet-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-violet-700">
                      上传 {formatNumber(t.cnt)} 题
                    </span>
                  </div>
                ))
              ) : (
                <div className="px-6 py-12 text-center text-xs text-slate-400">暂无数据</div>
              )}
            </div>
          </div>

          {/* 活跃学生 */}
          <div className="flex flex-col overflow-hidden border border-slate-200/65 bg-white/95 shadow-[0_8px_24px_rgba(15,23,42,0.035)] backdrop-blur-xs">
            <div className="h-0.5 w-full bg-linear-to-r from-sky-500 to-cyan-400" />
            <div className="flex h-13 items-center justify-between border-b border-slate-100 bg-linear-to-r from-sky-50/70 to-white px-6">
              <div className="flex items-center gap-2.5 text-sm font-extrabold text-slate-900">
                <span className="flex size-7 items-center justify-center bg-sky-600 text-white">
                  <Users className="size-4" />
                </span>
                <span>活跃学生</span>
              </div>
              <span className="text-xs font-medium text-sky-600">勤学榜样</span>
            </div>

            <div className="flex-1 divide-y divide-slate-100/90">
              {TOP_STUDENTS.map((s, i) => (
                <div key={i} className="group flex items-center gap-3.5 px-6 py-3.5 transition-colors hover:bg-sky-50/40">
                  <RankBadge n={i + 1} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-800">{s.name}</p>
                    <p className="mt-0.5 truncate text-xs text-slate-400">{s.school}</p>
                  </div>
                  <span className="shrink-0 bg-sky-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-sky-700">{s.count.toLocaleString()} 题</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
