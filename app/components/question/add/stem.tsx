import { ImageAdd } from '@/components/common/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import type { CreateQuestionReq } from '@/type/question';
import { FileText } from 'lucide-react';

// 题干

interface StemProps {
  addReq: CreateQuestionReq;
  updateAddReq: (key: keyof CreateQuestionReq, value: any) => void;
}

function Stem({ addReq, updateAddReq }: StemProps) {
  const images = addReq.images || [];

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 border-border/40">
      <CardHeader>
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          <CardTitle className="text-sm font-semibold">题干</CardTitle>
        </div>
        <CardDescription>题目正文, 补充说明与相关图片</CardDescription>
      </CardHeader>
      <Separator />
      <CardContent>
        <div className="space-y-2">
          <Label htmlFor="title" className="text-sm">
            题干内容 <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="title"
            className="min-h-25 resize-y"
            value={addReq.title || ''}
            onChange={(e) => updateAddReq('title', e.target.value)}
            placeholder="输入题目正文..."
          />
        </div>
        <div className="space-y-2 mt-3">
          <Label htmlFor="comment" className="text-sm">
            补充说明
          </Label>
          <Textarea
            id="comment"
            className="min-h-15 resize-y"
            value={addReq.comment || ''}
            onChange={(e) => updateAddReq('comment', e.target.value)}
            placeholder="例如：题目背景、特殊约束等"
          />
        </div>

        <ImageAdd
          name="题干图片"
          images={images}
          add={() => updateAddReq('images', [...images, ''])}
          update={(idx, val) => {
            const newImages = [...images];
            newImages[idx] = val;
            updateAddReq('images', newImages);
          }}
          remove={(idx) =>
            updateAddReq(
              'images',
              images.filter((_, i) => i !== idx),
            )
          }
        />
      </CardContent>
    </Card>
  );
}

export { Stem };
