import { PublicLayout, AuthLayout, ProfileLayout } from '@app/core/components/templates';
import { SignIn, ForgotPassword, UpdatePassword } from '@app/pages';
import MentorActivation from '@app/pages/MentorActivation';
import Profile from '@app/pages/Profile/Profile';

const routes = [
  {
    element: <PublicLayout />,
    children: [
      {
        path: 'login',
        element: <SignIn />,
      },
      {
        path: 'forgot-password',
        element: <ForgotPassword />,
      },
      {
        path: 'reset-password',
        element: <UpdatePassword />,
      },
      // {
      //   path: 'mentor-activation/:token',
      //   element: <MentorActivation />,
      // },
    ],
  },
];

export default routes;
