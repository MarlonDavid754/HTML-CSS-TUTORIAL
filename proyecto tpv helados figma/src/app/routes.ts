import { createBrowserRouter } from 'react-router';
import SiteSelection from './pages/SiteSelection';
import TPV from './pages/TPV';
import Admin from './pages/Admin';
import AdminProducts from './pages/AdminProducts';
import AdminInventory from './pages/AdminInventory';
import AdminReports from './pages/AdminReports';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: SiteSelection,
  },
  {
    path: '/tpv',
    Component: TPV,
  },
  {
    path: '/admin',
    Component: Admin,
    children: [
      {
        path: 'products',
        Component: AdminProducts,
      },
      {
        path: 'inventory',
        Component: AdminInventory,
      },
      {
        path: 'reports',
        Component: AdminReports,
      },
    ],
  },
]);
