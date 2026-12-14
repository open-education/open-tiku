import { MultiOptionShow } from '@/components/common/select';
import { TitleShow } from '@/components/common/title';
import { AnswerInfo, MetaInfo } from '@/components/question/info';
import { QuestionOperateList } from '@/components/question/operate';
import { TagBottomShow, TagTopShow } from '@/components/question/tag';
import { Separator } from '@/components/ui/separator';
import { QuestionPageSource } from '@/type/enum';
import type { CountQuestionResp, QuestionBaseInfoResp, QuestionInfoResp, QuestionListResp } from '@/type/question';
import type { OtherDictListRecord } from '@/type/textbook';
import type { KeyedMutator } from 'swr';

/// 题库题目列表展示

// 题目标题选项等公共部分展示
interface SingleQuestionCommonPartProps {
  pageSource: QuestionPageSource;
  otherDictListRecord: OtherDictListRecord;
  questionInfo: QuestionBaseInfoResp;
  optBgClassName?: string;
}
function SingleQuestionCommonPart({ pageSource, otherDictListRecord, questionInfo, optBgClassName = 'bg-card' }: SingleQuestionCommonPartProps) {
  return (
    <>
      {/* 标签 */}
      <div className="flex flex-wrap gap-3 items-center w-full">
        <TagTopShow pageSource={pageSource} otherDictListRecord={otherDictListRecord} questionInfo={questionInfo} />
      </div>

      {/* 标题 */}
      <div className="mt-2.5">
        {<TitleShow id={questionInfo.id} title={questionInfo.title} comment={questionInfo.comment || ''} images={questionInfo.images} />}
      </div>

      {/* 选项内容 */}
      <div className="mt-2.5">
        {questionInfo.options && questionInfo.options.length > 0 && (
          <MultiOptionShow optionsLayout={questionInfo.optionsLayout || 1} options={questionInfo.options} bgClassName={optBgClassName} />
        )}
      </div>

      {/* 标签 */}
      <div className="flex flex-wrap gap-3 items-center w-full mt-2.5">
        <TagBottomShow pageSource={pageSource} otherDictListRecord={otherDictListRecord} questionInfo={questionInfo} />
      </div>
    </>
  );
}

// 普通列表展示, 需要查看详情等操作
interface QuestionListShowProps {
  pageSource: QuestionPageSource;
  otherDictListRecord: OtherDictListRecord;
  listResp: QuestionListResp;
  questionListRespMutate: KeyedMutator<QuestionListResp>; // 审核删除等操作需要重置列表接口重新请求数据
  countListRespMutate?: KeyedMutator<CountQuestionResp[]>; // 我的题目提交审核等操作需要重置列表状态计数接口重新请求数据
}
function QuestionListShow({ pageSource, otherDictListRecord, listResp, questionListRespMutate, countListRespMutate }: QuestionListShowProps) {
  return (
    <>
      {listResp.list?.map((questionInfo) => {
        return (
          <div
            key={questionInfo.id}
            className="mt-3 px-3 pt-3 bg-card transition-all duration-200 hover:shadow-lg hover:border-primary/10 border-border/60"
          >
            {/* 题干选项等部分 */}
            <SingleQuestionCommonPart pageSource={pageSource} otherDictListRecord={otherDictListRecord} questionInfo={questionInfo} />

            <Separator className="mt-2 bg-transparent border-t border-dashed border-slate-300" />

            {/* 题目其它标签, 比如查看答案, 关联题目等 */}
            <div className="flex flex-wrap gap-2 justify-start">
              <QuestionOperateList
                pageSource={pageSource}
                baseInfoResp={questionInfo}
                questionListRespMutate={questionListRespMutate}
                countListRespMutate={countListRespMutate}
              />
            </div>
          </div>
        );
      })}
    </>
  );
}

// 预览题目
interface PreviewInfoProps {
  otherDictListRecord: OtherDictListRecord;
  optBgClassName?: string;
  infoResp: QuestionInfoResp | null;
}
function PreviewInfo({ otherDictListRecord, optBgClassName = 'bg-card', infoResp }: PreviewInfoProps) {
  if (!infoResp) {
    return <div>没有可预览的题目内容</div>;
  }

  return (
    <div className="space-y-3">
      <MetaInfo infoResp={infoResp} />

      <Separator />

      <SingleQuestionCommonPart
        pageSource={QuestionPageSource.List}
        otherDictListRecord={otherDictListRecord}
        questionInfo={infoResp?.baseInfo}
        optBgClassName={optBgClassName}
      />

      <Separator />

      <AnswerInfo infoResp={infoResp} />
    </div>
  );
}

export { PreviewInfo, QuestionListShow, SingleQuestionCommonPart };
