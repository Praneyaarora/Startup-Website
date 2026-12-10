import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SmoothScroll } from './motion/SmoothScroll';
import { Layout } from './components/layout/Layout';
import Home from './pages/Home';

const Work = lazy(() => import('./pages/Work'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

export function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <SmoothScroll>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="work" element={<Work />} />
              <Route path="work/:slug" element={<ProjectDetail />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
      </SmoothScroll>
    </BrowserRouter>
  );
}
