import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import type { CreateQuestionReq } from '@/type/question';
import { BookOpen } from 'lucide-react';

// 参考答案

interface AnswerProps {
  addReq: CreateQuestionReq;
  updateAddReq: (key: keyof CreateQuestionReq, value: any) => void;
}

function Answer({ addReq, updateAddReq }: AnswerProps) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 border-border/40">
      <CardHeader>
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          <CardTitle className="text-sm font-semibold">答案与知识点</CardTitle>
        </div>
      </CardHeader>
      <Separator />
      <CardContent>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="answer" className="text-sm">
            参考答案
          </Label>
          <Textarea
            id="answer"
            className="min-h-17.5"
            value={addReq.answer || ''}
            onChange={(e) => updateAddReq('answer', e.target.value)}
            placeholder="输入参考答案"
          />
        </div>

        <div className="mt-3 space-y-2 md:col-span-2">
          <Label htmlFor="knowledge" className="text-sm">
            涉及知识点
          </Label>
          <Textarea
            id="knowledge"
            className="min-h-17.5"
            value={addReq.knowledge || ''}
            onChange={(e) => updateAddReq('knowledge', e.target.value)}
            placeholder="输入知识点，多个可用逗号分隔"
          />
        </div>
      </CardContent>
    </Card>
  );
}

export { Answer };
