declare class ReportService {
    getReport(id: string, userId: string): Promise<import("../interfaces").IReport>;
    getReportByInterview(interviewId: string, userId: string): Promise<import("../interfaces").IReport>;
}
declare const _default: ReportService;
export default _default;
//# sourceMappingURL=ReportService.d.ts.map