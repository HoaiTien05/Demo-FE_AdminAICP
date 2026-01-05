import { useMutation, useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';

import { QUERY_KEY } from '@app/core/constants';
import {
  SearchCourseByParams,
  PaginatedResponse,
  CourseItem,
} from '@app/core/interface/course.interface';
import {
  createCourse,
  getCourseDeatailByIdAPI,
  NotificationTypeEnum,
  openNotificationWithIcon,
  searchCourseAPI,
} from '@app/core/services';

export const useSearchCourse = (params: SearchCourseByParams) =>
  useQuery<PaginatedResponse<CourseItem>>({
    queryKey: [
      QUERY_KEY.COURSE,
      params.search,
      params.status,
      params.page,
      params.take,
      params.order,
      params.orderBy,
      params.domains,
    ],
    queryFn: async () => {
      const { data } = await searchCourseAPI(params);
      return data;
    },
    enabled: false,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    cacheTime: 0,
  });

export const useGetCourseDetailById = (courseId: string): UseQueryResult<CourseItem> => {
  return useQuery({
    queryKey: [QUERY_KEY.COURSE],
    queryFn: async () => {
      const { data } = await getCourseDeatailByIdAPI(courseId);
      return data.data;
    },
    enabled: !!courseId,
  });
};

export const useCreateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (formData: FormData) => {
      const { data } = await createCourse(formData);
      return data;
    },
    {
      onSuccess: ({ message }) => {
        openNotificationWithIcon(NotificationTypeEnum.SUCCESS, message);
        queryClient.invalidateQueries(['courses']);
      },
      onError: ({ response }) => {
        openNotificationWithIcon(NotificationTypeEnum.ERROR, response.data.message);
      },
    },
  );
};
