import React from 'react';
import { createRoot } from 'react-dom/client';
import { Portfolio } from './portfolio';

const AlternateVersions = React.lazy(() => import('./versions/versions'));
const AquaHome = React.lazy(() => import('./aqua-home'));
const DesignConcepts = React.lazy(() => import('./design-concepts'));
const AquaOptions = React.lazy(() => import('./aqua-options'));
const DesktopOperatingSystem = React.lazy(() => import('./desktop-os'));
const desktopRoute = ['/', '/desktop', '/aqua-3', '/aqua-3/'].includes(window.location.pathname);
const aquaMatch = window.location.pathname.match(/^\/aqua-([1-3])\/?$/);
const conceptMatch = window.location.pathname.match(/^\/concept-([1-3])\/?$/);
const alternateMatch = window.location.pathname.match(/^\/version-([2-5])\/?$/);
const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Application root is missing');
createRoot(rootElement).render(<React.StrictMode><React.Suspense fallback={<p style={{ padding:32 }}>Loading…</p>}>{desktopRoute ? <DesktopOperatingSystem /> : aquaMatch ? <AquaOptions optionNumber={Number(aquaMatch[1])} /> : conceptMatch ? <DesignConcepts conceptNumber={Number(conceptMatch[1])} /> : window.location.pathname === '/original' ? <Portfolio /> : alternateMatch && alternateMatch[1] !== '2' ? <AlternateVersions versionNumber={Number(alternateMatch[1])} /> : <AquaHome />}</React.Suspense></React.StrictMode>);
