import { useQuery } from '@tanstack/react-query';

import { getTodos } from '@/lib/api/api';
import { todoKeys } from '@/queryKeys';

export const useTodosQuery = () => {
  return useQuery({
    queryKey: todoKeys.list(),
    queryFn: getTodos,
  });
};