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
