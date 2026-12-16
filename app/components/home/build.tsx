import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { ArrowUpRight, Award, Building2, Mail, ShieldCheck, Sparkles } from 'lucide-react';

const partnerSchools = ['北海市第一中学', '南宁市第三中学', '长沙市雅礼中学', '深圳实验学校', '广州市第二中学', '成都七中育才'];

export default function Build() {
  return (
    <section className="relative overflow-hidden border-t border-emerald-200/60 bg-linear-to-b from-white via-emerald-50/45 to-teal-100/65 py-22 lg:py-28">
      {/* 与前几屏一脉相承的大尺度斜切几何光面：无格子线、通透自然 */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-130 w-130 -skew-x-12 bg-linear-to-bl from-emerald-100/65 via-teal-50/35 to-transparent" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-130 w-140 -skew-x-12 bg-linear-to-tr from-blue-100/50 via-cyan-50/30 to-transparent" />

      {/* 全幅宽屏容器：与前几屏左右边缘严格垂直对齐 */}
      <div className="relative mx-auto w-full max-w-480 px-6 sm:px-10 lg:px-14">
        {/* 区块标题 */}
        <div className="mb-14 text-center">
          <div className="mb-3 inline-flex items-center gap-2 border border-emerald-200/80 bg-white/90 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-800 shadow-2xs">
            <span className="inline-block h-2 w-2 bg-emerald-600" />
            <span>开放共创联盟</span>
          </div>
          <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">共建共享，让优质教育资源流动起来</h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600 sm:text-base">
            已有 <span className="font-mono font-bold text-emerald-700">32</span> 所学校、
            <span className="font-mono font-bold text-blue-600">156</span> 位教师加入共建，贡献{' '}
            <span className="font-mono font-bold text-amber-600">2,847</span> 道优质题目
          </p>
        </div>

        {/* 合作学校展示带：零圆角学校名牌墙，温润边框 + 悬停微浮 */}
        <div className="mb-12">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <span className="flex size-6 items-center justify-center bg-emerald-600 text-white">
                <Building2 className="size-3.5" />
              </span>
              <span>首批共建合作学校</span>
            </div>
            <span className="text-xs font-medium text-slate-400">排名不分先后</span>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {partnerSchools.map((school, i) => (
              <div
                key={i}
                className="group relative flex items-center justify-center overflow-hidden rounded-none border border-slate-200/70 bg-white/95 px-4 py-4.5 text-center shadow-[0_4px_16px_rgba(15,23,42,0.03)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/80 hover:shadow-[0_10px_24px_rgba(16,185,129,0.08)]"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-transparent transition-colors duration-200 group-hover:bg-linear-to-r group-hover:from-emerald-500 group-hover:to-teal-400" />
                <span className="text-xs font-bold tracking-wide text-slate-700 transition-colors group-hover:text-emerald-900 sm:text-[13px]">
                  {school}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 底部行动召唤横幅（CTA Banner）：明亮翡翠青绿渐变（不用黑色），与第一屏 Hero 首尾呼应 */}
        <div className="relative overflow-hidden rounded-none border border-emerald-400/40 bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 p-8 text-white shadow-[0_16px_40px_rgba(16,185,129,0.18)] sm:p-10 lg:px-14 lg:py-12">
          {/* 横幅内部大尺度斜切亮光装饰 */}
          <div className="pointer-events-none absolute -top-16 -right-12 h-80 w-96 -skew-x-12 bg-white/10" />
          <div className="pointer-events-none absolute -bottom-16 right-64 h-80 w-40 -skew-x-12 bg-white/5" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-1.5 border border-white/30 bg-white/15 px-3 py-1 text-xs font-semibold tracking-wider text-white backdrop-blur-xs">
                <Award className="size-3.5 text-amber-200" />
                <span>名师共创激励计划</span>
              </div>
              <h3 className="mb-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">加入共建计划</h3>
              <p className="text-sm leading-[1.8] text-emerald-50 sm:text-base">上传题目获得下载/组卷次数 · 优秀贡献者可获骨干徽章与专家资格</p>
            </div>

            <Dialog>
              <DialogTrigger
                render={
                  <Button
                    size="lg"
                    className="h-13 shrink-0 cursor-pointer rounded-none border-0 bg-white px-8 text-sm font-extrabold tracking-wide text-emerald-900 shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50 sm:text-base"
                  >
                    <Sparkles className="mr-2 size-4 text-emerald-600" />
                    <span>加入教师角色</span>
                    <ArrowUpRight className="ml-1.5 size-4 text-emerald-700" />
                  </Button>
                }
              />

              {/* 零圆角申请弹窗：优化排版层次，邮件模板信息卡片化更易复制 */}
              <DialogContent className="w-200! max-w-[92vw]! rounded-none border-slate-200 p-0 shadow-2xl">
                <div className="h-1 w-full bg-linear-to-r from-emerald-500 via-teal-500 to-blue-500" />

                <DialogHeader className="px-6 pt-6 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center bg-emerald-600 text-white">
                      <ShieldCheck className="size-4" />
                    </span>
                    <DialogTitle className="text-lg font-extrabold text-slate-900">申请加入教师角色</DialogTitle>
                  </div>
                  <DialogDescription className="text-xs text-slate-500 sm:text-sm">教师角色权限目前只能通过网站管理员手动添加</DialogDescription>
                </DialogHeader>

                <Separator className="bg-slate-100" />

                <div className="no-scrollbar max-h-[55vh] space-y-5 overflow-y-auto px-6 py-4 text-sm leading-relaxed text-slate-600">
                  <div className="border-l-4 border-emerald-500 bg-emerald-50/60 px-4 py-3 font-semibold text-emerald-950">
                    欢迎申请成为「教师用户」—— 我们最珍视的伙伴
                  </div>

                  <div className="space-y-3.5">
                    <p>亲爱的伙伴：你终于迈出了这一步——申请成为教师用户，我们真的无比欣喜！教师，是我们平台最高权限的角色，你将承担：</p>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      <div className="border border-slate-200/80 bg-slate-50/70 p-3">
                        <div className="mb-1 text-xs font-bold text-emerald-700">01 · 内容把关</div>
                        <div className="text-xs text-slate-600">审核题目与试卷，为学习者筛选精华</div>
                      </div>
                      <div className="border border-slate-200/80 bg-slate-50/70 p-3">
                        <div className="mb-1 text-xs font-bold text-blue-700">02 · 班级教学</div>
                        <div className="text-xs text-slate-600">创建并管理班级，上传学生账户开展教学</div>
                      </div>
                      <div className="border border-slate-200/80 bg-slate-50/70 p-3">
                        <div className="mb-1 text-xs font-bold text-amber-700">03 · 学情指导</div>
                        <div className="text-xs text-slate-600">跟踪学生学情数据，给予针对性指导</div>
                      </div>
                    </div>

                    <p>
                      我们愿意把最大的自主权交给你，因为信任你的专业与热忱。但同时，我们也必须坦诚相告：权限越大，责任越重。你审核的每一道题、每一份试卷，都会影响成百上千的学习者。
                    </p>

                    <p>
                      我们深深担忧——若内容出现违法违规、低俗或不符当地法规的偏差，不仅会伤害学生，也会给平台带来难以承受的风险。然而，我们更清楚，没有你们，平台的题库会枯竭，审核会瘫痪，班级服务将形同虚设。我们的日常运营，迫切需要你的智慧与付出。
                    </p>
                  </div>

                  <div className="border border-blue-200/80 bg-blue-50/60 px-4 py-3 text-xs font-semibold text-blue-800 sm:text-sm">
                    ✓ 我已阅读并理解教师用户权限与责任，愿意遵守平台内容规范。
                  </div>

                  {/* 邮件模板规范框 */}
                  <div className="space-y-2.5 border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm">
                    <div className="flex items-center gap-1.5 font-bold text-slate-800">
                      <Mail className="size-4 text-emerald-600" />
                      <span>发送申请邮件模板</span>
                    </div>
                    <div className="space-y-1.5 text-slate-600">
                      <div>
                        <span className="font-semibold text-slate-800">邮件标题：</span>
                        [账号来源选择 GitHub | QQ]-[昵称]-申请教师用户权限，例如：
                        <span className="ml-1 bg-white px-2 py-0.5 font-mono text-xs font-semibold text-emerald-700 border border-slate-200">
                          QQ-Sui-申请教师用户权限
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-800">邮件内容：</span>
                        我已阅读并理解教师用户权限与责任，愿意遵守平台内容规范。
                      </div>
                      <div>
                        <span className="font-semibold text-slate-800">管理员邮箱：</span>
                        <span className="font-mono font-bold text-blue-600">z@oef.org.cn</span>
                        （收到邮件后我们会尽快做出判断并给你反馈）
                      </div>
                    </div>
                  </div>
                </div>

                <Separator className="bg-slate-100" />

                <DialogFooter className="bg-slate-50/60 px-6 py-4">
                  <DialogClose
                    render={<Button className="cursor-pointer rounded-none bg-emerald-600 px-6 text-white hover:bg-emerald-700">关闭</Button>}
                  />
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </section>
  );
}
