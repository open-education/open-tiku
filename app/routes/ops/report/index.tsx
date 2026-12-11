import type { Route } from './+types/index';

export function meta({}: Route.MetaArgs) {
  return [
    { title: '网站投诉' },
    {
      name: 'description',
      content: '题目试卷投诉',
    },
  ];
}

export default function Index() {
  return <div>网站投诉</div>;
}
