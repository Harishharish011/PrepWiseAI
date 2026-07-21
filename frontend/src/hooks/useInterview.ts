import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import interviewService from '@/services/interview.service'
import type { StartInterviewParams } from '@/services/interview.service'

export function useStartInterview() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (params: StartInterviewParams) => interviewService.startInterview(params),
    retry: false,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['interviewHistory'] })
    },
  })
}

export function useSendMessage() {
  return useMutation({
    mutationFn: ({ interviewId, content }: { interviewId: string; content: string }) =>
      interviewService.sendMessage(interviewId, content),
    retry: false,
  })
}

export function useEndInterview() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (interviewId: string) => interviewService.endInterview(interviewId),
    retry: false,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['interviewHistory'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
      queryClient.invalidateQueries({ queryKey: ['analytics'] })
    },
  })
}

export function useGetInterview(interviewId: string | null) {
  return useQuery({
    queryKey: ['interview', interviewId],
    queryFn: () => interviewService.getInterview(interviewId!),
    enabled: !!interviewId,
    staleTime: 30 * 1000,
    retry: false,
  })
}
