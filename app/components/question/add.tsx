import { SimpleAlert } from '@/components/common/alert';
import { FileUpload } from '@/components/common/file';
import { Loading } from '@/components/common/load';
import { ParseQuestion } from '@/components/common/text';
import { QuickToolList } from '@/components/common/tool';
import { Analysis } from '@/components/question/add/analysis';
import { Answer } from '@/components/question/add/answer';
import { DiagnosisTable } from '@/components/question/add/diagnosis';
import { MetaInfo } from '@/components/question/add/meta-info';
import { Option } from '@/components/question/add/option';
import { Process } from '@/components/question/add/process';
import { Remark } from '@/components/question/add/remark';
import { Setting } from '@/components/question/add/setting';
import { Stem } from '@/components/question/add/stem';
import { StepTip } from '@/components/question/add/step-tip';
import { PreviewInfo } from '@/components/question/list';
import { Button } from '@/components/ui/button';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { useDelayedLoading } from '@/hooks/use-delayed-loading';
import { useIsMobile } from '@/hooks/use-mobile';
import { CustomPageSource, CustomUserSource, QuestionRelationType, TextbookFillLevelType } from '@/type/enum';
import type { Content, CreateQuestionReq, Diagnosis, QuestionListResp, Step } from '@/type/question';
import type { TextbookFillLevel, TextbookResp } from '@/type/textbook';
import { useCustomList, useQuestionCates, useQuestionOtherDictList, useTextbooks } from '@/util/fetcher';
import { httpClient } from '@/util/http';
import { CustomUtil, ObjectUtil, TextbookUtil } from '@/util/object';
import { StringUtil } from '@/util/string';
import { getUserInfo } from '@/util/user';
import { FileImage, NotebookPen, Save, Send } from 'lucide-react';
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
  const updateAddReq = (key: keyof CreateQuestionReq, value: number | number[] | string | string[] | Diagnosis[] | Content | Step[]) => {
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
      ['qid']: fillReq.qid || '',
      ['code']: fillReq.code || '',
      ['duration']: fillReq.duration || 0,
      ['edition']: fillReq.edition || '',
      ['mainCheckpoint']: fillReq.mainCheckpoint || '',
      ['diagnosisSet']: fillReq.diagnosisSet || [],
      ['roleDesc']: fillReq.roleDesc || '',
      ['title']: fillReq.title,
      ['options']: fillReq.options || [],
      ['difficultyLevel']: Number(fillReq.difficultyLevel),
      ['questionTypeId']: fillReq.questionTypeId,
      ['questionTagIds']: fillReq.questionTagIds || [],
      ['knowledge']: fillReq.knowledge || '',
      ['questionDimensionIds']: fillReq.questionDimensionIds || [],
      ['sceneIds']: fillReq.sceneIds || [],
      ['mistakeTipIds']: fillReq.mistakeTipIds || [],
      ['diagnosisTab']: fillReq.diagnosisTab || [],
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
      <Setting
        addReq={addReq}
        updateAddReq={updateAddReq}
        textbooks={textbooks}
        questionCates={questionCates}
        fillLevel={fillLevel}
        setFiveLevelId={setFiveLevelId}
        setTwoLevelId={setTwoLevelId}
        isBaseQuestionAdd={isBaseQuestionAdd}
        otherDictListRecord={otherDictListRecord}
        setIsChoice={setIsChoice}
      />

      {/* 元数据信息 */}
      <MetaInfo addReq={addReq} updateAddReq={updateAddReq} />

      {/* 题干 */}
      <Stem addReq={addReq} updateAddReq={updateAddReq} />

      {/* 选项 (条件渲染) */}
      {isChoice && <Option addReq={addReq} updateAddReq={updateAddReq} />}

      {/* 答案与知识点 */}
      <Answer addReq={addReq} updateAddReq={updateAddReq} />

      {/* 五列诊断表 */}
      <DiagnosisTable value={addReq.diagnosisTab || []} onChange={(items) => updateAddReq('diagnosisTab', items)} />

      {/* 解题分析 */}
      <Analysis value={addReq.analysis || { content: '' }} onChange={(val) => updateAddReq('analysis', val)} />

      {/* 作答参考 */}
      <Process value={addReq.process || { content: '' }} onChange={(val) => updateAddReq('process', val)} />

      {/* 步骤提示 */}
      <StepTip value={addReq.steps || []} onChange={(val) => updateAddReq('steps', val)} />

      {/* 备注 */}
      <Remark value={addReq.remark || ''} onChange={(val) => updateAddReq('remark', val)} />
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
      <ResizablePanel defaultSize="50%">
        <div className="space-y-3 mr-1.5">{leftContent}</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="50%">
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
