import { createBrowserRouter } from 'react-router-dom'
import { ROUTES } from '@/config'
import {
  LandingPage,
  LoginPage,
  RegisterPage,
  DashboardPage,
  InterviewPage,
  AnalyticsPage,
  HistoryPage,
  ReportsPage,
  SettingsPage,
  ProfilePage,
  NotFoundPage,
} from '@/pages'
import { Layout } from '@/components/layout'
import { AppLayout } from '@/components/dashboard'

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: (
      <Layout>
        <LandingPage />
      </Layout>
    ),
  },
  {
    path: ROUTES.LOGIN,
    element: <LoginPage />,
  },
  {
    path: ROUTES.REGISTER,
    element: <RegisterPage />,
  },
  {
    path: ROUTES.DASHBOARD,
    element: (
      <AppLayout>
        <DashboardPage />
      </AppLayout>
    ),
  },
  {
    path: ROUTES.INTERVIEW,
    element: (
      <AppLayout>
        <InterviewPage />
      </AppLayout>
    ),
  },
  {
    path: ROUTES.ANALYTICS,
    element: (
      <AppLayout>
        <AnalyticsPage />
      </AppLayout>
    ),
  },
  {
    path: ROUTES.HISTORY,
    element: (
      <AppLayout>
        <HistoryPage />
      </AppLayout>
    ),
  },
  {
    path: ROUTES.REPORTS,
    element: (
      <AppLayout>
        <ReportsPage />
      </AppLayout>
    ),
  },
  {
    path: ROUTES.SETTINGS,
    element: (
      <AppLayout>
        <SettingsPage />
      </AppLayout>
    ),
  },
  {
    path: ROUTES.PROFILE,
    element: (
      <AppLayout>
        <ProfilePage />
      </AppLayout>
    ),
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
