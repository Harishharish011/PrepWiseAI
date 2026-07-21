import { useQuery } from '@tanstack/react-query'
import analyticsService from '@/services/analytics.service'

export function useAnalytics() {
  return useQuery({
    queryKey: ['analytics'],
    queryFn: analyticsService.getAnalytics,
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  })
}
