import { ImageAdd } from '@/components/common/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import type { CreateQuestionReq, QuestionOption } from '@/type/question';
import { StringConst } from '@/util/string';
import { ListChecks, Plus, Trash2 } from 'lucide-react';

// 选项

interface OptionProps {
  addReq: CreateQuestionReq;
  updateAddReq: (key: keyof CreateQuestionReq, value: any) => void;
}

function Option({ addReq, updateAddReq }: OptionProps) {
  const options = addReq.options || [];

  const addOption = () => {
    const newLabel = String.fromCharCode(65 + options.length);
    updateAddReq('options', [...options, { label: newLabel, content: '', images: [], order: options.length }]);
  };

  const removeOption = (index: number) => {
    updateAddReq(
      'options',
      options.filter((_, i) => i !== index),
    );
  };

  const updateOption = (index: number, field: keyof QuestionOption, value: string | string[] | number) => {
    const newOptions = [...options];
    newOptions[index] = { ...newOptions[index], [field]: value };
    updateAddReq('options', newOptions);
  };

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 border-border/40">
      <CardHeader>
        <div className="flex items-center gap-2">
          <ListChecks className="w-5 h-5 text-primary" />
          <CardTitle className="text-sm font-semibold">选项设置</CardTitle>
          <Badge variant="secondary" className="font-normal">
            选择题
          </Badge>
        </div>
        <CardDescription>配置选项内容和布局</CardDescription>
      </CardHeader>
      <Separator />
      <CardContent>
        <div className="flex items-center gap-6 bg-muted/30 rounded-lg p-2 px-4 w-fit">
          <span className="text-sm">选项布局</span>
          <RadioGroup
            value={addReq.optionsLayout || 1}
            onValueChange={(val) => updateAddReq('optionsLayout', val)}
            defaultValue={addReq.optionsLayout || 1}
            className="flex gap-4 w-fit"
          >
            {StringConst.selectLayoutList.map(({ id, value, label }) => (
              <div key={id} className="flex items-center gap-2">
                <RadioGroupItem value={value} id={id} className="text-sm" />
                <Label htmlFor={id}>{label}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-3">
          {options.map((opt, optIdx) => (
            <div key={optIdx} className="bg-muted/10 border rounded-xl p-5 space-y-3 relative transition-all hover:border-primary/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    {opt.label}
                  </div>
                  <span className="text-sm text-muted-foreground">选项 {optIdx + 1}</span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  className="text-sm md:text-sm text-destructive hover:text-destructive h-8 px-2"
                  onClick={() => removeOption(optIdx)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <Textarea
                value={opt.content}
                onChange={(e) => updateOption(optIdx, 'content', e.target.value)}
                placeholder="输入选项内容"
                className="min-h-15 bg-background/60"
              />

              <ImageAdd
                name="选项图片"
                images={opt.images || []}
                add={() => updateOption(optIdx, 'images', [...(opt.images || []), ''])}
                update={(idx, val) => {
                  const newImages = [...(opt.images || [])];
                  newImages[idx] = val;
                  updateOption(optIdx, 'images', newImages);
                }}
                remove={(idx) => {
                  const newImages = (opt.images || []).filter((_, i) => i !== idx);
                  updateOption(optIdx, 'images', newImages);
                }}
              />
            </div>
          ))}
          <Button type="button" variant="outline" className="w-full border-dashed h-11 gap-2" onClick={addOption}>
            <Plus className="w-4 h-4" /> 添加选项
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export { Option };
