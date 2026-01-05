import { createBrowserRouter, Outlet } from 'react-router-dom';

import privateRoutes from '@app/core/routes/private';
import publicRoutes from '@app/core/routes/public';
import { NotFound } from '@app/pages';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Outlet />,
    errorElement: <NotFound />,
    children: [...publicRoutes, ...privateRoutes],
  },
]);

export default router;
