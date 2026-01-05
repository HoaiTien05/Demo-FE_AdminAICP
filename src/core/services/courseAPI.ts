import axios from 'axios';

import { API_URL } from '../constants';
import { CreateCourse, SearchCourseByParams } from '../interface/course.interface';

export const searchCourseAPI = async (params: SearchCourseByParams) =>
  await axios.get(API_URL.COURSES_PAGING, {
    params,
    paramsSerializer: {
      indexes: null,
    },
  });

export const getCourseDeatailByIdAPI = (courseId: string) =>
  axios.get(`${API_URL.COURSES}/${courseId}`);

export const createCourse = (formData: FormData) => axios.post(API_URL.COURSES, formData);
