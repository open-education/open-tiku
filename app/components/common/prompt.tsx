import { useState } from 'react';
import { ChevronDown, ChevronUp, Copy, Check } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';

const PROMPT_TEMPLATES = {
  firstBatch: `请将我上传的文档转换为标准的 Markdown 源文件。由于文档较长，请分批次生成可下载的 .md 文件，不要在对话框中直接输出全文。

排版与转换规范（所有批次严格一致）：
1. 数学公式：所有数学公式、数字运算、分数（使用真分数 \\frac{a}{b}）、乘方、绝对值及负号（-）均使用 KaTeX 语法，用 $ 符号包裹。
2. 元数据字段：【题目ID】、【题型码】等字段保留为独立段落（每行末尾加两个空格实现硬换行），不要转换为无序列表（不要加 * 或 -）。
3. 表格转义：五列诊断表格内，凡是涉及绝对值符号 | 的地方，必须转义为 \\|，防止破坏表格结构。
4. 标题层级：按“主标题 # → 大节标题 ## → 小节分类 ### → 具体题号 ####”划分，【题目】、【答案】、【作答参考】、【认知卡点诊断】加粗显示。

分批执行规则（重要）：
- 控制单批长度：为防止单次输出超长中断，每批转换的内容控制在约 6,000～8,000 汉字（或 8～10 道题左右）以内即可。
- 完整边界切分：必须在完整的一道题或完整的一个小节结束处断开，绝对不要在某道题或表格的中间截断。
- 状态汇报：生成 part1.md 后，请在回复中明确告诉我：① 本批转换到了哪里结束；② 下一批应该从哪一节/哪一题开始。

请现在开始生成第 1 个文件：文档转换_part1.md。`,

  nextBatch: `请严格沿用上述相同的排版规范与单批长度控制，从你刚才标记的下一批起点继续转换，在完整的小节或题目边界处断开，生成下一个文件（按 part2、part3 顺序递增命名），并继续报出下一批的起点，直到全文结束。`,
};

function UploadQuestionPrompt() {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'first' | 'next' | null>(null);

  const handleCopy = async (text: string, key: 'first' | 'next') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  return (
    <div className="text-sm space-y-2">
      <div>1. 文件上传成功后会自动填充文件名称和标识</div>
      <div>2. 模板请参考下面下载模板，如果模板有变更需要联系管理员更新支持后才会生效</div>

      {/* 3. 折叠提示词区域 */}
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className="pt-1">
        <div className="flex items-center gap-1">
          <span>3. 如需使用 AI 转换长文档格式，可</span>
          <CollapsibleTrigger
            render={
              <Button variant="link" size="sm" className="h-auto p-0 text-primary font-medium inline-flex items-center gap-1">
                {isOpen ? '收起通用提示词' : '查看通用提示词'}
                {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </Button>
            }
          ></CollapsibleTrigger>
        </div>

        <CollapsibleContent className="mt-2 space-y-3 rounded-md border bg-muted/40 p-3 text-xs text-foreground">
          {/* 首轮提示词 */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-muted-foreground">① 首轮提示词（上传文档时发送）</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-xs gap-1"
                onClick={() => handleCopy(PROMPT_TEMPLATES.firstBatch, 'first')}
              >
                {copiedKey === 'first' ? (
                  <>
                    <Check className="h-3 w-3 text-green-600" />
                    <span className="text-green-600">已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>复制</span>
                  </>
                )}
              </Button>
            </div>
            <pre className="whitespace-pre-wrap wrap-break-word rounded bg-background p-2.5 border font-sans leading-relaxed max-h-48 overflow-y-auto">
              {PROMPT_TEMPLATES.firstBatch}
            </pre>
          </div>

          {/* 后续接续提示词 */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-muted-foreground">② 后续批次追问（每轮只需发这一句）</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-xs gap-1"
                onClick={() => handleCopy(PROMPT_TEMPLATES.nextBatch, 'next')}
              >
                {copiedKey === 'next' ? (
                  <>
                    <Check className="h-3 w-3 text-green-600" />
                    <span className="text-green-600">已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>复制</span>
                  </>
                )}
              </Button>
            </div>
            <pre className="whitespace-pre-wrap wrap-break-word rounded bg-background p-2.5 border font-sans leading-relaxed">
              {PROMPT_TEMPLATES.nextBatch}
            </pre>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

export { UploadQuestionPrompt };
