import { SimpleAlert } from '@/components/common/alert';
import { SimpleFullContent } from '@/components/common/content';
import type { QuestionInfoResp } from '@/type/question';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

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
    <div className="space-y-3 text-sm">
      <div className="space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-emerald-600">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          参考答案
        </div>
        <div className="pl-3 text-slate-700">
          <SimpleFullContent content={extraInfo.answer || ''} />
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-sky-600">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
          解题分析
        </div>
        <div className="pl-3 text-slate-700">
          <SimpleFullContent content={extraInfo.analysis?.content || ''} />
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-violet-600">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
          解题过程
        </div>
        <div className="pl-3 text-slate-700">
          <SimpleFullContent content={extraInfo.process?.content || ''} />
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-violet-600">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
          五列诊断表
        </div>
        <div className="pl-3 text-slate-700">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>错步自查（步骤名）</TableHead>
                <TableHead>解析步骤</TableHead>
                <TableHead>认知卡点</TableHead>
                <TableHead>认知卡点名称</TableHead>
                <TableHead>卡点提示</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>第1步 列散客关系式</TableCell>
                <TableCell>y=40x，x 为正整数。</TableCell>
                <TableCell>KP-120</TableCell>
                <TableCell>方案比较漏分类</TableCell>
                <TableCell>你可能直接写 y=40x 就结束。把这一问限定在「每人分别买票」核对一遍，团体票是另一条式子。</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>第1步 列散客关系式</TableCell>
                <TableCell>y=40x，x 为正整数。</TableCell>
                <TableCell>KP-120</TableCell>
                <TableCell>方案比较漏分类</TableCell>
                <TableCell>你可能直接写 y=40x 就结束。把这一问限定在「每人分别买票」核对一遍，团体票是另一条式子。</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>第1步 列散客关系式</TableCell>
                <TableCell>y=40x，x 为正整数。</TableCell>
                <TableCell>KP-120</TableCell>
                <TableCell>方案比较漏分类</TableCell>
                <TableCell>你可能直接写 y=40x 就结束。把这一问限定在「每人分别买票」核对一遍，团体票是另一条式子。</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>第1步 列散客关系式</TableCell>
                <TableCell>y=40x，x 为正整数。</TableCell>
                <TableCell>KP-120</TableCell>
                <TableCell>方案比较漏分类</TableCell>
                <TableCell>你可能直接写 y=40x 就结束。把这一问限定在「每人分别买票」核对一遍，团体票是另一条式子。</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>第1步 列散客关系式</TableCell>
                <TableCell>y=40x，x 为正整数。</TableCell>
                <TableCell>KP-120</TableCell>
                <TableCell>方案比较漏分类</TableCell>
                <TableCell>你可能直接写 y=40x 就结束。把这一问限定在「每人分别买票」核对一遍，团体票是另一条式子。</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-amber-600">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          其它信息
        </div>
        <div className="pl-3 text-slate-700">
          <div className="text-xs flex flex-col gap-1 pt-1">
            <div>创建时间: {baseInfo.createdAt}</div>
            <div>作者昵称: {baseInfo.authorName || ''}</div>
            {baseInfo.originalName && <div>创作者昵称: {baseInfo.originalName}</div>}
            {baseInfo.source && <div>来源: {baseInfo.source}</div>}
            {baseInfo.approveName && <div>审核人: {baseInfo.approveName}</div>}
            {baseInfo.approveAt && <div>审核时间: {baseInfo.approveAt}</div>}
            <div>更新时间: {baseInfo.updatedAt}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 题目元数据
function MetaInfo() {
  return (
    <div className="text-xs grid grid-cols-2 gap-3 lg:grid-cols-4">
      <div className="flex items-center gap-3">
        <span className="text-sm">题目ID</span>
        <span>S-6.3.12-M-01</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm">题型码</span>
        <span>S-6.3.12.1</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm">预估用时</span>
        <span>8 分钟</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm">教材版本</span>
        <span>XJ7A</span>
      </div>

      <div className="flex items-center gap-3 col-span-2 lg:col-span-3">
        <span className="text-sm">知识点</span>
        <span>一次函数与反比例函数的综合</span>
      </div>

      <div className="flex items-center gap-3 col-span-2">
        <span className="text-sm">主卡点（全题唯一）</span>
        <span>KP-121 综合题解析式连带出错</span>
      </div>

      <div className="flex items-center gap-3 col-span-2">
        <span className="text-sm">诊断卡点集</span>
        <span>KP-121、KP-115、KP-122、KP-009</span>
      </div>

      <div className="flex items-center gap-3 col-span-2">
        <span className="text-sm">判题口径</span>
        <span>通过 / 半会 / 不通过（过程缺失判无法判定）</span>
      </div>

      <div className="flex items-center gap-3 col-span-2">
        <span className="text-sm">角色用途</span>
        <span>多卡点串联与长效验收：母题固定此角色，用于 D15</span>
      </div>
    </div>
  );
}

export { AnswerInfo, MetaInfo };
