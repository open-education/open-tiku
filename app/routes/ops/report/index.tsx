import { SimpleAlert } from '@/components/common/alert';
import { ImageZoom } from '@/components/common/image';
import { ListSelect } from '@/components/common/list';
import { Loading } from '@/components/common/load';
import { SimplePagination } from '@/components/common/page';
import { SimpleTooltip } from '@/components/common/tooltip';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { useDelayedLoading } from '@/hooks/use-delayed-loading';
import { ReportStatus, ReportType } from '@/type/enum';
import type { ReportApproveReq, ReportListReq } from '@/type/report';
import { useReportList } from '@/util/fetcher';
import { httpClient } from '@/util/http';
import { ArrayUtil } from '@/util/object';
import { StringConst } from '@/util/string';
import { useState } from 'react';
import { toast } from 'sonner';
import type { Route } from './+types/index';

export function meta({}: Route.MetaArgs) {
  return [
    { title: '我的工作台 · 网站投诉' },
    {
      name: 'description',
      content: '题目试卷投诉',
    },
  ];
}

export default function Index() {
  const [pageNo, setPageNo] = useState<number>(1);

  const req: ReportListReq = {
    pageNo,
    pageSize: StringConst.pageSize,
  };
  const {
    data: listResp = {
      list: [],
      total: 0,
      pageNo,
      pageSize: StringConst.pageSize,
    },
    isLoading: listRespLoading,
    error: listRespErr,
    mutate: listRespMutate,
  } = useReportList(req);

  // 审核题目
  const [openConfirmApprove, setOpenConfirmApprove] = useState<boolean>(false);
  const [confirmApproving, setConfirmApproving] = useState<boolean>(false);

  const [approveReq, setApproveReq] = useState<ReportApproveReq>({
    id: 0,
    status: ReportStatus.Pending,
    rejectReason: '',
    remark: '',
  });
  const updateApproveReq = (key: keyof ReportApproveReq, value: number | string) => {
    setApproveReq((prev) => ({ ...prev, [key]: value }));
  };

  const handleApprove = () => {
    setConfirmApproving(true);

    httpClient
      .post('/edit/report/status', approveReq)
      .then((_) => {
        listRespMutate().then((_) => {});
        setOpenConfirmApprove(false);
      })
      .catch((err) => {
        toast.error(<div className="text-red-700">审核操作出错: {err.message}</div>);
      })
      .finally(() => {
        setConfirmApproving(false);
        setOpenConfirmApprove(false);
      });
  };

  const showLoading = useDelayedLoading(listRespLoading);

  return (
    <div className="space-y-3">
      {showLoading && <Loading />}
      {listRespErr && <SimpleAlert title="投诉列表获取失败" message={listRespErr.message} />}

      <div className="bg-card p-3">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-sm">投诉目标</TableHead>
              <TableHead className="text-sm">检查标准</TableHead>
              <TableHead className="text-sm">投诉内容</TableHead>
              <TableHead className="text-sm">原始链接</TableHead>
              <TableHead className="text-sm">佐证图片</TableHead>
              <TableHead className="text-sm">创建更新时间</TableHead>
              <TableHead className="text-sm">审核信息</TableHead>
              <TableHead className="text-sm">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {listResp.list.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">
                  {item.reportType === ReportType.Question ? (
                    <div className="flex gap-3 items-center">
                      <div>题目ID: {item.reportId}</div>
                      <div>
                        <a href={`/question/info?id=${item.reportId}`} target="_blank">
                          <Button size="sm" variant="outline">
                            详情
                          </Button>
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div>试卷</div>
                  )}
                </TableCell>
                <TableCell>
                  <SimpleTooltip tip={item.label} content={item.description} />
                </TableCell>
                <TableCell>
                  <SimpleTooltip tip={item.content} />
                </TableCell>
                <TableCell>
                  <SimpleTooltip tip={item.sourceUrl} />
                </TableCell>
                <TableCell>
                  <div className="grid grid-cols-4 gap-4 items-center mt-3">
                    {item.fileList.map((file) => {
                      return (
                        <div key={file.id} className="col-span-1">
                          <ImageZoom imageName={file.url} className="h-20 object-contain" />
                        </div>
                      );
                    })}
                  </div>
                </TableCell>
                <TableCell>
                  <SimpleTooltip tip={`创建时间: ${item.createdAt}`} content={`更新时间: ${item.updatedAt}`} />
                </TableCell>
                <TableCell>
                  {item.status === ReportStatus.Pending ? (
                    '待审核'
                  ) : (
                    <SimpleTooltip
                      tip={ArrayUtil.getOptionLabel(StringConst.reportStatusList, item.status, '')}
                      content={
                        <div>
                          <div>审核人: {item.approveName}</div>
                          <div>审核时间: {item.approveAt}</div>
                          <div>拒绝原因: {item.rejectReason}</div>
                          <div>备注: {item.remark}</div>
                        </div>
                      }
                    />
                  )}
                </TableCell>
                <TableCell>
                  {item.status === ReportStatus.Pending && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        // 每次点击都初始化审核更新对象
                        setApproveReq({
                          id: item.id,
                          status: ReportStatus.Pending,
                          rejectReason: '',
                          remark: '',
                        });
                        setOpenConfirmApprove(true);
                      }}
                    >
                      审核
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Dialog open={openConfirmApprove} onOpenChange={setOpenConfirmApprove}>
          <DialogContent className="w-150! max-w-[95vw]! flex flex-col">
            <DialogHeader>
              <DialogTitle className="text-sm font-bold">投诉审核</DialogTitle>
              <DialogDescription>请确认投诉没有包含违规, 涉黄, 侵权和法律法规不允许传播的信息等内容</DialogDescription>
            </DialogHeader>

            <Separator />

            <div className="flex-1 overflow-y-auto px-4 space-y-3">
              <div className="grid grid-cols-[100px_1fr] gap-4 items-center">
                <span className="text-xs font-semibold text-right">审核状态:</span>
                <ListSelect
                  options={StringConst.reportStatusList}
                  defaultValue={approveReq.status}
                  onSelect={(val) => updateApproveReq('status', val)}
                />

                <span className="text-xs font-semibold text-right">拒绝理由:</span>
                <Textarea
                  value={approveReq.rejectReason}
                  onChange={(e) => updateApproveReq('rejectReason', e.target.value)}
                  placeholder="拒绝时需要说明拒绝原因"
                />

                <span className="text-xs font-semibold text-right">备注:</span>
                <Textarea value={approveReq.remark} onChange={(e) => updateApproveReq('remark', e.target.value)} placeholder="备注信息" />
              </div>
            </div>

            <Separator />

            <DialogFooter>
              <DialogClose render={<Button variant="outline">关闭</Button>} />
              <Button onClick={handleApprove} disabled={confirmApproving}>
                {confirmApproving ? '审核中' : '审核'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* 分页 */}
      {listResp.total > 0 && (
        <div className="py-3 bg-card">
          <SimplePagination
            pageNo={listResp.pageNo}
            pageSize={listResp.pageSize}
            total={listResp.total}
            onPageChange={(pageNo) => {
              setPageNo(pageNo);
            }}
          />
        </div>
      )}
    </div>
  );
}
