import { useQuery } from '@tanstack/react-query'
import type { Profile } from '../types/profile'

export function useProfile() {
  return useQuery<Profile>({
    queryKey: ['profile'],
    queryFn: async () => {
      const res = await fetch('/data/profile.json')
      if (!res.ok) throw new Error('Failed to load profile data')
      return res.json()
    },
    staleTime: Infinity,
  })
}
