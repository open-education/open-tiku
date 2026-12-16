import Auth from '@/components/home/auth';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useUserInfo } from '@/hooks/use-user';
import { UserRoleType } from '@/type/enum';
import { getUserInfo, handleLogout } from '@/util/user';
import { cn } from 'cn';
import { BookOpen, FileText, LayoutDashboard, LogOutIcon, Menu, Sparkles, type LucideIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { NavLink, type NavLinkProps } from 'react-router';

interface SystemMenuItem {
  key: string;
  url: string;
  label: string;
  icon: LucideIcon;
  accentColor: 'blue' | 'violet';
}

const defaultSystemMenuItems: SystemMenuItem[] = [
  { key: 'question', url: '/question', label: '题库中心', icon: BookOpen, accentColor: 'blue' },
  { key: 'paper', url: '/paper', label: '试卷库', icon: FileText, accentColor: 'violet' },
];

const defaultRoleMenuMap: Record<number, Omit<SystemMenuItem, 'accentColor'>[]> = {
  [UserRoleType.Student]: [{ key: 'student', url: '/student', label: '我的工作台', icon: LayoutDashboard }],
  [UserRoleType.Teacher]: [{ key: 'ops-my', url: '/ops', label: '我的工作台', icon: LayoutDashboard }],
};

export default function Header() {
  const userInfo = useUserInfo();
  const { isLogin, username } = getUserInfo();
  const [sheetOpen, setSheetOpen] = useState(false);

  const getPcLinkClass =
    (accent: 'blue' | 'violet'): NavLinkProps['className'] =>
    ({ isActive }) => {
      const activeTheme =
        accent === 'blue' ? 'bg-blue-600 text-white shadow-[inset_0_-3px_0_0_#06b6d4]' : 'bg-violet-600 text-white shadow-[inset_0_-3px_0_0_#f59e0b]';
      const hoverTheme =
        accent === 'blue' ? 'text-slate-700 hover:bg-blue-500/12 hover:text-blue-700' : 'text-slate-700 hover:bg-violet-500/12 hover:text-violet-700';

      return cn(
        'relative flex items-center gap-2 rounded-none p-3 text-sm font-bold leading-none tracking-wide transition-all duration-200',
        isActive ? activeTheme : hoverTheme,
      );
    };

  const mobileLinkClass: NavLinkProps['className'] = ({ isActive }) =>
    cn(
      'flex w-full items-center gap-3 rounded-none border-l-3 p-3 text-sm font-bold transition-colors',
      isActive
        ? 'border-emerald-600 bg-emerald-100/80 text-emerald-950'
        : 'border-transparent text-slate-600 hover:bg-slate-100/70 hover:text-slate-900',
    );

  const roleMenuItems = useMemo(() => {
    if (!userInfo || userInfo.userId <= 0) return [];
    return defaultRoleMenuMap[userInfo.role] ?? [];
  }, [userInfo]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/90 bg-linear-to-r from-slate-100/95 via-blue-50/75 to-slate-100/95 shadow-[0_2px_12px_rgba(15,23,42,0.03)] backdrop-blur-md">
      <div className="h-0.75 w-full bg-linear-to-r from-emerald-500 via-blue-500 via-60% to-amber-500" />
      <div className="flex w-full items-center justify-between gap-3 p-3">
        <div className="flex items-center gap-6 lg:gap-8">
          <NavLink to="/" end className="group flex shrink-0 items-center gap-3">
            <div className="relative flex size-9 items-center justify-center rounded-none bg-linear-to-br from-emerald-600 via-teal-600 to-cyan-600 text-base font-black text-white shadow-[0_3px_10px_rgba(5,150,105,0.28)] transition-transform duration-200 group-hover:scale-105">
              <span>题</span>
              <span className="absolute -right-0.5 -bottom-0.5 size-2 bg-amber-400" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="bg-linear-to-r from-slate-900 to-teal-900 bg-clip-text text-base font-extrabold leading-tight tracking-tight text-transparent sm:text-lg">
                  开放题库
                </span>
                <span className="hidden border border-blue-200/90 bg-white/90 px-1.5 py-0.5 text-[10px] font-bold leading-none tracking-wider text-blue-700 sm:inline-block">
                  AI 生态
                </span>
              </div>
              <span className="mt-0.5 hidden text-[11px] font-medium leading-none text-slate-500 sm:block">协同共创 · 智能开放教育生态</span>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-1.5 md:flex">
            {defaultSystemMenuItems.map((item) => {
              const IconComp = item.icon;
              return (
                <NavLink key={item.key} to={item.url} end className={getPcLinkClass(item.accentColor)}>
                  {({ isActive }) => (
                    <>
                      <IconComp
                        className={cn(
                          'size-4 transition-colors',
                          isActive ? 'text-white' : item.accentColor === 'blue' ? 'text-blue-600' : 'text-violet-600',
                        )}
                      />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {roleMenuItems.length > 0 && (
            <nav className="hidden items-center gap-2 border-r border-slate-200/90 pr-3 lg:flex">
              {roleMenuItems.map((item) => {
                const IconComp = item.icon;
                return (
                  <NavLink
                    key={item.key}
                    to={item.url}
                    end
                    className={({ isActive }) =>
                      cn(
                        'inline-flex items-center gap-1.5 rounded-none border p-3 text-xs font-bold leading-none tracking-wide transition-all duration-200',
                        isActive
                          ? 'border-amber-500 bg-linear-to-r from-amber-500 to-orange-500 text-white shadow-[0_3px_10px_rgba(245,158,11,0.28)]'
                          : 'border-amber-300/90 bg-white/95 text-amber-800 hover:border-amber-500 hover:bg-amber-500 hover:text-white',
                      )
                    }
                  >
                    <IconComp className="size-3.5" />
                    <span>{item.label}</span>
                    <Sparkles className="size-3 opacity-80" />
                  </NavLink>
                );
              })}
            </nav>
          )}

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8.5 rounded-none border-slate-300/80 bg-white/90 text-slate-700 hover:border-emerald-500 hover:bg-white md:hidden"
                >
                  <Menu className="size-4" />
                </Button>
              }
            />
            <SheetContent side="left" className="flex w-72 flex-col rounded-none border-r border-slate-200 bg-white p-0">
              <div className="h-0.75 w-full bg-linear-to-r from-emerald-500 via-blue-500 via-60% to-amber-500" />
              <div className="flex h-full flex-col">
                <div className="flex items-center gap-3 border-b border-slate-100 bg-linear-to-r from-slate-100/80 via-blue-50/40 to-white p-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-none bg-linear-to-br from-emerald-600 to-teal-600 text-sm font-extrabold text-white">
                    {username ? username.charAt(0).toUpperCase() : '访'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-slate-900">{username || '未登录访客'}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{isLogin ? '欢迎回到开放题库' : '登录解锁完整教研功能'}</p>
                  </div>
                </div>

                <nav className="flex-1 space-y-4 overflow-y-auto p-3">
                  <div className="space-y-1">
                    <p className="mb-1.5 px-3 text-[11px] font-bold tracking-wider text-slate-400">平台导航</p>
                    <NavLink to="/" end onClick={() => setSheetOpen(false)} className={mobileLinkClass}>
                      <span>返回首页</span>
                    </NavLink>
                    {defaultSystemMenuItems.map((item) => {
                      const IconComp = item.icon;
                      return (
                        <NavLink key={item.key} to={item.url} end onClick={() => setSheetOpen(false)} className={mobileLinkClass}>
                          <IconComp className={cn('size-4', item.accentColor === 'blue' ? 'text-blue-600' : 'text-violet-600')} />
                          <span>{item.label}</span>
                        </NavLink>
                      );
                    })}
                  </div>

                  {roleMenuItems.length > 0 && (
                    <div className="space-y-1 border-t border-slate-100 pt-3">
                      <p className="mb-1.5 px-3 text-[11px] font-bold tracking-wider text-slate-400">专属工作台</p>
                      {roleMenuItems.map((item) => {
                        const IconComp = item.icon;
                        return (
                          <NavLink key={item.key} to={item.url} end onClick={() => setSheetOpen(false)} className={mobileLinkClass}>
                            <IconComp className="size-4 text-amber-600" />
                            <span>{item.label}</span>
                          </NavLink>
                        );
                      })}
                    </div>
                  )}
                </nav>

                {isLogin && (
                  <div className="border-t border-slate-100 bg-slate-50/50 p-3">
                    <button
                      onClick={() => {
                        setSheetOpen(false);
                        handleLogout();
                      }}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-none border border-rose-200 bg-white p-3 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-600 hover:text-white"
                    >
                      <LogOutIcon className="size-3.5" />
                      <span>退出当前登录</span>
                    </button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>

          <Auth />
        </div>
      </div>
    </header>
  );
}
