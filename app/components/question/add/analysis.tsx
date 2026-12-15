import { ImageAdd } from '@/components/common/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import type { Content } from '@/type/question';
import { Brain } from 'lucide-react';

// 解题分析

interface AnalysisProps {
  value?: Content;
  onChange: (val: Content) => void;
}

function Analysis({ value, onChange }: AnalysisProps) {
  const images = (value?.images as string[]) || [];

  const updateField = (key: keyof Content, fieldValue: string | string[]) => {
    onChange({
      ...(value || { content: '', images: [] }),
      [key]: fieldValue,
    });
  };

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 border-border/40">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          <CardTitle className="text-sm font-semibold">解题分析</CardTitle>
        </div>
      </CardHeader>
      <Separator />
      <CardContent>
        <Textarea
          value={value?.content || ''}
          onChange={(e) => updateField('content', e.target.value)}
          placeholder="详细的解题分析..."
          className="min-h-20"
        />

        <ImageAdd
          name="分析图片"
          images={images}
          add={() => updateField('images', [...images, ''])}
          update={(idx, val) => {
            const newImages = [...images];
            newImages[idx] = val;
            updateField('images', newImages);
          }}
          remove={(idx) =>
            updateField(
              'images',
              images.filter((_, i) => i !== idx),
            )
          }
        />
      </CardContent>
    </Card>
  );
}

export { Analysis };
