import type { RouteRecord } from 'vite-react-ssg';
import { visibleServices } from '@/content/services';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/HomePage';

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'about',
        lazy: () => import('@/pages/AboutPage').then((m) => ({ Component: m.AboutPage })),
      },
      {
        path: 'services',
        lazy: () => import('@/pages/ServicesPage').then((m) => ({ Component: m.ServicesPage })),
      },
      {
        path: 'services/:slug',
        getStaticPaths: () => visibleServices.map((s) => `/services/${s.slug}`),
        lazy: () =>
          import('@/pages/ServiceDetailPage').then((m) => ({ Component: m.ServiceDetailPage })),
      },
      {
        path: 'emergency',
        lazy: () => import('@/pages/EmergencyPage').then((m) => ({ Component: m.EmergencyPage })),
      },
      {
        path: 'service-areas',
        lazy: () =>
          import('@/pages/ServiceAreasPage').then((m) => ({ Component: m.ServiceAreasPage })),
      },
      {
        path: 'faq',
        lazy: () => import('@/pages/FAQPage').then((m) => ({ Component: m.FAQPage })),
      },
      {
        path: 'contact',
        lazy: () => import('@/pages/ContactPage').then((m) => ({ Component: m.ContactPage })),
      },
      {
        path: 'request-callback',
        lazy: () =>
          import('@/pages/RequestCallbackPage').then((m) => ({ Component: m.RequestCallbackPage })),
      },
      {
        path: 'request-quote',
        lazy: () =>
          import('@/pages/RequestQuotePage').then((m) => ({ Component: m.RequestQuotePage })),
      },
      {
        path: 'privacy',
        lazy: () => import('@/pages/PrivacyPage').then((m) => ({ Component: m.PrivacyPage })),
      },
      {
        path: 'terms',
        lazy: () => import('@/pages/TermsPage').then((m) => ({ Component: m.TermsPage })),
      },
      {
        path: '*',
        lazy: () => import('@/pages/NotFoundPage').then((m) => ({ Component: m.NotFoundPage })),
      },
    ],
  },
];
