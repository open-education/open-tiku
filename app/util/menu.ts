import { UserRoleType } from '@/type/enum';
import type { OpsMenu } from '@/type/menu';
import type { UserInfoResp } from '@/type/user';
import {
  ChartColumnIcon,
  CircleCheckBig,
  House,
  LayoutDashboard,
  NotebookPen,
  Radar,
  School,
  Settings,
  Settings2,
  Trophy,
  Users,
  Wand,
} from 'lucide-react';

// 左侧菜单内容
// 权限配置注意, 会优先直接放行 父路径
export const menuItems: OpsMenu[] = [
  {
    key: 'student-dashboard',
    title: '我的工作台',
    url: '/student',
    icon: House,
    login: true,
    role: UserRoleType.Student,
  },
  {
    key: 'student-homework',
    title: '我的作业',
    url: '/student/homework',
    icon: NotebookPen,
    login: true,
    role: UserRoleType.Student,
  },
  {
    key: 'ops-my-dashboard',
    title: '我的工作台',
    url: '/ops',
    icon: LayoutDashboard,
    login: true,
    role: UserRoleType.Normal,
  },
  {
    key: 'ops-my-custom',
    title: '我的个性化',
    url: '',
    icon: Settings2,
    login: true,
    role: UserRoleType.Normal,
    items: [{ key: 'ops-my-custom-default', title: '默认菜单', url: '/ops/my/custom', login: true, role: UserRoleType.Normal }],
  },
  {
    key: 'ops-my-paper',
    title: '智能组卷',
    url: '',
    icon: Wand,
    login: true,
    role: UserRoleType.Normal,
    items: [
      {
        key: 'ops-my-paper-select',
        title: '选题组卷',
        url: '/ops/paper',
        login: true,
        role: UserRoleType.Normal,
      },
      {
        key: 'ops-my-paper-level',
        title: '分层组卷',
        url: '/ops/paper/level',
        login: true,
        role: UserRoleType.Normal,
      },
    ],
  },
  {
    key: 'ops-my-trophy',
    title: '我的贡献',
    url: '',
    icon: Trophy,
    login: true,
    role: UserRoleType.Normal,
    items: [
      {
        key: 'ops-my-trophy-question-list',
        title: '我的题目',
        url: '/ops/my/question',
        login: true,
        role: UserRoleType.Normal,
      },
      {
        key: 'ops-my-trophy-question-add',
        title: '添加母题',
        url: '/ops/my/question/add',
        login: true,
        role: UserRoleType.Normal,
      },
      {
        key: 'ops-my-trophy-question-upload',
        title: '上传题目',
        url: '/ops/my/question/upload',
        login: true,
        role: UserRoleType.Normal,
      },
      {
        key: 'ops-my-trophy-question-task',
        title: '我的任务',
        url: '/ops/my/question/task',
        login: true,
        role: UserRoleType.Normal,
      },
      {
        key: 'ops-my-trophy-paper',
        title: '我的试卷',
        url: '/ops/my/paper',
        login: true,
        role: UserRoleType.Normal,
      },
      {
        key: 'ops-my-trophy-paper-upload',
        title: '上传试卷',
        url: '/ops/my/paper/upload',
        login: true,
        role: UserRoleType.Normal,
      },
    ],
  },
  {
    key: 'ops-my-class',
    title: '我的班级',
    url: '',
    icon: School,
    login: true,
    role: UserRoleType.Teacher,
    items: [{ key: 'ops-my-class-list', title: '我的班级', url: '/ops/class', login: true, role: UserRoleType.Teacher }],
  },
  {
    key: 'ops-my-analyze',
    title: '我的学情',
    url: '/ops/my/analyze',
    icon: ChartColumnIcon,
    login: true,
    role: UserRoleType.Teacher,
  },
  {
    key: 'ops-my-review',
    title: '我的审核',
    url: '',
    icon: CircleCheckBig,
    login: true,
    role: UserRoleType.Teacher,
    items: [
      { key: 'ops-my-review-question', title: '题目', url: '/ops/review/question', login: true, role: UserRoleType.Teacher },
      { key: 'ops-my-review-paper', title: '试卷', url: '/ops/review/paper', login: true, role: UserRoleType.Teacher },
    ],
  },
  {
    key: 'ops-system-setting',
    title: '系统设置',
    url: '',
    icon: Settings,
    login: true,
    role: UserRoleType.Teacher,
    items: [
      { key: 'ops-system-setting-menu', title: '默认菜单', url: '/ops/setting', login: true, role: UserRoleType.Teacher },
      { key: 'ops-system-setting-textbook', title: '知识点/章节', url: '/ops/setting/textbook', login: true, role: UserRoleType.Teacher },
      { key: 'ops-system-setting-ck', title: '挂载题型', url: '/ops/setting/ck', login: true, role: UserRoleType.Teacher },
      { key: 'ops-system-setting-dict', title: '通用字典', url: '/ops/setting/dict', login: true, role: UserRoleType.Teacher },
    ],
  },
  {
    key: 'ops-system-user',
    title: '用户',
    url: '',
    icon: Users,
    login: true,
    role: UserRoleType.Teacher,
    items: [
      { key: 'ops-system-user-list', title: '第三方账户列表', url: '/ops/user/account', login: true, role: UserRoleType.Teacher },
      { key: 'ops-system-user-session', title: '用户 Session 列表', url: '/ops/user/session', login: true, role: UserRoleType.Teacher },
    ],
  },
  {
    key: 'ops-system-report',
    title: '网站舆情',
    url: '',
    icon: Radar,
    login: true,
    role: UserRoleType.Teacher,
    items: [{ key: 'ops-system-report-list', title: '投诉', url: '/ops/report', login: true, role: UserRoleType.Teacher }],
  },
];

// key 为终端路由, value 中 title 为 title/subTitle 用户面包屑, login 是否需要登录 role 访问该路由的角色
export const getMenuMap = () => {
  const map: Record<string, { key: string; title: string; login: boolean; role: UserRoleType }> = {};

  for (const menu of menuItems) {
    if (menu.items && menu.items.length > 0) {
      for (const sub of menu.items) {
        map[sub.url] = {
          key: sub.key,
          title: `${menu.title} > ${sub.title}`,
          login: sub.login,
          role: sub.role,
        };
      }
    } else {
      map[menu.url] = {
        key: menu.key,
        title: menu.title,
        login: menu.login,
        role: menu.role,
      };
    }
  }

  // 未配置导航栏的特殊菜单, 比如编辑路由
  map['/ops/my/question/edit'] = {
    key: 'ops-my-trophy-question-edit',
    title: '编辑题目或添加变式题',
    login: true,
    role: UserRoleType.Normal,
  };
  map['/ops/my/paper/edit'] = {
    key: 'ops-my-trophy-paper-edit',
    title: '编辑试卷',
    login: true,
    role: UserRoleType.Normal,
  };
  map['/student/homework/exam'] = {
    key: 'ops-student-homework-edit',
    title: '任务作答',
    login: true,
    role: UserRoleType.Student,
  };
  map['/question/info'] = {
    key: 'question-info',
    title: '题目详情',
    login: false,
    role: UserRoleType.None,
  };
  map['/question/similar'] = {
    key: 'question-similar',
    title: '变式题列表',
    login: false,
    role: UserRoleType.None,
  };

  return map;
};

// 辅助函数：统一判断单个菜单项（父级或子级）是否有权展示
export const checkAccess = (
  user: UserInfoResp | null,
  item: {
    login: boolean;
    role: UserRoleType;
  } | null,
): boolean => {
  if (!item) return false;

  // 不需要登录的菜单直接放行
  if (!item.login) return true;

  // 需要登录但当前未登录，拦截
  if (!user) return false;

  // 教师角色拥有所有“非学生”角色的权限
  if (user.role === UserRoleType.Teacher) {
    return item.role !== UserRoleType.Student;
  }

  // 其他角色（Student、Normal 等）精确匹配菜单要求的角色
  return user.role === item.role;
};

// 根据登录用户信息过滤菜单权限
export const filterMenuItems = (user: UserInfoResp | null) => {
  const result: OpsMenu[] = [];

  for (const menu of menuItems) {
    if (menu.items && menu.items.length > 0) {
      const validSubItems = menu.items.filter((sub) => checkAccess(user, sub));

      // 存在有效子菜单时才保留父菜单，浅拷贝避免修改 menuItems 原数据
      if (validSubItems.length > 0) {
        result.push({
          ...menu,
          items: validSubItems,
        });
      }
    } else if (checkAccess(user, menu)) {
      result.push(menu);
    }
  }

  return result;
};
