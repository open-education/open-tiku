import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import type { Step } from '@/type/question';
import { Footprints, Plus, Trash2 } from 'lucide-react';

// 解题步骤

interface StepTipProps {
  value?: Step[];
  onChange: (steps: Step[]) => void;
}

function StepTip({ value = [], onChange }: StepTipProps) {
  const addStep = () => {
    onChange([...value, { id: value.length + 1, content: '' }]);
  };

  const removeStep = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const updateStep = (index: number, content: string) => {
    const newSteps = [...value];
    newSteps[index] = { ...newSteps[index], content };
    onChange(newSteps);
  };

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 border-border/40">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Footprints className="w-5 h-5 text-primary" />
          <CardTitle className="text-sm font-semibold">解题步骤提示</CardTitle>
        </div>
        <CardDescription>分步骤引导学生思考</CardDescription>
      </CardHeader>
      <Separator />
      <CardContent>
        {value.map((step, idx) => (
          <div key={idx} className="flex items-start gap-3 bg-muted/10 rounded-lg p-4 border border-border/40">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 shrink-0 mt-1">{step.id}</div>
            <Textarea
              value={step.content}
              onChange={(e) => updateStep(idx, e.target.value)}
              placeholder={`输入第 ${step.id} 步提示内容`}
              className="min-h-12.5 bg-background/60 flex-1"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive shrink-0 mt-1"
              onClick={() => removeStep(idx)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
        <Button type="button" variant="outline" className="w-full border-dashed h-11 gap-2" onClick={addStep}>
          <Plus className="w-4 h-4" /> 添加步骤
        </Button>
      </CardContent>
    </Card>
  );
}

export { StepTip };
