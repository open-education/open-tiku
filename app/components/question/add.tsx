import { SimpleAlert } from '@/components/common/alert';
import { FileUpload } from '@/components/common/file';
import { ImageAdd } from '@/components/common/image';
import { Loading } from '@/components/common/load';
import { ChapterDropdownNav } from '@/components/common/nav';
import { ParseQuestion } from '@/components/common/text';
import { QuickToolList } from '@/components/common/tool';
import { DiagnosisTable } from '@/components/question/add/diagnosis';
import { PreviewInfo } from '@/components/question/list';
import { MultiTagSelect, TypeSelect } from '@/components/question/tag';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { useDelayedLoading } from '@/hooks/use-delayed-loading';
import { useIsMobile } from '@/hooks/use-mobile';
import { CustomPageSource, CustomUserSource, QuestionRelationType, TextbookFillLevelType } from '@/type/enum';
import type { Content, CreateQuestionReq, Diagnosis, QuestionListResp, QuestionOption } from '@/type/question';
import type { TextbookFillLevel, TextbookResp } from '@/type/textbook';
import { useCustomList, useQuestionCates, useQuestionOtherDictList, useTextbooks } from '@/util/fetcher';
import { httpClient } from '@/util/http';
import { CustomUtil, ObjectUtil, TextbookUtil } from '@/util/object';
import { StringConst, StringUtil } from '@/util/string';
import { getUserInfo } from '@/util/user';
import {
  BookOpen,
  Brain,
  FileCodeCorner,
  FileImage,
  FileText,
  Footprints,
  ListChecks,
  MessageSquare,
  NotebookPen,
  Plus,
  Save,
  Send,
  Settings2,
  Trash2,
  Wand2,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import type { KeyedMutator } from 'swr';

// 题目添加和编辑

interface AddProps {
  initAddReq: CreateQuestionReq; // 父组件负责初始化默认值
  questionListRespMutate?: KeyedMutator<QuestionListResp>; // 编辑时也要刷新列表
}

export default function Add({ initAddReq, questionListRespMutate }: AddProps) {
  const navigate = useNavigate();

  // 当前是否为母题添加, 不存在主键并且类型是母题
  const isBaseQuestionAdd = (!initAddReq.id || initAddReq.id <= 0) && initAddReq.relationType === QuestionRelationType.Base;

  // 5层导航信息
  const { data: textbooks = [], isLoading: textbooksLoading, error: textbooksErr } = useTextbooks(5);
  const pathMap = useMemo(() => {
    if (isBaseQuestionAdd || textbooks.length === 0) {
      return new Map<string, TextbookResp[]>();
    }
    return TextbookUtil.createTextbookPathDict(textbooks);
  }, [isBaseQuestionAdd, textbooks]);

  const [addReq, setAddReq] = useState<CreateQuestionReq>(initAddReq);
  const updateAddReq = (key: keyof CreateQuestionReq, value: number | number[] | string | string[] | Diagnosis[]) => {
    setAddReq((prev) => ({ ...prev, [key]: value }));
  };

  // 查询题目类型和标签
  const [twoLevelId, setTwoLevelId] = useState<number>(0);
  const {
    data: dictListResp = { map: {} },
    isLoading: dictListRespLoading,
    error: dictListRespErr,
  } = useQuestionOtherDictList(twoLevelId, [
    'question_type',
    'question_tag',
    'question_dimension',
    'question_level',
    'question_scene',
    'question_mistake_tip',
  ]);
  const otherDictListRecord = useMemo(() => {
    return TextbookUtil.createOtherDictListRecord(dictListResp);
  }, [dictListResp]);

  // 获取教材/知识点题型列表
  const [fiveLevelId, setFiveLevelId] = useState<number>(0);
  const { data: questionCates = [], isLoading: questionCatesLoading, error: questionCatesErr } = useQuestionCates(fiveLevelId);
  const cateMap = useMemo(() => {
    if (isBaseQuestionAdd || questionCates.length === 0) {
      return new Map<string, TextbookResp[]>();
    }
    return TextbookUtil.createTextbookPathDict(questionCates);
  }, [isBaseQuestionAdd, questionCates]);

  // 处理默认填充前5层和后3层菜单默认选中
  const [fillLevel, setFillLevel] = useState<TextbookFillLevel>({
    fiveLevelKeys: [],
    eightLevelKeys: [],
  });
  const updateFillLevel = (key: keyof TextbookFillLevel, val: string[]) => {
    setFillLevel((prev) => ({ ...prev, [key]: val }));
  };

  // 用户个性化配置, 只有添加母题才需要填充个性化默认值, 其它情况均属于编辑需要处理填充的默认值
  const {
    data: customListResp = [],
    isLoading: customListRespLoading,
    error: customListRespErr,
  } = useCustomList(
    {
      userSource: CustomUserSource.Person,
      pageSource: CustomPageSource.Default,
    },
    isBaseQuestionAdd,
  );

  // 添加母题时用默认个性化配置填充
  useEffect(() => {
    if (isBaseQuestionAdd || customListResp.length > 0) {
      CustomUtil.defaultTextbookUpdate(customListResp, updateFillLevel, undefined, setFiveLevelId, setTwoLevelId);
    }
  }, [isBaseQuestionAdd, customListResp]);

  // 非母题添加时需要用题目本身的信息去初始化菜单
  useEffect(() => {
    if (isBaseQuestionAdd || pathMap.size <= 0 || !StringUtil.isNonEmpty(initAddReq.knowledgePath)) {
      return;
    }

    const tId = Number(initAddReq.knowledgePath?.split('/').filter(Boolean).at(1)) || 0;
    const fId = Number(initAddReq.knowledgePath?.split('/').filter(Boolean).at(4)) || 0;
    CustomUtil.editInitTextbookUpdate(TextbookFillLevelType.Five, fId, pathMap, updateFillLevel);

    // 更新前5层和后3层菜单, 默认按知识点维度维护
    setTwoLevelId(tId);
    setFiveLevelId(fId);
  }, [isBaseQuestionAdd, pathMap, initAddReq.knowledgePath]);
  useEffect(() => {
    if (isBaseQuestionAdd || cateMap.size <= 0 || initAddReq.questionCateId <= 0) {
      return;
    }
    CustomUtil.editInitTextbookUpdate(TextbookFillLevelType.Eight, initAddReq.questionCateId, cateMap, updateFillLevel);
  }, [isBaseQuestionAdd, cateMap, initAddReq.questionCateId]);

  // 是否是选择题, 列表页可能携带需要填充默认值
  const [isChoice, setIsChoice] = useState<boolean>(false);
  useEffect(() => {
    if (addReq.questionTypeId > 0 && Object.keys(otherDictListRecord.questionTypeDict).length > 0) {
      setIsChoice(otherDictListRecord.questionTypeDict[addReq.questionTypeId]?.isSelect);
    }
  }, [otherDictListRecord.questionTypeDict, addReq.questionTypeId]);

  // 解析工具填充覆盖现有值, 选择性填充
  const replaceAddReq = (fillReq: CreateQuestionReq) => {
    // 如果是选择题需要触发选中
    setIsChoice(otherDictListRecord.questionTypeDict[fillReq.questionTypeId]?.isSelect);

    // 填充的字段如下赋值
    setAddReq((prev) => ({
      ...prev,
      ['title']: fillReq.title,
      ['options']: fillReq.options || [],
      ['difficultyLevel']: Number(fillReq.difficultyLevel),
      ['questionTypeId']: fillReq.questionTypeId,
      ['questionTagIds']: fillReq.questionTagIds || [],
      ['knowledge']: fillReq.knowledge || '',
      ['questionDimensionIds']: fillReq.questionDimensionIds || [],
      ['sceneIds']: fillReq.sceneIds || [],
      ['mistakeTipIds']: fillReq.mistakeTipIds || [],
      ['answer']: fillReq.answer || '',
      ['analysis']: fillReq.analysis || {
        content: '',
        images: [],
      },
      ['process']: fillReq.process || {
        content: '',
        images: [],
      },
    }));
  };

  // 按钮提交状态
  const [drafing, setDrafing] = useState<boolean>(false);
  const [approving, setApproving] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [addWarnInfo, setAddWarnInfo] = useState<React.ReactNode>('');

  // 更新解题分析和解题过程
  const updateContent = (field: 'analysis' | 'process', key: keyof Content, value: string | string[]) => {
    setAddReq((prev) => ({
      ...prev,
      [field]: {
        ...((prev[field] as Content) || {}),
        [key]: value,
      },
    }));
  };

  // 添加选项
  const addOption = () => {
    const current = addReq.options || [];
    const newLabel = String.fromCharCode(65 + current.length);
    setAddReq((prev) => ({
      ...prev,
      options: [...current, { label: newLabel, content: '', images: [], order: current.length }],
    }));
  };

  // 移除选项
  const removeOption = (index: number) => {
    setAddReq((prev) => ({
      ...prev,
      options: prev.options?.filter((_, i) => i !== index) || [],
    }));
  };

  // 更新选项
  const updateOption = (index: number, field: keyof QuestionOption, value: string | string[] | number) => {
    setAddReq((prev) => {
      const newOptions = [...(prev.options || [])];
      newOptions[index] = { ...newOptions[index], [field]: value };
      return { ...prev, options: newOptions };
    });
  };

  // 步骤逻辑
  const addStep = () => {
    const current = addReq.steps || [];
    setAddReq((prev) => ({
      ...prev,
      steps: [...current, { id: current.length + 1, content: '' }],
    }));
  };
  const removeStep = (index: number) => {
    setAddReq((prev) => ({
      ...prev,
      steps: prev.steps?.filter((_, i) => i !== index) || [],
    }));
  };
  const updateStep = (index: number, content: string) => {
    setAddReq((prev) => {
      const newSteps = [...(prev.steps || [])];
      newSteps[index] = { ...newSteps[index], content };
      return { ...prev, steps: newSteps };
    });
  };

  // 图片增删简写
  const addImageToField = (field: 'images' | 'analysis.images' | 'process.images', url: string) => {
    if (field === 'images') setAddReq((p) => ({ ...p, images: [...(p.images || []), url] }));
    else if (field === 'analysis.images') {
      const current = (addReq.analysis?.images as string[]) || [];
      updateContent('analysis', 'images', [...current, url]);
    } else {
      const current = (addReq.process?.images as string[]) || [];
      updateContent('process', 'images', [...current, url]);
    }
  };
  const removeImageFromField = (field: 'images' | 'analysis.images' | 'process.images', index: number) => {
    if (field === 'images') setAddReq((p) => ({ ...p, images: p.images?.filter((_, i) => i !== index) || [] }));
    else if (field === 'analysis.images') {
      const current = (addReq.analysis?.images as string[]) || [];
      updateContent(
        'analysis',
        'images',
        current.filter((_, i) => i !== index),
      );
    } else {
      const current = (addReq.process?.images as string[]) || [];
      updateContent(
        'process',
        'images',
        current.filter((_, i) => i !== index),
      );
    }
  };

  // 提交, 如果是编辑实际上要刷新列表页面
  const handleAddSubmit = (status: number) => {
    // 检查必填参数是否为空
    if (addReq.questionCateId <= 0) {
      toast.error(<div className="text-red-700">第8级菜单题型不能为空</div>, {
        duration: Infinity,
        action: {
          label: '关闭',
          onClick: () => {},
        },
      });
      return;
    }
    if (addReq.questionTypeId <= 0) {
      toast.error(<div className="text-red-700">题目类型不能为空</div>, {
        duration: Infinity,
        action: {
          label: '关闭',
          onClick: () => {},
        },
      });
      return;
    }
    if (addReq.difficultyLevel <= 0) {
      toast.error(<div className="text-red-700">难度系数不能为空</div>, {
        duration: Infinity,
        action: {
          label: '关闭',
          onClick: () => {},
        },
      });
      return;
    }
    if (addReq.levelId <= 0) {
      toast.error(<div className="text-red-700">分层体系不能为空</div>, {
        duration: Infinity,
        action: {
          label: '关闭',
          onClick: () => {},
        },
      });
      return;
    }
    if (!StringUtil.isNonEmpty(addReq.title)) {
      toast.error(<div className="text-red-700">题目标题不能为空</div>, {
        duration: Infinity,
        action: {
          label: '关闭',
          onClick: () => {},
        },
      });
      return;
    }
    if (isChoice && (!addReq.options || addReq.options.length < 2)) {
      toast.error(<div className="text-red-700">选择题至少需要两个选项</div>, {
        duration: Infinity,
        action: {
          label: '关闭',
          onClick: () => {},
        },
      });
      return;
    }

    if (!confirm(addReq.id && addReq.id > 0 ? '确定要更新题目吗？' : '确定要新增题目吗？')) {
      return;
    }

    setAddWarnInfo('');
    setIsLoading(true);

    if (status == 0) {
      setDrafing(true);
      addReq.status = 0;
    } else {
      setApproving(true);
      addReq.status = 1;
    }

    // 知识点用逗号分割
    if (addReq.knowledge && StringUtil.isNonEmpty(addReq.knowledge)) {
      addReq.knowledge = addReq.knowledge
        .split(/\s*[、，,]\s*/)
        .filter(Boolean)
        .join(', ');
    }

    // 添加题目成功并预览详情, 未提交的题目只能在 我的题目 中可见
    httpClient
      .post<number>('/question/add', addReq)
      .then((addId) => {
        httpClient
          .get(`/question/info/${addId}`)
          .then((res) => {
            toast.success('题目添加成功');
            // 题目添加成功后跳转到我的题目页面
            navigate('/ops/my/question', { replace: true });
            questionListRespMutate?.();
          })
          .catch((err) => {
            setAddWarnInfo(<SimpleAlert title="查询题目详情失败" message={err.message} />);
          });
      })
      .catch((err) => {
        setAddWarnInfo(<SimpleAlert title="添加题目失败" message={err.message} />);
      })
      .finally(() => {
        setDrafing(false);
        setApproving(false);
        setIsLoading(false);
      });
  };

  const showLoading = useDelayedLoading(isLoading || textbooksLoading || questionCatesLoading || dictListRespLoading || customListRespLoading);
  const { username } = getUserInfo();

  // 左边区域
  const leftContent = (
    <>
      {/* 基础信息 */}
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
                    // 必须选择题型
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

      {/* 元数据信息 */}
      <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 border-border/40">
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileCodeCorner className="w-5 h-5 text-primary" />
            <CardTitle className="text-sm font-semibold">元数据</CardTitle>
          </div>
          <CardDescription>题目元数据维护</CardDescription>
        </CardHeader>
        <Separator />
        <CardContent className="space-y-3">
          <FieldGroup className="grid grid-cols-4">
            <Field>
              <FieldLabel htmlFor="question-id" className="text-sm">
                题目ID（不唯一）
              </FieldLabel>
              <Input
                value={addReq.qid}
                id="question-id"
                placeholder="自定义的题目ID比如 S-6.3.12-M-01"
                onChange={(e) => updateAddReq('qid', e.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="question-code" className="text-sm">
                题型码
              </FieldLabel>
              <Input
                value={addReq.code}
                id="question-code"
                placeholder="自定义的题型码比如 S-6.3.12.1"
                onChange={(e) => updateAddReq('code', e.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="question-duration" className="text-sm">
                预估用时（单位：分钟）<span className="text-destructive">*</span>
              </FieldLabel>
              <Input
                value={addReq.duration}
                id="question-duration"
                placeholder="自定义的解题预估用时比如 6"
                onChange={(e) => updateAddReq('duration', Number(e.target.value))}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="question-duration" className="text-sm">
                教材版本
              </FieldLabel>
              <Input
                value={addReq.edition}
                id="question-duration"
                placeholder="自定义的教材版本比如 XJ7A"
                onChange={(e) => updateAddReq('edition', e.target.value)}
              />
            </Field>
          </FieldGroup>

          <FieldGroup className="grid grid-cols-1">
            <Field>
              <FieldLabel htmlFor="question-main-checkpoint" className="text-sm">
                主卡点（全题唯一，空格分隔）
              </FieldLabel>
              <Input
                value={addReq.mainCheckPoint}
                id="question-main-checkpoint"
                placeholder="KP-121 综合题解析式连带出错"
                onChange={(e) => updateAddReq('mainCheckPoint', e.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="question-diagnostic-set" className="text-sm">
                诊断卡点集（一行一个）
              </FieldLabel>
              <Textarea
                rows={4}
                value={addReq.diagnosisSet?.join('\n') || ''}
                placeholder={`每行一个卡点标识，例如：\nKP-121\nKP-115\nKP-122`}
                onChange={(e) => {
                  const val = e.target.value;
                  // 直接按換行符拆分成陣列，保留正常按 Enter 換行的手感
                  updateAddReq('diagnosisSet', val ? val.split(/\r?\n/) : []);
                }}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="question-checkpoint" className="text-sm">
                判题口径
              </FieldLabel>
              <Input
                value={addReq.checkMethod}
                id="question-checkpoint"
                placeholder="自定义的判题口径比如 通过 / 半会 / 不通过（过程缺失判无法判定）"
                onChange={(e) => updateAddReq('checkMethod', e.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="question-role" className="text-sm">
                角色用途
              </FieldLabel>
              <Input
                value={addReq.roleDesc}
                id="question-role"
                placeholder="描述题目的角色用途比如 多卡点串联与长效验收：母题固定此角色，用于 D15"
                onChange={(e) => updateAddReq('roleDesc', e.target.value)}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      {/* 题干 */}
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

          {/* 图片列表 */}
          <ImageAdd
            name="题干图片"
            images={addReq.images || []}
            add={() => {
              addImageToField('images', '');
            }}
            update={(idx, val) => {
              const newImages = [...(addReq.images || [])];
              newImages[idx] = val;
              updateAddReq('images', newImages);
            }}
            remove={(idx) => {
              removeImageFromField('images', idx);
            }}
          />
        </CardContent>
      </Card>

      {/* 选项 (条件渲染) */}
      {isChoice && (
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
            {/* 布局切换 */}
            <div className="flex items-center gap-6 bg-muted/30 rounded-lg p-2 px-4 w-fit">
              <span className="text-sm">选项布局</span>
              <RadioGroup
                value={addReq.optionsLayout}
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

            {/* 选项列表 */}
            <div className="space-y-3">
              {(addReq.options || []).map((opt, optIdx) => (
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

                  {/* 选项内图片 */}
                  <ImageAdd
                    name="选项图片"
                    images={opt.images || []}
                    add={() => {
                      updateOption(optIdx, 'images', [...(opt.images || []), '']);
                    }}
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
      )}

      {/* 答案与知识点 */}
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

      {/* 五列诊断表 */}
      <DiagnosisTable initialData={addReq.diagnosisTab} onChange={(items) => updateAddReq('diagnosisTab', items)} />

      {/* 解题分析 */}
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
            value={addReq.analysis?.content || ''}
            onChange={(e) => updateContent('analysis', 'content', e.target.value)}
            placeholder="详细的解题分析..."
            className="min-h-20"
          />

          <ImageAdd
            name="分析图片"
            images={addReq.analysis?.images || []}
            add={() => {
              addImageToField('analysis.images', '');
            }}
            update={(idx, val) => {
              const current = (addReq.analysis?.images as string[]) || [];
              const newImages = [...current];
              newImages[idx] = val;
              updateContent('analysis', 'images', newImages);
            }}
            remove={(idx) => {
              removeImageFromField('analysis.images', idx);
            }}
          />
        </CardContent>
      </Card>

      {/* 解题过程 */}
      <Card className="shadow-sm hover:shadow-md transition-shadow duration-200 border-border/40">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-primary" />
            <CardTitle className="text-sm font-semibold">解题过程</CardTitle>
          </div>
        </CardHeader>
        <Separator />
        <CardContent>
          <Textarea
            value={addReq.process?.content || ''}
            onChange={(e) => updateContent('process', 'content', e.target.value)}
            placeholder="详细的解题步骤过程..."
            className="min-h-20"
          />

          <ImageAdd
            name="过程图片"
            images={addReq.process?.images || []}
            add={() => {
              addImageToField('process.images', '');
            }}
            update={(idx, val) => {
              const current = (addReq.process?.images as string[]) || [];
              const newImages = [...current];
              newImages[idx] = val;
              updateContent('process', 'images', newImages);
            }}
            remove={(idx) => {
              removeImageFromField('process.images', idx);
            }}
          />
        </CardContent>
      </Card>

      {/* 步骤提示 */}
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
          {(addReq.steps || []).map((step, idx) => (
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

      {/* 备注 */}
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
            value={addReq.remark || ''}
            onChange={(e) => updateAddReq('remark', e.target.value)}
            placeholder="例如：易错题型、解题技巧提醒等"
            className="min-h-17.5"
          />
        </CardContent>
      </Card>
    </>
  );

  // 右边预览区域
  const rightContent = (
    <PreviewInfo
      otherDictListRecord={otherDictListRecord}
      infoResp={{
        baseInfo: {
          id: 0,
          chapterPath: '',
          knowledgePath: '',
          contentPlain: '',
          authorName: username,
          createdAt: ObjectUtil.getFormatNow(),
          updatedAt: ObjectUtil.getFormatNow(),
          approveName: '',
          ...addReq,
        },
        extraInfo: { ...addReq },
      }}
    />
  );

  // 布局区域
  const layout = useIsMobile() ? (
    <div className="bg-background space-y-3">
      <div className="space-y-3">{leftContent}</div>
      <div className="p-3 bg-card">{rightContent}</div>
    </div>
  ) : (
    <ResizablePanelGroup orientation="horizontal" className="border bg-background">
      <ResizablePanel defaultSize="65%">
        <div className="space-y-3 mr-1.5">{leftContent}</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="35%">
        <div className="p-3 bg-card ml-1.5">{rightContent}</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );

  return (
    <div className="text-sm space-y-3">
      <div className="bg-card p-3 space-y-2">
        <div>
          1. 图片标识请使用右上角的 <span className="font-bold text-blue-500">快捷工具-上传文件</span> 上传图片后获得
        </div>
        <div>
          2. 符合 上传题目 模板的题目可以粘贴到 <span className="font-bold text-blue-500">快捷工具-解析题目</span> 进行解析后点击 填充
          会自动填充至左边表单中
        </div>
        <div>3. 母题才能添加变式题, 变式题本身已是最末级不再关联其它题目</div>
        <div>4. 标签中的 母题 变式题 为特殊标签, 方便你区分当前的题目依赖关系, 这个关系为冗余仅提供给你直觉区分题目类型, 不会做逻辑验证</div>
        <div>5. 编辑时 知识点/章节 和 题型 分类不支持修改, 涉及母题和变式题的关联无法保证其它题新的归属是否正确</div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 bg-card p-3">
        <Button variant="default" className="text-sm" onClick={() => handleAddSubmit(0)} disabled={drafing}>
          <Save className="mr-2 h-4 w-4" />
          {drafing ? '存为草稿中...' : '存为草稿'}
        </Button>
        <Button variant="outline" className="text-sm" onClick={() => handleAddSubmit(1)} disabled={approving}>
          <Send className="mr-2 h-4 w-4" />
          {approving ? '提交审核中...' : '提交审核'}
        </Button>
      </div>

      {/* 警告信息 */}
      {addWarnInfo}

      {/* 加载中信息 */}
      {showLoading && <Loading />}
      {/* 相关错误信息 */}

      <div className="space-y-3">
        {textbooksErr && <SimpleAlert title="学段/年级列表获取失败" message={textbooksErr.message} />}
        {dictListRespErr && <SimpleAlert title="教材通用字典获取失败" message={dictListRespErr.message} />}
        {questionCatesErr && <SimpleAlert title="题型类型获取失败" message={questionCatesErr.message} />}
        {customListRespErr && <SimpleAlert title="个性化配置获取失败" message={customListRespErr.message} />}
      </div>

      <div>
        <QuickToolList
          tools={[
            {
              id: 'tool-file-upload',
              label: (
                <div className="flex items-center gap-2">
                  <FileImage className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">上传文件</span>
                </div>
              ),
              content: <FileUpload isImage={true} />,
            },
            {
              id: 'tool-text-parse',
              label: (
                <div className="flex items-center gap-2">
                  <NotebookPen className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">解析题目</span>
                </div>
              ),
              content: <ParseQuestion textbookId={twoLevelId} onFill={(req) => replaceAddReq(req)} />,
            },
          ]}
          defaultToolId="tool-file-upload"
        />
      </div>

      {/* 布局 */}
      <div>{layout}</div>
    </div>
  );
}
