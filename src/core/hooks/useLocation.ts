import { useQuery } from '@tanstack/react-query';

import { QUERY_KEY } from '@app/core/constants';
import { fetchProvinces } from '@app/core/services/locationAPI';

export const useGetProvince = () => {
  return useQuery({
    queryKey: [QUERY_KEY.PROVINCE],
    queryFn: fetchProvinces,
  });
};
