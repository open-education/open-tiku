import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import type { Diagnosis } from '@/type/question';
import { Plus, Trash2, TrendingUp } from 'lucide-react';
import { useState } from 'react';

interface DiagnosisTableProps {
  initialData?: Diagnosis[];
  onChange?: (data: Diagnosis[]) => void;
}

const createEmptyRow = (): Diagnosis => ({
  check: '',
  step: '',
  code: '',
  name: '',
  hint: '',
});

const GRID_LAYOUT = 'grid grid-cols-1 md:grid-cols-[1.2fr_1.5fr_1.2fr_1.2fr_1.5fr_40px] gap-2 items-center';

// 五列诊断表
function DiagnosisTable({ initialData = [createEmptyRow()], onChange }: DiagnosisTableProps) {
  const [rows, setRows] = useState<Diagnosis[]>(initialData);

  const updateRows = (newRows: Diagnosis[]) => {
    setRows(newRows);
    onChange?.(newRows);
  };

  const handleAddRow = () => {
    updateRows([...rows, createEmptyRow()]);
  };

  const handleRemoveRow = (index: number) => {
    updateRows(rows.filter((_, i) => i !== index));
  };

  const handleFieldChange = (index: number, field: keyof Diagnosis, value: string) => {
    const newRows = rows.map((row, i) => (i === index ? { ...row, [field]: value } : row));
    updateRows(newRows);
  };

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 border-border/40">
      <CardHeader>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          <CardTitle className="text-sm font-semibold">诊断表</CardTitle>
        </div>
      </CardHeader>

      <Separator />

      <CardContent>
        <div>
          <div className={`${GRID_LAYOUT} text-sm`}>
            <div>错步自查（步骤名）</div>
            <div>解析步骤</div>
            <div>认知卡点</div>
            <div>认知卡点名称</div>
            <div>卡点提示</div>
            <div className="text-center">操作</div>
          </div>

          {rows.length === 0 ? (
            <div className="py-3 text-center text-xs">暂无数据</div>
          ) : (
            rows.map((row, index) => (
              <div key={index} className={`${GRID_LAYOUT}`}>
                <Input placeholder="错步自查（步骤名）" value={row.check} onChange={(e) => handleFieldChange(index, 'check', e.target.value)} />

                <Input placeholder="解析步骤" value={row.step} onChange={(e) => handleFieldChange(index, 'step', e.target.value)} />

                <Input placeholder="认知卡点" value={row.code} onChange={(e) => handleFieldChange(index, 'code', e.target.value)} />

                <Input placeholder="认知卡点名称" value={row.name} onChange={(e) => handleFieldChange(index, 'name', e.target.value)} />

                <Input placeholder="卡点提示" value={row.hint} onChange={(e) => handleFieldChange(index, 'hint', e.target.value)} />

                <div className="flex justify-end md:justify-center">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveRow(index)}
                    className="h-9 w-9 text-muted-foreground hover:text-destructive"
                    title="删除此行"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          )}

          <div className="pt-3">
            <Button type="button" variant="outline" className="w-full border-dashed h-11 gap-2" onClick={handleAddRow}>
              <Plus className="w-4 h-4" /> 新增一行
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export { DiagnosisTable };
