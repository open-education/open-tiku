import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare } from 'lucide-react';

// 备注

interface RemarkProps {
  value?: string;
  onChange: (val: string) => void;
}

function Remark({ value, onChange }: RemarkProps) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 border-border/40">
      <CardHeader>
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          <CardTitle className="text-sm font-semibold">易错备注</CardTitle>
        </div>
      </CardHeader>
      <Separator />
      <CardContent>
        <Textarea
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="例如：易错题型、解题技巧提醒等"
          className="min-h-17.5"
        />
      </CardContent>
    </Card>
  );
}

export { Remark };
