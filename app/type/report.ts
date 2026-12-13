import type { FileInfo } from '@/type/paper';

export interface ReportAddReq {
  id?: number;
  reportType: number;
  reportId: number;
  code: string;
  label: string;
  description: string;
  content: string;
  sourceUrl: string;
  fileList: FileInfo[];
}

export interface ReportListReq {
  status?: number;
  pageNo: number;
  pageSize: number;
}

export interface ReportResp {
  id: number;
  reportType: number;
  reportId: number;
  code: string;
  label: string;
  description: string;
  content: string;
  sourceUrl: string;
  fileList: FileInfo[];
  status: number;
  approveName: string;
  rejectReason: string;
  approveAt: string;
  remark: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReportListResp {
  list: ReportResp[];
  total: number;
  pageNo: number;
  pageSize: number;
}

// 投诉审核
export interface ReportApproveReq {
  id: number;
  status: number; // 审核状态
  rejectReason: string; // 拒绝原因
  remark?: string; // 备注
}
