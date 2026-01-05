import axios from 'axios';

import { API_URL } from '@app/core/constants';
import { Domain } from '@app/core/interface';

export const getDomainNamesAPI = async (): Promise<Domain[]> => {
  const response = await axios.get(API_URL.DOMAIN_NAMES);
  return response.data.data;
};
