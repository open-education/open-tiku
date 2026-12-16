import { ChapterDropdownNav } from '@/components/common/nav';
import { MultiTagSelect, TypeSelect } from '@/components/question/tag';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import type { CreateQuestionReq } from '@/type/question';
import type { OtherDictListRecord, TextbookFillLevel, TextbookResp } from '@/type/textbook';
import { TextbookUtil } from '@/util/object';
import { StringConst } from '@/util/string';
import { Settings2 } from 'lucide-react';

// 题目属性设置

interface SettingProps {
  addReq: CreateQuestionReq;
  updateAddReq: (key: keyof CreateQuestionReq, value: any) => void;
  textbooks: TextbookResp[];
  questionCates: TextbookResp[];
  fillLevel: TextbookFillLevel;
  setFiveLevelId: (id: number) => void;
  setTwoLevelId: (id: number) => void;
  isBaseQuestionAdd: boolean;
  otherDictListRecord: OtherDictListRecord;
  setIsChoice: (isChoice: boolean) => void;
}

function Setting({
  addReq,
  updateAddReq,
  textbooks,
  questionCates,
  fillLevel,
  setFiveLevelId,
  setTwoLevelId,
  isBaseQuestionAdd,
  otherDictListRecord,
  setIsChoice,
}: SettingProps) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 border-border/40">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Settings2 className="w-5 h-5 text-primary" />
          <CardTitle className="text-sm font-semibold">基础设置</CardTitle>
        </div>
        <CardDescription>配置题目所属题型, 题目类型, 标签, 原创者名称, 来源和难度系数</CardDescription>
      </CardHeader>
      <Separator />
      <CardContent>
        <div className="text-sm flex flex-col gap-3">
          {/* 选择前5层级 */}
          <div className="flex items-center gap-1">
            <div className="w-[6em] shrink-0 whitespace-nowrap">
              知识点/章节:<span className="text-destructive">*</span>
            </div>
            <div className="min-w-0 flex-1">
              <ChapterDropdownNav
                textbooks={textbooks}
                onSelect={(selectedItems: TextbookResp[]) => {
                  TextbookUtil.textbookPathUpdate(selectedItems, undefined, setFiveLevelId, setTwoLevelId);
                }}
                defaultSelectedKeys={fillLevel.fiveLevelKeys}
                placeholder="请选择知识点/章节"
                disable={!isBaseQuestionAdd}
              />
            </div>
          </div>

          {/* 根据前5层级选择后3层级 */}
          <div className="flex items-center gap-1">
            <div className="w-[6em] shrink-0 whitespace-nowrap">
              题型分类:<span className="text-destructive">*</span>
            </div>
            <div className="min-w-0 flex-1">
              <ChapterDropdownNav
                textbooks={questionCates}
                onSelect={(selectedItems: TextbookResp[]) => {
                  if (!selectedItems) {
                    updateAddReq('questionCateId', 0);
                    return;
                  }

                  const current: TextbookResp = selectedItems[selectedItems.length - 1];
                  if (current.tableName !== StringConst.questionCateTableName) {
                    updateAddReq('questionCateId', 0);
                    return;
                  }

                  updateAddReq('questionCateId', current.id);
                }}
                defaultSelectedKeys={fillLevel.eightLevelKeys}
                placeholder="请选择题型"
                disable={!isBaseQuestionAdd}
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-[6em] shrink-0 whitespace-nowrap">
              题目类型:<span className="text-destructive">*</span>
            </div>
            <div className="min-w-0 flex-1">
              <TypeSelect
                options={otherDictListRecord.questionTypes}
                value={addReq.questionTypeId}
                onSelect={(val) => {
                  updateAddReq('questionTypeId', val);
                  setIsChoice(otherDictListRecord.questionTypeDict[val]?.isSelect);
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-[6em] shrink-0 whitespace-nowrap">题目标签:</div>
            <div className="min-w-0 flex-1">
              <MultiTagSelect
                options={otherDictListRecord.questionTags}
                value={addReq.questionTagIds ?? []}
                onChange={(val) => updateAddReq('questionTagIds', val)}
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-[6em] shrink-0 whitespace-nowrap">
              难度:<span className="text-destructive">*</span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap gap-4">
                {StringConst.difficultyLevelList.map(({ value: optionValue, label }) => (
                  <Button
                    key={optionValue}
                    className="text-sm md:text-sm w-10 text-center"
                    type="button"
                    variant={addReq.difficultyLevel === optionValue ? 'default' : 'outline'}
                    onClick={() => updateAddReq('difficultyLevel', optionValue)}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-[6em] shrink-0 whitespace-nowrap">
              分层体系:<span className="text-destructive">*</span>
            </div>
            <div className="min-w-0 flex-1">
              <TypeSelect
                options={otherDictListRecord.questionLevels}
                value={addReq.levelId || 0}
                onSelect={(val) => {
                  updateAddReq('levelId', val);
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-[6em] shrink-0 whitespace-nowrap">核心素养:</div>
            <div className="min-w-0 flex-1">
              <MultiTagSelect
                options={otherDictListRecord.questionDimensions}
                value={addReq.questionDimensionIds ?? []}
                onChange={(val) => updateAddReq('questionDimensionIds', val)}
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-[6em] shrink-0 whitespace-nowrap">适用场景:</div>
            <div className="min-w-0 flex-1">
              <MultiTagSelect
                options={otherDictListRecord.questionScenes}
                value={addReq.sceneIds ?? []}
                onChange={(val) => updateAddReq('sceneIds', val)}
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-[6em] shrink-0 whitespace-nowrap">常见错误:</div>
            <div className="min-w-0 flex-1">
              <MultiTagSelect
                options={otherDictListRecord.questionMistakeTips}
                value={addReq.mistakeTipIds ?? []}
                onChange={(val) => updateAddReq('mistakeTipIds', val)}
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-[6em] shrink-0 whitespace-nowrap">创作者:</div>
            <div className="min-w-0 flex-1">
              <Input
                id="originalName"
                value={addReq.originalName}
                onChange={(e) => updateAddReq('originalName', e.target.value)}
                placeholder="请输入原创者代号, 不要填写真实信息, 保护他人隐私"
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-[6em] shrink-0 whitespace-nowrap">来源:</div>
            <div className="min-w-0 flex-1">
              <Input
                id="source"
                value={addReq.source}
                onChange={(e) => updateAddReq('source', e.target.value)}
                placeholder="请输入题目来源, 标注版权信息"
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export { Setting };
