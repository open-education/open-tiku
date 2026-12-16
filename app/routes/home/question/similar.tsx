import { SimpleAlert } from '@/components/common/alert';
import { Loading } from '@/components/common/load';
import { TitleShow } from '@/components/common/title';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useDelayedLoading } from '@/hooks/use-delayed-loading';
import { QuestionPageSource, QuestionRelationType } from '@/type/enum';
import type { QuestionBaseInfoResp, QuestionInfoResp, QuestionListResp, QuestionSimilarListReq } from '@/type/question';
import { useQuestionOtherDictList } from '@/util/fetcher';
import { httpClient } from '@/util/http';
import { ArrayUtil, ObjectUtil, TextbookUtil } from '@/util/object';
import { ArrowRight, BookMarked, ChevronDown, CornerDownRight, Crown, FileCheck2, GitFork, Layers, Sparkles, TrendingUp } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import type { Route } from './+types/similar';

// 变式题列表

export function meta({}: Route.MetaArgs) {
  return [
    { title: '开放题库 · 变式题列表' },
    {
      name: 'description',
      content: '查看题目变式题列表信息',
    },
  ];
}

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  const url = new URL(request.url);
  const id = ObjectUtil.strToNumber(url.searchParams.get('id'));
  const source = ObjectUtil.strToEnum(url.searchParams.get('source'), QuestionPageSource, QuestionPageSource.List);

  return { id, source };
}

// 变式题列表样式（各分组专属悬停高亮与当前题强调色）
const similarGroups = [
  {
    key: 'basic',
    label: '基础变式',
    subLabel: '概念巩固与基础运算',
    icon: Layers,
    accentText: 'text-emerald-600 dark:text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/25',
    badgeBg: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    dotColor: 'bg-emerald-500',
    hoverRow: 'hover:bg-emerald-500/[0.06] hover:text-emerald-950 dark:hover:text-emerald-100',
    activeRow: 'bg-emerald-500/[0.08] border-l-4 border-l-emerald-500',
    activeTag: 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-zinc-950',
  },
  {
    key: 'applied',
    label: '应用变式',
    subLabel: '几何意义与实际建模',
    icon: BookMarked,
    accentText: 'text-blue-600 dark:text-blue-400',
    accentBg: 'bg-blue-500/10',
    accentBorder: 'border-blue-500/25',
    badgeBg: 'bg-blue-500/15 text-blue-700 dark:text-blue-300',
    dotColor: 'bg-blue-500',
    hoverRow: 'hover:bg-blue-500/[0.06] hover:text-blue-950 dark:hover:text-blue-100',
    activeRow: 'bg-blue-500/[0.08] border-l-4 border-l-blue-500',
    activeTag: 'bg-blue-600 text-white dark:bg-blue-500 dark:text-zinc-950',
  },
  {
    key: 'advanced',
    label: '提升变式',
    subLabel: '含参讨论与存在性探究',
    icon: TrendingUp,
    accentText: 'text-amber-600 dark:text-amber-400',
    accentBg: 'bg-amber-500/10',
    accentBorder: 'border-amber-500/25',
    badgeBg: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
    dotColor: 'bg-amber-500',
    hoverRow: 'hover:bg-amber-500/[0.06] hover:text-amber-950 dark:hover:text-amber-100',
    activeRow: 'bg-amber-500/[0.08] border-l-4 border-l-amber-500',
    activeTag: 'bg-amber-600 text-white dark:bg-amber-500 dark:text-zinc-950',
  },
  {
    key: 'extended',
    label: '拓展变式',
    subLabel: '跨模块综合压轴挑战',
    icon: Sparkles,
    accentText: 'text-purple-600 dark:text-purple-400',
    accentBg: 'bg-purple-500/10',
    accentBorder: 'border-purple-500/25',
    badgeBg: 'bg-purple-500/15 text-purple-700 dark:text-purple-300',
    dotColor: 'bg-purple-500',
    hoverRow: 'hover:bg-purple-500/[0.06] hover:text-purple-950 dark:hover:text-purple-100',
    activeRow: 'bg-purple-500/[0.08] border-l-4 border-l-purple-500',
    activeTag: 'bg-purple-600 text-white dark:bg-purple-500 dark:text-zinc-950',
  },
];

export default function Index({ loaderData }: Route.ComponentProps) {
  // 当前题目信息
  const [infoRespLoading, setInfoRespLoading] = useState<boolean>(false);
  const [infoResp, setInfoResp] = useState<QuestionInfoResp | null>(null);
  const [showParent, setShowParent] = useState<boolean>(false);
  const [infoRespErr, setInfoRespErr] = useState<React.ReactNode>(null);
  useEffect(() => {
    if (loaderData.id <= 0) {
      return;
    }

    setInfoRespLoading(true);

    httpClient
      .get<QuestionInfoResp>(`/question/info/${loaderData.id}`)
      .then((res) => {
        setInfoResp(res);
        setShowParent(res.baseInfo.relationType !== QuestionRelationType.Base);
      })
      .catch((err) => setInfoRespErr(<SimpleAlert title="当前题目详情获取失败" message={err.message} />))
      .finally(() => setInfoRespLoading(false));
  }, [loaderData.id]);

  // 当前题目对应的母题信息, 如果已经是母题则直接覆盖即可
  const [baseRespLoading, setBaseRespLoading] = useState<boolean>(false);
  const [baseResp, setBaseResp] = useState<QuestionInfoResp | null>(null);
  const [baseRespErr, setBaseRespErr] = useState<React.ReactNode>(null);
  useEffect(() => {
    if (!infoResp) {
      return;
    }

    if (infoResp.baseInfo.relationType === QuestionRelationType.Base) {
      setBaseResp(infoResp);
      return;
    }

    setBaseRespLoading(true);

    httpClient
      .get<QuestionInfoResp>(`/question/base/${loaderData.id}`)
      .then((res) => setBaseResp(res))
      .catch((err) => setBaseRespErr(<SimpleAlert title="当前题目的母题详情获取失败" message={err.message} />))
      .finally(() => setBaseRespLoading(false));
  }, [infoResp]);

  // 获取变式题列表
  const [listRespLoading, setListRespLoading] = useState<boolean>(false);
  const [listResp, setListResp] = useState<QuestionListResp | null>(null);
  const [listRespErr, setListRespErr] = useState<React.ReactNode>(null);
  useEffect(() => {
    if (!infoResp || !baseResp) {
      return;
    }
    let questionId = infoResp.baseInfo.id;
    if (infoResp.baseInfo.relationType !== QuestionRelationType.Base) {
      questionId = baseResp.baseInfo.id;
    }

    setListRespLoading(true);

    const req: QuestionSimilarListReq = {
      source: loaderData.source,
      questionId: questionId,
      questionCateId: infoResp.baseInfo.questionCateId,
      pageNo: 1,
      pageSize: 50,
    };

    httpClient
      .post<QuestionListResp>('/question/similar', req)
      .then((res) => setListResp(res))
      .catch((err) => setListRespErr(<SimpleAlert title="当前题目的变式题获取失败" message={err.message} />))
      .finally(() => setListRespLoading(false));
  }, [infoResp, baseResp]);

  // 管理变式题展开和收起
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const toggleGroup = (key: string) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // 分层体系信息
  const {
    data: dictListResp = { map: {} },
    isLoading: dictListRespLoading,
    error: dictListRespErr,
  } = useQuestionOtherDictList(TextbookUtil.getPathId(infoResp?.baseInfo.chapterPath || '', 2), ['question_level']);
  const questionLevelDict = useMemo(() => {
    let questionLevels = dictListResp.map['question_level'] || [];
    return ArrayUtil.arrayToDict(questionLevels, 'itemValue');
  }, [dictListResp]);

  // 按分层体系分组变式题列表
  const groupedMap = useMemo(() => {
    const map = new Map<number, QuestionBaseInfoResp[]>();
    const items = listResp?.list || [];
    for (const item of items) {
      const group = map.get(item.levelId);
      if (group) {
        group.push(item);
      } else {
        map.set(item.levelId, [item]);
      }
    }
    return map;
  }, [listResp]);

  const showLoading = useDelayedLoading(infoRespLoading || baseRespLoading || listRespLoading || dictListRespLoading);

  return (
    <div className="space-y-3">
      {/* 轻量入场动画关键帧 */}
      <style>{`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-stagger-item {
          animation: fadeSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
      `}</style>

      {showLoading && <Loading />}
      {infoRespErr}
      {baseRespErr}
      {listRespErr}
      {dictListRespErr && <SimpleAlert title="分层体系获取出错" message={dictListRespErr.message} />}

      <div className="relative bg-card p-3">
        {showParent && (
          <div className="rounded-2xl border border-amber-500/30 border-l-4 border-l-amber-500 bg-amber-500/4 p-5 shadow-2xs transition-colors hover:bg-amber-500/6 sm:p-6">
            <div className="flex items-start justify-between gap-4 sm:gap-6">
              <div className="min-w-0 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-600 px-2.5 py-0.5 text-xs font-semibold text-white dark:bg-amber-500 dark:text-zinc-950">
                    <Crown className="h-3.5 w-3.5" />
                    关联母题
                  </span>
                  <span className="text-xs font-medium text-amber-800/75 dark:text-amber-300/80">知识树顶层原型题</span>
                </div>

                <div>
                  <TitleShow title={baseResp?.baseInfo.title || ''} comment={''} />
                </div>
              </div>

              <a href={`/question/info?id=${baseResp?.baseInfo.id}`} target="_blank" rel="noreferrer">
                <Button variant="outline" size="sm" className="transition-transform active:scale-95">
                  详情
                </Button>
              </a>
            </div>
          </div>
        )}

        <div className={showParent ? 'relative pl-6 pt-4 sm:pl-10' : 'relative'}>
          {showParent && (
            <div
              aria-hidden="true"
              className="absolute left-3 top-0 h-11 w-4 rounded-bl-xl border-b-2 border-l-2 border-primary/40 sm:left-5 sm:w-5"
            />
          )}

          <div className="relative overflow-hidden rounded-2xl border border-primary/35 border-l-4 border-l-primary bg-primary/4 p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-4 sm:gap-6">
              <div className="min-w-0 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-foreground" />
                    当前题目
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                    {showParent ? (
                      <>
                        <CornerDownRight className="h-3.5 w-3.5" />
                        派生自上方母题
                      </>
                    ) : (
                      <>
                        <FileCheck2 className="h-3.5 w-3.5" />
                        本身即母题
                      </>
                    )}
                  </span>
                </div>

                <div>
                  <TitleShow title={infoResp?.baseInfo.title || ''} comment={''} />
                </div>
              </div>

              <a href={`/question/info?id=${infoResp?.baseInfo.id}`} target="_blank" rel="noreferrer">
                <Button variant="default" size="sm" className="transition-transform active:scale-95">
                  详情
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <GitFork className="h-4 w-4 text-primary" />
            <span>关联变式训练体系</span>
          </div>
          <span className="text-xs text-muted-foreground">按认知梯度由浅入深排列</span>
        </div>

        <div className="space-y-3">
          {similarGroups.map((group) => {
            const Icon = group.icon;
            const levelInfo = questionLevelDict[group.label];
            const items: QuestionBaseInfoResp[] = groupedMap?.get(levelInfo?.id || 0) || [];
            const isEmpty = items.length === 0;
            const isCollapsed = !!collapsed[group.key];

            return (
              <section
                key={group.key}
                className="overflow-hidden border border-border/80 bg-card shadow-xs transition-shadow duration-200 hover:shadow-sm"
              >
                {/* 分类头部栏 */}
                <div
                  onClick={() => !isEmpty && toggleGroup(group.key)}
                  className={`flex items-center justify-between p-3 transition-colors duration-200 ${
                    isEmpty ? 'bg-muted/20' : 'cursor-pointer bg-muted/30 hover:bg-muted/50'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${group.accentBorder} ${group.accentBg} ${group.accentText}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2.5">
                        <h4 className="text-sm font-semibold text-foreground">{group.label}</h4>
                        <Badge variant="secondary" className={`border-0 text-xs font-semibold tabular-nums ${group.badgeBg}`}>
                          {items.length} 题
                        </Badge>
                      </div>

                      <p className="mt-0.5 text-xs text-muted-foreground">{group.subLabel}</p>
                    </div>
                  </div>

                  {isEmpty ? (
                    <span className="px-3 py-1 text-xs">暂无此类变式</span>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="hidden sm:inline">{isCollapsed ? '展开列表' : '收起'}</span>
                      <ChevronDown className={`h-4 w-4 transition-transform duration-300 ease-out ${isCollapsed ? '-rotate-90' : 'rotate-0'}`} />
                    </div>
                  )}
                </div>

                {/* 平滑折叠/展开容器（展开后恢复 overflow-visible 避免高公式上下被裁切） */}
                {!isEmpty && (
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isCollapsed ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'
                    }`}
                  >
                    <div className={isCollapsed ? 'overflow-hidden' : 'overflow-visible'}>
                      <div className="divide-y divide-border/60 border-t border-border/60">
                        {items.map((item, idx) => {
                          const isCurrent = item.id === loaderData.id;

                          return (
                            <div
                              key={item.id}
                              style={{ animationDelay: `${Math.min(idx * 40, 320)}ms` }}
                              className={`animate-stagger-item group relative flex items-start justify-between gap-4 px-3 py-2.5 transition-all duration-200 ${
                                isCurrent ? `${group.activeRow} pl-3.5` : `${group.hoverRow} hover:pl-4`
                              }`}
                            >
                              {/* 非当前题悬停时滑入的对应变式主题色竖条 */}
                              {!isCurrent && (
                                <span
                                  aria-hidden="true"
                                  className={`absolute bottom-0 left-0 top-0 w-1 origin-center scale-y-0 transition-transform duration-200 group-hover:scale-y-100 ${group.dotColor}`}
                                />
                              )}

                              <div className="flex min-w-0 items-start gap-2.5">
                                {isCurrent ? (
                                  <span
                                    className={`mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded px-1.5 py-0.5 text-[11px] font-semibold ${group.activeTag}`}
                                  >
                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
                                    当前题目
                                  </span>
                                ) : (
                                  <span
                                    aria-hidden="true"
                                    className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full opacity-60 transition-all duration-200 group-hover:scale-125 group-hover:opacity-100 ${group.dotColor}`}
                                  />
                                )}

                                {/* 移除 line-clamp-4，让高行高公式（分式/根式/矩阵等）完整自然撑开 */}
                                <div
                                  className={`min-w-0 leading-relaxed transition-colors ${
                                    isCurrent ? 'font-medium text-foreground' : `group-hover:${group.accentText}`
                                  }`}
                                >
                                  <TitleShow title={item.title} comment={''} />
                                </div>
                              </div>

                              <a href={`/question/info?id=${item.id}`} target="_blank" rel="noreferrer" className="shrink-0">
                                <Button variant={isCurrent ? 'default' : 'outline'} size="sm" className="gap-1 transition-all active:scale-95">
                                  <span>详情</span>
                                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                                </Button>
                              </a>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
