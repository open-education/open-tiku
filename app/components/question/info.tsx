import { SimpleAlert } from '@/components/common/alert';
import { SimpleFullContent } from '@/components/common/content';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { QuestionInfoResp } from '@/type/question';

// 答案解析
interface AnswerInfoProps {
  infoResp: QuestionInfoResp | null;
}

function AnswerInfo({ infoResp }: AnswerInfoProps) {
  if (infoResp === null) {
    return <SimpleAlert title="查询答案解析为空" message="题目未维护答案信息" variant="default" />;
  }

  // 有详情返回时优先详情返回, 否则理解为预览数据
  const { baseInfo, extraInfo } = infoResp;

  return (
    <div className="space-y-5 text-sm">
      {/* 1. 参考答案：轻底色高亮核心结论 */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-bold text-emerald-700">
          <span className="h-3.5 w-1 bg-emerald-500" />
          参考答案
        </div>
        <div className="border-l-2 border-emerald-200 bg-emerald-50/40 py-2 pl-3.5 pr-3 text-slate-800">
          <SimpleFullContent content={extraInfo.answer || ''} />
        </div>
      </div>

      {/* 2. 认知卡点诊断：结构化数据表格 */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-violet-700">
            <span className="h-3.5 w-1 bg-violet-500" />
            认知卡点诊断
          </div>
          {extraInfo.diagnosisTab && extraInfo.diagnosisTab.length > 0 && (
            <span className="text-xs text-slate-400">共 {extraInfo.diagnosisTab.length} 项诊断点</span>
          )}
        </div>
        <div className="border-l-2 border-violet-100 pl-3.5 text-slate-700">
          <div className="border border-slate-200/80">
            <Table>
              <TableHeader className="bg-slate-50/80">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-24 text-xs font-semibold text-slate-600">错步自查</TableHead>
                  <TableHead className="text-xs font-semibold text-slate-600">解析步骤</TableHead>
                  <TableHead className="w-28 text-xs font-semibold text-slate-600">认知卡点</TableHead>
                  <TableHead className="w-36 text-xs font-semibold text-slate-600">认知卡点名称</TableHead>
                  <TableHead className="text-xs font-semibold text-slate-600">卡点提示</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(!extraInfo.diagnosisTab || extraInfo.diagnosisTab.length === 0) && (
                  <TableRow>
                    <TableCell colSpan={5} className="h-14 text-center text-xs text-muted-foreground">
                      暂无诊断数据
                    </TableCell>
                  </TableRow>
                )}
                {extraInfo.diagnosisTab?.map((item, index) => (
                  <TableRow key={index} className="hover:bg-slate-50/60">
                    <TableCell className="align-top font-medium text-slate-800">{item.check}</TableCell>
                    <TableCell className="align-top">
                      <SimpleFullContent content={item.step} />
                    </TableCell>
                    <TableCell className="align-top">
                      <span className="inline-block bg-violet-50 px-1.5 py-0.5 font-mono text-xs font-medium text-violet-700">{item.code}</span>
                    </TableCell>
                    <TableCell className="align-top font-medium text-slate-800">{item.name}</TableCell>
                    <TableCell className="align-top text-slate-600">
                      <SimpleFullContent content={item.hint} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      {/* 3. 解题分析 */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-bold text-sky-700">
          <span className="h-3.5 w-1 bg-sky-500" />
          解题分析
        </div>
        <div className="border-l-2 border-sky-100 py-0.5 pl-3.5 text-slate-700 leading-relaxed">
          <SimpleFullContent content={extraInfo.analysis?.content || ''} />
        </div>
      </div>

      {/* 4. 作答参考 */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-bold text-indigo-700">
          <span className="h-3.5 w-1 bg-indigo-500" />
          作答参考
        </div>
        <div className="border-l-2 border-indigo-100 py-0.5 pl-3.5 text-slate-700 leading-relaxed">
          <SimpleFullContent content={extraInfo.process?.content || ''} />
        </div>
      </div>

      {/* 5. 其它信息：多列网格收拢审计元数据 */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center gap-2 font-bold text-amber-700">
          <span className="h-3.5 w-1 bg-amber-500" />
          其它信息
        </div>
        <div className="border-l-2 border-amber-100 pl-3.5">
          <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-slate-600 lg:grid-cols-3">
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-slate-400">创建时间</span>
              <span className="font-mono">{baseInfo.createdAt || '-'}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-slate-400">作者昵称</span>
              <span>{baseInfo.authorName || '-'}</span>
            </div>
            {baseInfo.originalName && (
              <div className="flex items-center gap-2">
                <span className="shrink-0 text-slate-400">创作者昵称</span>
                <span>{baseInfo.originalName}</span>
              </div>
            )}
            {baseInfo.source && (
              <div className="flex items-center gap-2">
                <span className="shrink-0 text-slate-400">来源</span>
                <span>{baseInfo.source}</span>
              </div>
            )}
            {baseInfo.approveName && (
              <div className="flex items-center gap-2">
                <span className="shrink-0 text-slate-400">审核人</span>
                <span>{baseInfo.approveName}</span>
              </div>
            )}
            {baseInfo.approveAt && (
              <div className="flex items-center gap-2">
                <span className="shrink-0 text-slate-400">审核时间</span>
                <span className="font-mono">{baseInfo.approveAt}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-slate-400">更新时间</span>
              <span className="font-mono">{baseInfo.updatedAt || '-'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 题目元数据
interface MetaInfoProps {
  infoResp: QuestionInfoResp;
}

function MetaInfo({ infoResp }: MetaInfoProps) {
  const { baseInfo, extraInfo } = infoResp;

  return (
    <div className="text-xs">
      {/* 上半部分：4列基础属性 */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 pb-3 border-b border-slate-100 lg:grid-cols-4">
        <div className="flex items-center gap-2.5">
          <span className="shrink-0 text-sm">题目ID</span>
          <span className="font-mono font-medium text-slate-800">{baseInfo.qid || '-'}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="shrink-0 text-sm">题型码</span>
          <span className="font-mono font-medium text-slate-800">{baseInfo.code || '-'}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="shrink-0 text-sm">预估用时</span>
          <span className="font-medium text-slate-800">{baseInfo.duration ? `${baseInfo.duration} 分钟` : '-'}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="shrink-0 text-sm">教材版本</span>
          <span className="truncate font-medium text-slate-800">{baseInfo.edition || '-'}</span>
        </div>
      </div>

      {/* 下半部分：2列教研与诊断属性 */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 pt-3 lg:grid-cols-2">
        <div className="flex items-baseline gap-2.5">
          <span className="shrink-0 text-sm">主卡点（全题唯一）</span>
          <span className="font-medium text-slate-800">{extraInfo.mainCheckpoint || '-'}</span>
        </div>

        <div className="flex items-baseline gap-2.5">
          <span className="shrink-0 text-sm">诊断卡点集</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {extraInfo.diagnosisSet && extraInfo.diagnosisSet.length > 0 ? (
              extraInfo.diagnosisSet.map((item, idx) => (
                <span key={idx} className="bg-slate-100 px-1.5 py-0.5 text-slate-700">
                  {item}
                </span>
              ))
            ) : (
              <span>-</span>
            )}
          </div>
        </div>

        <div className="flex items-baseline gap-2.5">
          <span className="shrink-0 text-sm">判题口径</span>
          <span className="text-slate-700">{extraInfo.checkMethod || '-'}</span>
        </div>

        <div className="flex items-baseline gap-2.5">
          <span className="shrink-0 text-sm">题角色</span>
          <span className="text-slate-700">{extraInfo.roleDesc || '-'}</span>
        </div>
      </div>
    </div>
  );
}

export { AnswerInfo, MetaInfo };
