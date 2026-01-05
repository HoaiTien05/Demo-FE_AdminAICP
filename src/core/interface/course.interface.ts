import { GetListParams } from './common.interface';

export interface SearchCourseByParams extends GetListParams {
  status: boolean | null;
  domains: string[] | null;
}

export interface CourseItem {
  id: string;
  overview: string;
  title: string;
  description: string;
  applicableObjects: string;
  courseInformation: string;
  contactInformation: string;
  url: string;
  linkImage: string;
  provider: string;
  isActive: boolean;
}

export interface CreateCourse {
  title: string;
  description: string;
  courseType: string;
  durationHours: number;
  domain: string;
  applicableObjects: string;
  thumbnailImage: string;
  competencyAspects: string[];
  sfiaLevels: string[];
  overview?: string;
  courseInformation?: string;
  contactInformation?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta?: {
    itemCount: number;
    page: number;
    take: number;
    pageCount: number;
  };
}
