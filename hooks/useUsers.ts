import { useQuery } from '@tanstack/react-query';
import { getUsers } from '@/services/users.service';

export function useUsers(page: number, limit: number) {
  return useQuery({
    queryKey: ['users', page, limit],
    queryFn: () => getUsers(page, limit),
    keepPreviousData: true, 
    staleTime: 1000 * 60 * 2, 
  });
}
