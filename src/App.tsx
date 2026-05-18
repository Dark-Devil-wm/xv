/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HelmetProvider } from 'react-helmet-async';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { SaaSLayout } from './components/SaaSLayout';
import { DashboardHome } from './pages/DashboardHome';
import { SitesOverview } from './pages/SitesOverview';
import { SiteDashboard } from './pages/SiteDashboard';
import { KeywordSystem } from './pages/KeywordSystem';
import { BlogEngineOverview } from './pages/BlogEngineOverview';
import { LocalSEO } from './pages/LocalSEO';
import { LeadsCRM } from './pages/LeadsCRM';
import { SEOOptimizer } from './pages/SEOOptimizer';
import { LandingPage } from './pages/LandingPage';
import { Login } from './pages/Login';
import { GymLayout } from './components/GymLayout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { AdminBlogEngine } from './pages/AdminBlogEngine';

import { Pricing } from './pages/Pricing';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { Services } from './pages/Services';

const router = createBrowserRouter([
  {
    path: "/",
    element: <GymLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "services", element: <Services /> },
      { path: "pricing", element: <Pricing /> },
      { path: "blog", element: <Blog /> },
      { path: "blog/:id", element: <BlogPost /> },
      { path: "contact", element: <Contact /> },
    ]
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Login />,
  },
  {
    path: "/dashboard",
    element: <SaaSLayout />,
    children: [
      { index: true, element: <DashboardHome /> },
      { path: "sites", element: <SitesOverview /> },
      { path: "sites/:id", element: <SiteDashboard /> },
      { path: "keywords", element: <KeywordSystem /> },
      { path: "blogs", element: <BlogEngineOverview /> },
      { path: "seo", element: <SEOOptimizer /> },
      { path: "local", element: <LocalSEO /> },
      { path: "leads", element: <LeadsCRM /> },
      { path: "settings", element: <AdminBlogEngine /> },
    ],
  },
]);

export default function App() {
  return (
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  );
}
