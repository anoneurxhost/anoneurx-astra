import React, { Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import SiteRouter from './lib/SiteRouter';
import { signInUrl } from './lib/authHandoff';
import PageLoader from './components/PageLoader';
import CookieConsent from './components/cookies/CookieConsent';
import { AuthProvider } from './contexts/AuthContext';
import { NavigationProvider } from './contexts/NavigationContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { UserProvider } from './contexts/UserContext';

const AstraLayout = React.lazy(() => import('./pages/astra/AstraLayout'));
const AstraHome = React.lazy(() => import('./pages/astra/AstraHome'));
const AstraWhatIsPage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.WhatIsPage })));
const AstraLearningLoopPage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.LearningLoopPage })));
const AstraScalePage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.ScalePage })));
const AstraArchitecturePage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.ArchitecturePage })));
const AstraSelfLearningPage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.SelfLearningPage })));
const AstraMemoryPage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.MemoryPage })));
const AstraResearchPage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.ResearchPage })));
const AstraStatusPage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.StatusPage })));
const AstraLogPage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.LogPage })));
const AstraRoadmapPage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.RoadmapPage })));
const AstraPhilosophyPage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.PhilosophyPage })));
const AstraLabPage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.LabPage })));
const AstraContributePage = React.lazy(() => import('./pages/astra/AstraPages').then((m) => ({ default: m.ContributePage })));
const NotFound = React.lazy(() => import('./pages/other/NotFound'));

/** /auth, /login and /signup -> auth.anoneurx.com, and back to this site afterwards */
const ToAuth = ({ mode }: { mode?: string }) => {
  const { search } = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(search);
    window.location.replace(signInUrl(mode ?? params.get('mode'), params.get('redirect')));
  }, [mode, search]);
  return <PageLoader />;
};

/** Routes use app paths, which src/lib/site.ts maps to this site's addresses. */
function App() {
  return (
    <SiteRouter>
      <AuthProvider>
        <NavigationProvider>
          <UserProvider>
            <NotificationProvider>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/astra" element={<AstraLayout />}>
                    <Route index element={<AstraHome />} />
                    <Route path="what-is" element={<AstraWhatIsPage />} />
                    <Route path="learning-loop" element={<AstraLearningLoopPage />} />
                    <Route path="scale" element={<AstraScalePage />} />
                    <Route path="architecture" element={<AstraArchitecturePage />} />
                    <Route path="self-learning" element={<AstraSelfLearningPage />} />
                    <Route path="memory" element={<AstraMemoryPage />} />
                    <Route path="research" element={<AstraResearchPage />} />
                    <Route path="status" element={<AstraStatusPage />} />
                    <Route path="log" element={<AstraLogPage />} />
                    <Route path="roadmap" element={<AstraRoadmapPage />} />
                    <Route path="philosophy" element={<AstraPhilosophyPage />} />
                    <Route path="lab" element={<AstraLabPage />} />
                    <Route path="contribute" element={<AstraContributePage />} />
                  </Route>
                  <Route path="/auth" element={<ToAuth />} />
                  <Route path="/login" element={<ToAuth mode="login" />} />
                  <Route path="/signup" element={<ToAuth mode="signup" />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
              <CookieConsent />
            </NotificationProvider>
          </UserProvider>
        </NavigationProvider>
      </AuthProvider>
    </SiteRouter>
  );
}

export default App;
