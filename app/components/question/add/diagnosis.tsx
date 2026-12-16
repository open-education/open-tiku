import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import type { Diagnosis } from '@/type/question';
import { Plus, Trash2, TrendingUp } from 'lucide-react';

// 卡点诊断

interface DiagnosisTableProps {
  value?: Diagnosis[];
  onChange?: (data: Diagnosis[]) => void;
}

const createEmptyRow = (): Diagnosis => ({
  check: '',
  step: '',
  code: '',
  name: '',
  hint: '',
});

function DiagnosisTable({ value = [], onChange }: DiagnosisTableProps) {
  const handleAddRow = () => {
    onChange?.([...value, createEmptyRow()]);
  };

  const handleRemoveRow = (index: number) => {
    onChange?.(value.filter((_, i) => i !== index));
  };

  const handleFieldChange = (index: number, field: keyof Diagnosis, fieldValue: string) => {
    const newRows = value.map((row, i) => (i === index ? { ...row, [field]: fieldValue } : row));
    onChange?.(newRows);
  };

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 border-border/40 overflow-hidden">
      <CardHeader>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          <CardTitle className="text-sm font-semibold">认知卡点诊断</CardTitle>
        </div>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-3">
        {value.length === 0 ? (
          <div className="py-2 text-center text-xs">暂无数据</div>
        ) : (
          value.map((row, index) => (
            <div key={index} className="space-y-2 border p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">步骤 {index + 1}</span>
                <Button variant="ghost" size="sm" onClick={() => handleRemoveRow(index)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex items-center gap-1">
                <div className="w-[6em] shrink-0 whitespace-nowrap text-sm">错步自查:</div>
                <div className="min-w-0 flex-1">
                  <Input placeholder="步骤名，例如：定乘方" value={row.check} onChange={(e) => handleFieldChange(index, 'check', e.target.value)} />
                </div>
              </div>

              <div className="flex items-center gap-1">
                <div className="w-[6em] shrink-0 whitespace-nowrap text-sm">解析步骤:</div>
                <div className="min-w-0 flex-1">
                  <Input placeholder="输入详细解析步骤" value={row.step} onChange={(e) => handleFieldChange(index, 'step', e.target.value)} />
                </div>
              </div>

              <div className="flex items-center gap-1">
                <div className="w-[6em] shrink-0 whitespace-nowrap text-sm">认知卡点:</div>
                <div className="min-w-0 flex-1">
                  <Input placeholder="卡点编号，例如：KP-052" value={row.code} onChange={(e) => handleFieldChange(index, 'code', e.target.value)} />
                </div>
              </div>

              <div className="flex items-center gap-1">
                <div className="w-[6em] shrink-0 whitespace-nowrap text-sm">卡点名称:</div>
                <div className="min-w-0 flex-1">
                  <Input placeholder="例如：底数识别错" value={row.name} onChange={(e) => handleFieldChange(index, 'name', e.target.value)} />
                </div>
              </div>

              <div className="flex items-center gap-1">
                <div className="w-[6em] shrink-0 whitespace-nowrap text-sm">卡点提示:</div>
                <div className="min-w-0 flex-1">
                  <Input placeholder="输入卡点提示内容" value={row.hint} onChange={(e) => handleFieldChange(index, 'hint', e.target.value)} />
                </div>
              </div>
            </div>
          ))
        )}

        <Button variant="outline" className="w-full border-dashed h-11 gap-2" onClick={handleAddRow}>
          <Plus className="w-4 h-4" /> 新增一行
        </Button>
      </CardContent>
    </Card>
  );
}

export { DiagnosisTable };
