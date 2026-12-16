import { ArrowUpRight, Mail, Phone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router';

interface LinkItemProps {
  title: string;
  href: string;
  target: string;
}

interface LinksProps {
  title: string;
  accentColor: string;
  items: LinkItemProps[];
}

const links: LinksProps[] = [
  {
    title: '关于我们',
    accentColor: 'bg-emerald-500',
    items: [{ title: '加入我们', href: 'https://oef.org.cn/about/join/', target: '_blank' }],
  },
  {
    title: '帮助文档',
    accentColor: 'bg-blue-500',
    items: [],
  },
  {
    title: '常见问题',
    accentColor: 'bg-violet-500',
    items: [{ title: 'FAQs', href: '/faqs', target: '_self' }],
  },
  {
    title: '友情链接',
    accentColor: 'bg-amber-500',
    items: [{ title: '开放教育反应堆', href: 'https://oef.org.cn', target: '_blank' }],
  },
];

const showEdition = (): string => {
  const year = new Date().getFullYear();
  return year <= 2026 ? '2026' : `2026-${year}`;
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-emerald-300/70 bg-linear-to-br from-emerald-100/80 via-teal-50/90 to-cyan-100/75 text-slate-700">
      {/* 顶部三色光谱品牌细线，与 Header 首尾呼应 */}
      <div className="h-0.75 w-full bg-linear-to-r from-emerald-500 via-blue-500 via-60% to-amber-500" />

      {/* 大尺度斜切几何光面，增强通透的青玉层次感 */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-112 w-128 -skew-x-12 bg-linear-to-bl from-white/60 via-emerald-100/40 to-transparent" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-112 w-120 -skew-x-12 bg-linear-to-tr from-teal-200/50 via-cyan-100/35 to-transparent" />

      <div className="relative mx-auto max-w-480 px-6 pt-16 pb-10 sm:px-10 lg:px-14">
        {/* 上部：左侧品牌与开源信息 + 右侧四列导航矩阵 */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* 左侧 5 栏：品牌标识、开源仓库与监督联系 */}
          <div className="lg:col-span-5">
            <Link to="/" className="group inline-flex items-center gap-3">
              <div className="relative flex size-9 items-center justify-center rounded-none bg-linear-to-br from-emerald-600 via-teal-600 to-cyan-600 text-base font-black text-white shadow-[0_3px_10px_rgba(5,150,105,0.28)] transition-transform duration-200 group-hover:scale-105">
                <span>题</span>
                <span className="absolute -right-0.5 -bottom-0.5 size-2 bg-amber-400" />
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-linear-to-r from-emerald-950 to-teal-900 bg-clip-text text-lg font-extrabold tracking-tight text-transparent">
                  开放题库
                </span>
                <span className="border border-blue-300/80 bg-white/90 px-1.5 py-0.5 text-[10px] font-bold leading-none tracking-wider text-blue-700">
                  AI 生态
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed font-medium text-emerald-950/75">
              以素养为导向的精准教学平台 · 协同共创智能开放教育生态
            </p>

            {/* GitHub 开源仓库零圆角徽章按钮 */}
            <div className="mt-5">
              <Link
                to="https://github.com/open-education/open-tiku"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-none border border-emerald-300/80 bg-white/90 px-4 py-2.5 text-xs font-bold text-slate-800 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500 hover:bg-white hover:text-emerald-800"
              >
                <svg className="size-4 fill-current" xmlns="http://w3.org" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span>GitHub 开源仓库</span>
                <ArrowUpRight className="size-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-600" />
              </Link>
            </div>

            {/* 举报联系信息条 */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-emerald-300/60 pt-4 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <Phone className="size-3.5 text-emerald-700/70" />
                <span>举报电话：暂无</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="size-3.5 text-emerald-700" />
                <span>举报邮箱：</span>
                <a href="mailto:z@oef.org.cn" className="font-semibold text-emerald-950 transition-colors hover:text-emerald-700">
                  z@oef.org.cn
                </a>
              </div>
            </div>
          </div>

          {/* 右侧 7 栏：四列导航分组 */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
            {links.map(({ title, accentColor, items }) => (
              <div key={title}>
                <div className="mb-4 flex items-center gap-2">
                  <span className={`inline-block size-2 ${accentColor}`} />
                  <h3 className="text-sm font-extrabold tracking-wide text-emerald-950">{title}</h3>
                </div>
                {items.length > 0 ? (
                  <ul className="space-y-2.5">
                    {items.map(({ title: itemTitle, href, target }) => (
                      <li key={itemTitle}>
                        <Link
                          to={href}
                          target={target}
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-xs font-medium text-slate-700 transition-colors hover:text-emerald-800"
                        >
                          <span>{itemTitle}</span>
                          {target === '_blank' && (
                            <ArrowUpRight className="size-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="inline-block border border-emerald-300/70 bg-white/80 px-2 py-1 text-[11px] font-medium text-slate-500">
                    整理建设中
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 底部版权与备案栏 */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-emerald-300/60 pt-6 text-xs text-slate-600 sm:flex-row sm:items-center">
          <div className="font-medium text-emerald-950/80">&copy; {showEdition()} 开放题库. All Rights Reserved.</div>

          <div className="flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 text-emerald-700" />
            <span>ICP备案号：</span>
            <a
              href="https://miit.gov.cn"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-emerald-950/80 transition-colors hover:text-emerald-700"
            >
              桂ICP备2026001793号-1
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
