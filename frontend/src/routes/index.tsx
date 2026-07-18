import { createBrowserRouter } from 'react-router-dom'
import { ROUTES } from '@/config'
import {
  LandingPage,
  LoginPage,
  RegisterPage,
  ForgotPasswordPage,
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
import ProtectedRoute from '@/routes/ProtectedRoute'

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
    path: ROUTES.FORGOT_PASSWORD,
    element: <ForgotPasswordPage />,
  },
  {
    path: ROUTES.DASHBOARD,
    element: (
      <ProtectedRoute>
        <AppLayout>
          <DashboardPage />
        </AppLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTES.INTERVIEW,
    element: (
      <ProtectedRoute>
        <AppLayout>
          <InterviewPage />
        </AppLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTES.ANALYTICS,
    element: (
      <ProtectedRoute>
        <AppLayout>
          <AnalyticsPage />
        </AppLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTES.HISTORY,
    element: (
      <ProtectedRoute>
        <AppLayout>
          <HistoryPage />
        </AppLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTES.REPORTS,
    element: (
      <ProtectedRoute>
        <AppLayout>
          <ReportsPage />
        </AppLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTES.SETTINGS,
    element: (
      <ProtectedRoute>
        <AppLayout>
          <SettingsPage />
        </AppLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTES.PROFILE,
    element: (
      <ProtectedRoute>
        <AppLayout>
          <ProfilePage />
        </AppLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
