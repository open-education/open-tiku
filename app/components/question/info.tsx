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
        <div className="flex items-center gap-1.5 font-bold text-violet-600">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
          诊断表
        </div>
        <div className="pl-3 text-slate-700">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-sm">错步自查（步骤名）</TableHead>
                <TableHead className="text-sm">解析步骤</TableHead>
                <TableHead className="text-sm">认知卡点</TableHead>
                <TableHead className="text-sm">认知卡点名称</TableHead>
                <TableHead className="text-sm">卡点提示</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {infoResp.extraInfo.diagnosisTab?.length == 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-15 text-center text-muted-foreground">
                    暂无数据
                  </TableCell>
                </TableRow>
              )}
              {infoResp.extraInfo.diagnosisTab?.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.check}</TableCell>
                  <TableCell>
                    <SimpleFullContent content={item.step} />
                  </TableCell>
                  <TableCell>{item.code}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>
                    <SimpleFullContent content={item.hint} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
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
          作答参考
        </div>
        <div className="pl-3 text-slate-700">
          <SimpleFullContent content={extraInfo.process?.content || ''} />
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
interface MetaInfoProps {
  infoResp: QuestionInfoResp;
}
function MetaInfo({ infoResp }: MetaInfoProps) {
  return (
    <div className="text-xs grid grid-cols-2 gap-3 lg:grid-cols-4">
      <div className="flex items-center gap-3">
        <span className="text-sm">题目ID</span>
        <span>{infoResp.baseInfo.qid}</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm">题型码</span>
        <span>{infoResp.baseInfo.code}</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm">预估用时</span>
        <span>{infoResp.baseInfo.duration} 分钟</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm">教材版本</span>
        <span>{infoResp.baseInfo.edition}</span>
      </div>

      <div className="flex items-center gap-3 col-span-2">
        <span className="text-sm">主卡点（全题唯一）</span>
        <span>{infoResp.extraInfo.mainCheckpoint}</span>
      </div>

      <div className="flex items-center gap-3 col-span-2">
        <span className="text-sm">诊断卡点集</span>
        <span>{infoResp.extraInfo.diagnosisSet?.join(', ')}</span>
      </div>

      <div className="flex items-center gap-3 col-span-2">
        <span className="text-sm">判题口径</span>
        <span>{infoResp.extraInfo.checkMethod}</span>
      </div>

      <div className="flex items-center gap-3 col-span-2">
        <span className="text-sm">角色用途</span>
        <span>{infoResp.extraInfo.roleDesc}</span>
      </div>
    </div>
  );
}

export { AnswerInfo, MetaInfo };
