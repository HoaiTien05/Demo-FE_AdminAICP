import { lazy } from 'react';

const PrivateLayout = lazy(() => import('@app/core/components/templates/PrivateLayout'));
const NotFound = lazy(() => import('@app/pages/NotFound'));
const Forbidden = lazy(() => import('@app/pages/Forbidden'));

import { ProfileLayout, AuthLayout, AdminLayout } from '@app/core/components/templates';
import { NAVIGATE_URL } from '@app/core/constants';
import {
  Mentor,
  Developing,
  PasswordChangeForm,
  Profile,
  UserManagement,
  CourseManagement,
  Dashboard,
} from '@app/pages';
import CreateCourse from '@app/pages/Course/components/CreateCourse';

const CourseDetailView = lazy(() => import('@app/pages/Course/components/CourseDetailView'));

const routes = [
  {
    element: <PrivateLayout />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            element: <ProfileLayout />,
            children: [
              {
                path: NAVIGATE_URL.PROFILE,
                element: <Profile />,
              },
              {
                path: NAVIGATE_URL.CHANGE_PASSWORD,
                element: <PasswordChangeForm />,
              },
            ],
          },
        ],
      },
      {
        path: '404',
        element: <NotFound />,
      },
      {
        path: '403',
        element: <Forbidden />,
      },
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: NAVIGATE_URL.DASHBOARD, element: <Dashboard /> },
          { path: NAVIGATE_URL.USER, element: <UserManagement /> },
          { path: NAVIGATE_URL.MENTOR, element: <Mentor /> },
          { path: NAVIGATE_URL.COMPANY, element: <Developing /> },
          { path: NAVIGATE_URL.EXAM_SET, element: <Developing /> },
          { path: NAVIGATE_URL.INTERVIEWER_LIST, element: <Developing /> },
          { path: NAVIGATE_URL.MY_CALENDER, element: <Developing /> },
          { path: NAVIGATE_URL.QUESTION_BANK, element: <Developing /> },
          {
            path: NAVIGATE_URL.COURSE,
            children: [
              {
                index: true,
                element: <CourseManagement />,
              },
              {
                path: NAVIGATE_URL.COURSE_DETAIL,
                element: <CourseDetailView />,
              },
              {
                path: NAVIGATE_URL.CREATE_COURSE,
                element: <CreateCourse />,
              },
            ],
          },
        ],
      },
    ],
  },
];

export default routes;
