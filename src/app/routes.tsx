import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';

// ============================================================================
// MODULAR PAGE IMPORTS
// ============================================================================

const Home = lazy(() => import('../pages/Home'));
const Platform = lazy(() => import('../pages/Platform'));
const HowVerificationWorks = lazy(() => import('../pages/HowVerificationWorks'));
const ProductionReadiness = lazy(() => import('../pages/solutions/ProductionReadiness'));
const RiskCompliance = lazy(() => import('../pages/solutions/RiskCompliance'));
const ContinuousAssurance = lazy(() => import('../pages/solutions/ContinuousAssurance'));
const Healthcare = lazy(() => import('../pages/industries/Healthcare'));
const Insurance = lazy(() => import('../pages/industries/Insurance'));
const FinancialServices = lazy(() => import('../pages/industries/FinancialServices'));
const Telecom = lazy(() => import('../pages/industries/Telecom'));
const CriticalInfrastructure = lazy(() => import('../pages/industries/CriticalInfrastructure'));
const PublicSector = lazy(() => import('../pages/industries/PublicSector'));
const Partners = lazy(() => import('../pages/Partners'));
const TrustSecurity = lazy(() => import('../pages/TrustSecurity'));
const RiskMonitor = lazy(() => import('../pages/RiskMonitor'));
const RiskMonitorDetail = lazy(() => import('../pages/RiskMonitorDetail'));
const Resources = lazy(() => import('../pages/Resources'));
const Company = lazy(() => import('../pages/Company'));
const Docs = lazy(() => import('../pages/Docs'));
const BookDemo = lazy(() => import('../pages/BookDemo'));
const Privacy = lazy(() => import('../pages/Privacy'));
const Terms = lazy(() => import('../pages/Terms'));

export const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] bg-white flex items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <div className="w-7 h-7 rounded-full border-2 border-brand-emerald border-t-transparent animate-spin" />
      <span className="font-mono text-xs text-ink-muted uppercase tracking-widest">
        Loading AgentV Platform...
      </span>
    </div>
  </div>
);

const withSuspense = (Component: React.ComponentType) => (
  <Suspense fallback={<PageLoader />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: withSuspense(Home),
      },
      {
        path: 'platform',
        element: withSuspense(Platform),
      },
      {
        path: 'how-verification-works',
        element: withSuspense(HowVerificationWorks),
      },
      // Solutions
      {
        path: 'solutions/production-readiness',
        element: withSuspense(ProductionReadiness),
      },
      {
        path: 'solutions/risk-compliance',
        element: withSuspense(RiskCompliance),
      },
      {
        path: 'solutions/continuous-assurance',
        element: withSuspense(ContinuousAssurance),
      },
      // Regulated Industries (6 Verticals)
      {
        path: 'industries/healthcare',
        element: withSuspense(Healthcare),
      },
      {
        path: 'industries/insurance',
        element: withSuspense(Insurance),
      },
      {
        path: 'industries/financial-services',
        element: withSuspense(FinancialServices),
      },
      {
        path: 'industries/telecom',
        element: withSuspense(Telecom),
      },
      {
        path: 'industries/critical-infrastructure',
        element: withSuspense(CriticalInfrastructure),
      },
      {
        path: 'industries/public-sector',
        element: withSuspense(PublicSector),
      },
      // Institutional Ecosystem & Governance
      {
        path: 'partners',
        element: withSuspense(Partners),
      },
      {
        path: 'trust-security',
        element: withSuspense(TrustSecurity),
      },
      {
        path: 'risk-monitor',
        element: withSuspense(RiskMonitor),
      },
      {
        path: 'risk-monitor/:slug',
        element: withSuspense(RiskMonitorDetail),
      },
      {
        path: 'insights',
        element: withSuspense(RiskMonitor),
      },
      {
        path: 'insights/:slug',
        element: withSuspense(RiskMonitorDetail),
      },
      {
        path: 'resources',
        element: withSuspense(Resources),
      },
      {
        path: 'company',
        element: withSuspense(Company),
      },
      {
        path: 'docs',
        element: withSuspense(Docs),
      },
      {
        path: 'book-demo',
        element: withSuspense(BookDemo),
      },
      {
        path: 'contact',
        element: <Navigate to="/book-demo" replace />,
      },
      // Legal Routes
      {
        path: 'privacy',
        element: withSuspense(Privacy),
      },
      {
        path: 'terms',
        element: withSuspense(Terms),
      },
      // Retired Route Redirects
      {
        path: 'pricing',
        element: <Navigate to="/platform#packaging" replace />,
      },
      {
        path: 'solution',
        element: <Navigate to="/solutions/production-readiness" replace />,
      },
      {
        path: 'model-wars',
        element: <Navigate to="/insights" replace />,
      },
      {
        path: 'leaderboard',
        element: <Navigate to="/resources" replace />,
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);

export default router;
