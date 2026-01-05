import { useQuery } from '@tanstack/react-query';

import { QUERY_KEY } from '@app/core/constants';
import { Domain } from '@app/core/interface/domain.interface';
import { getDomainNamesAPI } from '@app/core/services';

export const useGetDomainNames = () => {
  return useQuery(
    [QUERY_KEY.DOMAIN],
    async (): Promise<Domain[]> => {
      return await getDomainNamesAPI();
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
    },
  );
};
