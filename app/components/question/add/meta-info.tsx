import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import type { CreateQuestionReq } from '@/type/question';
import { FileCodeCorner } from 'lucide-react';

// 题目元信息

interface MetaInfoProps {
  addReq: CreateQuestionReq;
  updateAddReq: (key: keyof CreateQuestionReq, value: any) => void;
}

function MetaInfo({ addReq, updateAddReq }: MetaInfoProps) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 border-border/40">
      <CardHeader>
        <div className="flex items-center gap-2">
          <FileCodeCorner className="w-5 h-5 text-primary" />
          <CardTitle className="text-sm font-semibold">元数据</CardTitle>
        </div>
        <CardDescription>题目元数据维护</CardDescription>
      </CardHeader>
      <Separator />
      <CardContent className="space-y-3">
        <FieldGroup className="grid grid-cols-4">
          <Field>
            <FieldLabel htmlFor="question-id" className="text-sm">
              题目ID（不唯一）
            </FieldLabel>
            <Input
              value={addReq.qid || ''}
              id="question-id"
              placeholder="自定义的题目ID比如 S-6.3.12-M-01"
              onChange={(e) => updateAddReq('qid', e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="question-code" className="text-sm">
              题型码
            </FieldLabel>
            <Input
              value={addReq.code || ''}
              id="question-code"
              placeholder="自定义的题型码比如 S-6.3.12.1"
              onChange={(e) => updateAddReq('code', e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="question-duration" className="text-sm">
              预估用时（单位：分钟）<span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              value={addReq.duration || 0}
              id="question-duration"
              placeholder="自定义的解题预估用时比如 6"
              onChange={(e) => updateAddReq('duration', Number(e.target.value))}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="question-edition" className="text-sm">
              教材版本
            </FieldLabel>
            <Input
              value={addReq.edition || ''}
              id="question-edition"
              placeholder="自定义的教材版本比如 XJ7A"
              onChange={(e) => updateAddReq('edition', e.target.value)}
            />
          </Field>
        </FieldGroup>

        <FieldGroup className="grid grid-cols-1">
          <Field>
            <FieldLabel htmlFor="question-main-checkpoint" className="text-sm">
              主卡点（全题唯一，空格分隔）
            </FieldLabel>
            <Input
              value={addReq.mainCheckpoint || ''}
              id="question-main-checkpoint"
              placeholder="KP-121 综合题解析式连带出错"
              onChange={(e) => updateAddReq('mainCheckpoint', e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="question-diagnostic-set" className="text-sm">
              诊断卡点集（一行一个）
            </FieldLabel>
            <Textarea
              rows={4}
              className="min-h-25 resize-y"
              value={addReq.diagnosisSet?.join('\n') || ''}
              placeholder={`每行一个卡点标识，例如：\nKP-121\nKP-115\nKP-122`}
              onChange={(e) => {
                const val = e.target.value;
                updateAddReq('diagnosisSet', val ? val.split(/\r?\n/) : []);
              }}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="question-checkpoint" className="text-sm">
              判题口径
            </FieldLabel>
            <Input
              value={addReq.checkMethod || ''}
              id="question-checkpoint"
              placeholder="自定义的判题口径比如 通过 / 半会 / 不通过（过程缺失判无法判定）"
              onChange={(e) => updateAddReq('checkMethod', e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="question-role" className="text-sm">
              题角色
            </FieldLabel>
            <Input
              value={addReq.roleDesc || ''}
              id="question-role"
              placeholder="描述题目的角色用途比如 多卡点串联与长效验收：母题固定此角色，用于 D15"
              onChange={(e) => updateAddReq('roleDesc', e.target.value)}
            />
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}

export { MetaInfo };
