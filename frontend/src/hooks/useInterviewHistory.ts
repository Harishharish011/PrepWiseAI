import { useQuery } from '@tanstack/react-query'
import interviewService from '@/services/interview.service'
import type { InterviewHistoryParams } from '@/services/interview.service'

export function useInterviewHistory(params: InterviewHistoryParams = {}) {
  return useQuery({
    queryKey: ['interviewHistory', params],
    queryFn: () => interviewService.getHistory(params),
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
  })
}
