import { GlobalError } from '@/components/common/error';
import { AnswerInfo, MetaInfo } from '@/components/question/info';
import { SingleQuestionCommonPart } from '@/components/question/list';
import { Separator } from '@/components/ui/separator';
import { QuestionPageSource } from '@/type/enum';
import type { QuestionInfoResp } from '@/type/question';
import { useQuestionOtherDictList } from '@/util/fetcher';
import { httpClient } from '@/util/http';
import { ObjectUtil, TextbookUtil } from '@/util/object';
import { useMemo } from 'react';
import type { Route } from './+types/info';
import { Loading } from '@/components/common/load';
import { useDelayedLoading } from '@/hooks/use-delayed-loading';
import { SimpleAlert } from '@/components/common/alert';

// 题目详情

export function meta({}: Route.MetaArgs) {
  return [
    { title: '题目详情' },
    {
      name: 'description',
      content: '查看题目详情信息',
    },
  ];
}

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  const url = new URL(request.url);
  const id = ObjectUtil.strToNumber(url.searchParams.get('id'));

  try {
    const res = await httpClient.get<QuestionInfoResp>(`/question/info/${id}`);

    return { success: true, info: res };
  } catch (err: any) {
    return { success: false, err: err?.message };
  }
}

export default function Index({ loaderData }: Route.ComponentProps) {
  const { success, info, err } = loaderData;
  if (!success || !info) {
    return <GlobalError message="400" details={err} />;
  }

  const {
    data: dictListResp = { map: {} },
    isLoading: dictListRespLoading,
    error: dictListRespErr,
  } = useQuestionOtherDictList(TextbookUtil.getPathId(info.baseInfo.chapterPath, 2), [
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

  return (
    <div className="p-3 bg-card space-y-3">
      {useDelayedLoading(dictListRespLoading) && <Loading />}
      {dictListRespErr && <SimpleAlert title="题目标签集合查询出错" message={dictListRespErr.message} />}

      <MetaInfo />

      <Separator />

      <SingleQuestionCommonPart pageSource={QuestionPageSource.List} otherDictListRecord={otherDictListRecord} questionInfo={info.baseInfo} />

      <Separator />

      <AnswerInfo infoResp={info} />
    </div>
  );
}
