import { useQuery } from '@tanstack/react-query'
import reportService from '@/services/report.service'

export function useReport(id: string | null) {
  return useQuery({
    queryKey: ['report', id],
    queryFn: () => reportService.getReport(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

export function useReportByInterview(interviewId: string | null) {
  return useQuery({
    queryKey: ['report', 'interview', interviewId],
    queryFn: () => reportService.getReportByInterview(interviewId!),
    enabled: !!interviewId,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}
