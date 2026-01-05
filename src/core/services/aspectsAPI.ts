import axios from 'axios';

import { API_URL } from '../constants';

export const getAspects = () => axios.get(API_URL.ASPECTS);
