import { useQuery } from '@tanstack/react-query';

import { QUERY_KEY } from '../constants';
import { getAspects } from '../services';

export const useGetAspects = () => {
  return useQuery({
    queryKey: [QUERY_KEY.ASPECT],
    queryFn: async () => {
      const res = await getAspects();
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });
};
