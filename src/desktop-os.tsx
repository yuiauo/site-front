import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { MouseEvent, PointerEvent, ReactNode } from 'react';
import type { Language } from './content';
import { LANGUAGE_STORAGE, PROFILE_LINK } from './content';
import { DelayedCursor } from './delayed-cursor';
import { DESKTOP_COPY, DESKTOP_TIMEZONE, DESKTOP_WINDOW_HEIGHT, DESKTOP_WINDOW_WIDTH, RESUME_FILE, RESUME_PREVIEW } from './desktop-copy';
import { DesktopSymbol } from './desktop-icons';
import { DesktopCanvas, DesktopFrame, DesktopGlobalStyle } from './desktop-os-style';

type WindowKind = 'files' | 'resume' | 'about';
type DesktopWindow = { windowKind: WindowKind; positionLeft: number; positionTop: number; stackingOrder: number; minimized: boolean; maximized: boolean };
type WindowProperties = { windowEntry: DesktopWindow; children: ReactNode };
type DesktopContextValue = {
  pageCopy: typeof DESKTOP_COPY[Language];
  folderName: 'personal' | 'projects';
  openWindow: (windowKind: WindowKind, projectsFolder?: boolean) => void;
  closeWindow: (windowKind: WindowKind) => void;
  focusWindow: (windowKind: WindowKind) => void;
  minimizeWindow: (windowKind: WindowKind) => void;
  maximizeWindow: (windowKind: WindowKind) => void;
  moveWindow: (windowKind: WindowKind, positionLeft: number, positionTop: number) => void;
};

const DesktopContext = createContext<DesktopContextValue | null>(null);
const WINDOW_KINDS: WindowKind[] = ['files', 'resume', 'about'];
const CLOCK_INTERVAL = 30_000;
const WINDOW_MARGIN = 16;
const DESKTOP_BAR_HEIGHT = 116;

const useDesktop = () => {
  const desktopContext = useContext(DesktopContext);
  if (!desktopContext) throw new Error('Desktop context is missing');
  return desktopContext;
};
const readLanguage = (): Language => {
  try { return localStorage.getItem(LANGUAGE_STORAGE) === 'en' ? 'en' : 'ru'; }
  catch { return 'ru'; }
};
const createWindow = (windowKind: WindowKind, stackingOrder: number): DesktopWindow => ({
  windowKind, stackingOrder, minimized: false, maximized: false,
  positionLeft: Math.max(WINDOW_MARGIN, (window.innerWidth - DESKTOP_WINDOW_WIDTH) / 2 + (stackingOrder - 1) * 20),
  positionTop: Math.max(WINDOW_MARGIN, (window.innerHeight - DESKTOP_BAR_HEIGHT - DESKTOP_WINDOW_HEIGHT) / 2 + (stackingOrder - 1) * 16),
});
const readWindowKind = (buttonElement: HTMLButtonElement): WindowKind => WINDOW_KINDS.find((windowKind) => windowKind === buttonElement.dataset.window) ?? 'files';
const formatClock = (language: Language) => new Intl.DateTimeFormat(language === 'ru' ? 'ru-RU' : 'en-GB', { timeZone: DESKTOP_TIMEZONE, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());

const DesktopWindowFrame = ({ windowEntry, children }: WindowProperties) => {
  const { pageCopy, closeWindow, focusWindow, minimizeWindow, maximizeWindow, moveWindow } = useDesktop();
  const draggingState = useRef<{ pointerId: number; startLeft: number; startTop: number; originX: number; originY: number } | null>(null);
  const focusCurrent = useCallback(() => focusWindow(windowEntry.windowKind), [focusWindow, windowEntry.windowKind]);
  const closeCurrent = useCallback(() => closeWindow(windowEntry.windowKind), [closeWindow, windowEntry.windowKind]);
  const minimizeCurrent = useCallback(() => minimizeWindow(windowEntry.windowKind), [minimizeWindow, windowEntry.windowKind]);
  const maximizeCurrent = useCallback(() => maximizeWindow(windowEntry.windowKind), [maximizeWindow, windowEntry.windowKind]);
  const startDragging = useCallback((pointerEvent: PointerEvent<HTMLDivElement>) => {
    if (windowEntry.maximized || window.innerWidth <= 700 || pointerEvent.button !== 0 || (pointerEvent.target as HTMLElement).closest('button,a')) return;
    pointerEvent.preventDefault();
    pointerEvent.currentTarget.setPointerCapture(pointerEvent.pointerId);
    draggingState.current = { pointerId: pointerEvent.pointerId, startLeft: windowEntry.positionLeft, startTop: windowEntry.positionTop, originX: pointerEvent.clientX, originY: pointerEvent.clientY };
  }, [windowEntry]);
  const dragWindow = useCallback((pointerEvent: PointerEvent<HTMLDivElement>) => {
    const dragDetails = draggingState.current;
    const windowElement = pointerEvent.currentTarget.parentElement;
    const workspaceElement = windowElement?.parentElement;
    if (!dragDetails || !windowElement || !workspaceElement) return;
    const positionLeft = Math.max(0, Math.min(workspaceElement.clientWidth - windowElement.offsetWidth, dragDetails.startLeft + pointerEvent.clientX - dragDetails.originX));
    const positionTop = Math.max(0, Math.min(workspaceElement.clientHeight - windowElement.offsetHeight, dragDetails.startTop + pointerEvent.clientY - dragDetails.originY));
    moveWindow(windowEntry.windowKind, positionLeft, positionTop);
  }, [moveWindow, windowEntry.windowKind]);
  const stopDragging = useCallback((pointerEvent: PointerEvent<HTMLDivElement>) => {
    if (pointerEvent.currentTarget.hasPointerCapture(pointerEvent.pointerId)) pointerEvent.currentTarget.releasePointerCapture(pointerEvent.pointerId);
    draggingState.current = null;
  }, []);

  return <DesktopFrame $left={windowEntry.positionLeft} $top={windowEntry.positionTop} $stacking={windowEntry.stackingOrder} $maximized={windowEntry.maximized} hidden={windowEntry.minimized} aria-label={pageCopy[windowEntry.windowKind]} onPointerDownCapture={focusCurrent} onFocusCapture={focusCurrent}>
    <div className="desk__titlebar" onPointerDown={startDragging} onPointerMove={dragWindow} onPointerUp={stopDragging} onPointerCancel={stopDragging} onDoubleClick={maximizeCurrent}>
      <span className="desk__window-title"><DesktopSymbol symbolKind={windowEntry.windowKind === 'files' ? 'folder' : windowEntry.windowKind} />{pageCopy[windowEntry.windowKind]}</span>
      <div className="desk__window-controls"><button onClick={minimizeCurrent} aria-label={`${pageCopy.minimize}: ${pageCopy[windowEntry.windowKind]}`} title={pageCopy.minimize}>−</button><button className="desk__maximize" onClick={maximizeCurrent} aria-label={`${windowEntry.maximized ? pageCopy.restore : pageCopy.maximize}: ${pageCopy[windowEntry.windowKind]}`} title={windowEntry.maximized ? pageCopy.restore : pageCopy.maximize}>{windowEntry.maximized ? '❐' : '□'}</button><button className="desk__close" onClick={closeCurrent} aria-label={`${pageCopy.close}: ${pageCopy[windowEntry.windowKind]}`} title={pageCopy.close}>×</button></div>
    </div>
    {children}
  </DesktopFrame>;
};

const FileExplorer = () => {
  const { pageCopy, folderName, openWindow } = useDesktop();
  const openPersonal = useCallback(() => openWindow('files'), [openWindow]);
  const openProjects = useCallback(() => openWindow('files', true), [openWindow]);
  const openResume = useCallback(() => openWindow('resume'), [openWindow]);
  const openAbout = useCallback(() => openWindow('about'), [openWindow]);

  return <>
    <div className="desk__explorer-toolbar"><button onClick={openPersonal} disabled={folderName === 'personal'} aria-label={pageCopy.back}>←</button><span>yuiauo <i>/</i> {pageCopy.files}{folderName === 'projects' && <><i>/</i>{pageCopy.projects}</>}</span></div>
    <div className="desk__explorer-body"><nav className="desk__sidebar" aria-label={pageCopy.folders}><span className="desk__sidebar-label">{pageCopy.location}</span><button aria-current={folderName === 'personal' ? 'page' : undefined} onClick={openPersonal}><span aria-hidden="true">⌂</span>{pageCopy.files}</button><button aria-current={folderName === 'projects' ? 'page' : undefined} onClick={openProjects}><span aria-hidden="true">▱</span>{pageCopy.projects}</button><span className="desk__sidebar-label">{pageCopy.shortcuts}</span><a href={PROFILE_LINK} target="_blank" rel="noreferrer"><span aria-hidden="true">↗</span>GitHub</a></nav>
      <div className="desk__explorer-content">{folderName === 'personal' ? <><div className="desk__folder-heading"><h2>{pageCopy.files}</h2><p>{pageCopy.welcome}</p></div><div className="desk__file-grid"><div className="desk__file"><button onClick={openResume}><DesktopSymbol symbolKind="resume" /><span>{pageCopy.resume}.pdf<small>{pageCopy.pdfFile}</small></span></button><a className="desk__file-download" href={RESUME_FILE} download="Yuri-Bakurov-CV.pdf">{pageCopy.download} ↓</a></div><div className="desk__file"><button onClick={openProjects}><DesktopSymbol symbolKind="folder" /><span>{pageCopy.projects}<small>{pageCopy.projectFolder}</small></span></button></div><div className="desk__file"><button onClick={openAbout}><DesktopSymbol symbolKind="about" /><span>{pageCopy.about}<small>{pageCopy.profileFile}</small></span></button></div></div></> : <><div className="desk__folder-heading"><h2>{pageCopy.projects}</h2><p>github.com/yuiauo</p></div><div className="desk__repositories"><a href={`${PROFILE_LINK}/site-front`} target="_blank" rel="noreferrer"><DesktopSymbol symbolKind="folder" /><span><strong>site-front</strong><small>{pageCopy.personalSite} · Next.js / React</small></span><span aria-hidden="true">↗</span></a><a href={`${PROFILE_LINK}/my-site-front`} target="_blank" rel="noreferrer"><DesktopSymbol symbolKind="folder" /><span><strong>my-site-front</strong><small>{pageCopy.personalSite} · Vue / Vite</small></span><span aria-hidden="true">↗</span></a></div></>}</div>
    </div><div className="desk__window-status"><span>{folderName === 'personal' ? 3 : 2} {pageCopy.items}</span><span>yuiauo / {folderName === 'personal' ? pageCopy.files : pageCopy.projects}</span></div>
  </>;
};

const ResumeViewer = () => {
  const { pageCopy } = useDesktop();

  return <><div className="desk__pdf-toolbar"><span>Yuri-Bakurov-CV.pdf</span><a href={RESUME_FILE} download="Yuri-Bakurov-CV.pdf">{pageCopy.download} ↓</a></div><div className="desk__pdf" role="region" aria-label={pageCopy.preview} tabIndex={0}><img src={RESUME_PREVIEW} alt={pageCopy.preview} width="1082" height="1400" /></div><div className="desk__pdf-fallback"><a href={RESUME_FILE} target="_blank" rel="noreferrer">{pageCopy.openPdf} ↗</a></div></>;
};

const AboutWindow = () => {
  const { pageCopy } = useDesktop();

  return <div className="desk__about"><div className="desk__about-monogram" aria-hidden="true">yb.</div><h2>{pageCopy.fullName}</h2><p>{pageCopy.profession}</p><div className="desk__about-links"><a href={PROFILE_LINK} target="_blank" rel="noreferrer">GitHub / @yuiauo ↗</a><a href={RESUME_FILE} download="Yuri-Bakurov-CV.pdf">{pageCopy.download} ↓</a></div><span className="desk__about-note">{pageCopy.personal}</span></div>;
};

const DesktopOperatingSystem = () => {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const [desktopWindows, setDesktopWindows] = useState<DesktopWindow[]>(() => [createWindow('files', 1)]);
  const [folderName, setFolderName] = useState<'personal' | 'projects'>('personal');
  const [menuOpened, setMenuOpened] = useState(false);
  const [clockValue, setClockValue] = useState(() => formatClock(language));
  const workspaceElement = useRef<HTMLDivElement>(null);
  const pageCopy = DESKTOP_COPY[language];
  const frontWindow = desktopWindows.filter((windowEntry) => !windowEntry.minimized).reduce<DesktopWindow | undefined>((currentFront, windowEntry) => !currentFront || windowEntry.stackingOrder > currentFront.stackingOrder ? windowEntry : currentFront, undefined)?.windowKind;
  const allMinimized = desktopWindows.length > 0 && desktopWindows.every((windowEntry) => windowEntry.minimized);
  const openWindow = useCallback((windowKind: WindowKind, projectsFolder = false) => {
    if (windowKind === 'files') setFolderName(projectsFolder ? 'projects' : 'personal');
    setMenuOpened(false);
    setDesktopWindows((previousWindows) => {
      const stackingOrder = Math.max(0, ...previousWindows.map((windowEntry) => windowEntry.stackingOrder)) + 1;
      if (previousWindows.some((windowEntry) => windowEntry.windowKind === windowKind)) return previousWindows.map((windowEntry) => windowEntry.windowKind === windowKind ? { ...windowEntry, minimized: false, stackingOrder } : windowEntry);
      const newWindow = createWindow(windowKind, stackingOrder);
      const workspaceBounds = workspaceElement.current;
      if (workspaceBounds) {
        newWindow.positionLeft = Math.max(WINDOW_MARGIN, Math.min(workspaceBounds.clientWidth - DESKTOP_WINDOW_WIDTH - WINDOW_MARGIN, newWindow.positionLeft));
        newWindow.positionTop = Math.max(WINDOW_MARGIN, Math.min(workspaceBounds.clientHeight - DESKTOP_WINDOW_HEIGHT - WINDOW_MARGIN, newWindow.positionTop));
      }
      return [...previousWindows, newWindow];
    });
  }, []);
  const focusWindow = useCallback((windowKind: WindowKind) => setDesktopWindows((previousWindows) => {
    const stackingOrder = Math.max(0, ...previousWindows.map((windowEntry) => windowEntry.stackingOrder));
    const targetWindow = previousWindows.find((windowEntry) => windowEntry.windowKind === windowKind);
    if (targetWindow?.stackingOrder === stackingOrder) return previousWindows;
    return previousWindows.map((windowEntry) => windowEntry.windowKind === windowKind ? { ...windowEntry, stackingOrder: stackingOrder + 1 } : windowEntry);
  }), []);
  const closeWindow = useCallback((windowKind: WindowKind) => setDesktopWindows((previousWindows) => previousWindows.filter((windowEntry) => windowEntry.windowKind !== windowKind)), []);
  const minimizeWindow = useCallback((windowKind: WindowKind) => setDesktopWindows((previousWindows) => previousWindows.map((windowEntry) => windowEntry.windowKind === windowKind ? { ...windowEntry, minimized: true } : windowEntry)), []);
  const maximizeWindow = useCallback((windowKind: WindowKind) => setDesktopWindows((previousWindows) => previousWindows.map((windowEntry) => windowEntry.windowKind === windowKind ? { ...windowEntry, maximized: !windowEntry.maximized } : windowEntry)), []);
  const moveWindow = useCallback((windowKind: WindowKind, positionLeft: number, positionTop: number) => setDesktopWindows((previousWindows) => previousWindows.map((windowEntry) => windowEntry.windowKind === windowKind ? { ...windowEntry, positionLeft, positionTop } : windowEntry)), []);
  const openFromButton = useCallback((mouseEvent: MouseEvent<HTMLButtonElement>) => openWindow(readWindowKind(mouseEvent.currentTarget), mouseEvent.currentTarget.dataset.folder === 'projects'), [openWindow]);
  const toggleMenu = useCallback(() => setMenuOpened((previousOpened) => !previousOpened), []);
  const hideMenu = useCallback((pointerEvent: PointerEvent<HTMLElement>) => {
    if (!(pointerEvent.target as HTMLElement).closest('.desk__menu,.desk__start')) setMenuOpened(false);
  }, []);
  const toggleDesktop = useCallback(() => setDesktopWindows((previousWindows) => {
    const shouldRestore = previousWindows.every((windowEntry) => windowEntry.minimized);
    return previousWindows.map((windowEntry) => ({ ...windowEntry, minimized: !shouldRestore }));
  }), []);
  const activateTask = useCallback((mouseEvent: MouseEvent<HTMLButtonElement>) => {
    const windowKind = readWindowKind(mouseEvent.currentTarget);
    const targetWindow = desktopWindows.find((windowEntry) => windowEntry.windowKind === windowKind);
    if (targetWindow && !targetWindow.minimized && frontWindow === windowKind) minimizeWindow(windowKind);
    else {
      focusWindow(windowKind);
      setDesktopWindows((previousWindows) => previousWindows.map((windowEntry) => windowEntry.windowKind === windowKind ? { ...windowEntry, minimized: false } : windowEntry));
    }
  }, [desktopWindows, frontWindow, minimizeWindow, focusWindow]);
  const changeLanguage = useCallback((mouseEvent: MouseEvent<HTMLButtonElement>) => setLanguage(mouseEvent.currentTarget.value === 'en' ? 'en' : 'ru'), []);
  const renderWindow = useCallback((windowEntry: DesktopWindow) => <DesktopWindowFrame key={windowEntry.windowKind} windowEntry={windowEntry}>{windowEntry.windowKind === 'files' ? <FileExplorer /> : windowEntry.windowKind === 'resume' ? <ResumeViewer /> : <AboutWindow />}</DesktopWindowFrame>, []);
  const renderTask = useCallback((windowEntry: DesktopWindow) => <button key={windowEntry.windowKind} data-window={windowEntry.windowKind} onClick={activateTask} aria-pressed={!windowEntry.minimized && frontWindow === windowEntry.windowKind} title={pageCopy[windowEntry.windowKind]}><DesktopSymbol symbolKind={windowEntry.windowKind === 'files' ? 'folder' : windowEntry.windowKind} /><span>{pageCopy[windowEntry.windowKind]}</span><i data-minimized={windowEntry.minimized} /></button>, [activateTask, frontWindow, pageCopy]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${pageCopy.fullName} / ${pageCopy.personal}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', `${pageCopy.fullName}. ${pageCopy.personal}. GitHub / PDF.`);
    try { localStorage.setItem(LANGUAGE_STORAGE, language); } catch { /* Storage is optional. */ }
  }, [language, pageCopy]);
  useEffect(() => {
    const updateClock = () => setClockValue(formatClock(language));
    updateClock();
    const clockTimer = window.setInterval(updateClock, CLOCK_INTERVAL);
    return () => window.clearInterval(clockTimer);
  }, [language]);
  useEffect(() => {
    const closeMenuOnEscape = (keyboardEvent: KeyboardEvent) => { if (keyboardEvent.key === 'Escape') setMenuOpened(false); };
    const keepWindowsVisible = () => {
      const workspaceBounds = workspaceElement.current;
      if (!workspaceBounds || window.innerWidth <= 700) return;
      setDesktopWindows((previousWindows) => previousWindows.map((windowEntry) => ({ ...windowEntry, positionLeft: Math.max(WINDOW_MARGIN, Math.min(windowEntry.positionLeft, workspaceBounds.clientWidth - Math.min(DESKTOP_WINDOW_WIDTH, workspaceBounds.clientWidth - 32) - WINDOW_MARGIN)), positionTop: Math.max(WINDOW_MARGIN, Math.min(windowEntry.positionTop, workspaceBounds.clientHeight - Math.min(DESKTOP_WINDOW_HEIGHT, workspaceBounds.clientHeight - 32) - WINDOW_MARGIN)) })));
    };
    window.addEventListener('keydown', closeMenuOnEscape);
    window.addEventListener('resize', keepWindowsVisible);
    return () => { window.removeEventListener('keydown', closeMenuOnEscape); window.removeEventListener('resize', keepWindowsVisible); };
  }, []);

  return <DesktopContext.Provider value={{ pageCopy, folderName, openWindow, closeWindow, focusWindow, minimizeWindow, maximizeWindow, moveWindow }}><DesktopGlobalStyle /><DelayedCursor overlayTarget={null} /><DesktopCanvas onPointerDown={hideMenu}>
    <header className="desk__menubar"><span className="desk__brand">yb.</span><span className="desk__menubar-title">{pageCopy.personal}</span><span className="desk__owner">{pageCopy.fullName}</span><div className="desk__language"><button value="ru" aria-pressed={language === 'ru'} onClick={changeLanguage}>RU</button><button value="en" aria-pressed={language === 'en'} onClick={changeLanguage}>EN</button></div><time>{clockValue}</time></header>
    <main className="desk__workspace" ref={workspaceElement}><h1 className="desk__sr-only">{pageCopy.fullName} — {pageCopy.personal}</h1><div className="desk__wallpaper" aria-hidden="true"><span>yb.</span><small>{pageCopy.personal}</small></div><nav className="desk__desktop-icons" aria-label={pageCopy.desktop}><button data-window="files" onClick={openFromButton}><DesktopSymbol symbolKind="folder" /><span>{pageCopy.files}</span></button><button data-window="resume" onClick={openFromButton}><DesktopSymbol symbolKind="resume" /><span>{pageCopy.resume}.pdf</span></button><button data-window="files" data-folder="projects" onClick={openFromButton}><DesktopSymbol symbolKind="github" /><span>{pageCopy.projects}</span></button><button data-window="about" onClick={openFromButton}><DesktopSymbol symbolKind="about" /><span>{pageCopy.about}</span></button></nav>{desktopWindows.map(renderWindow)}</main>
    {menuOpened && <nav className="desk__menu" aria-label={pageCopy.start}><div className="desk__menu-profile"><span>yb.</span><div><strong>{pageCopy.fullName}</strong><small>{pageCopy.profession}</small></div></div><button data-window="files" onClick={openFromButton}><DesktopSymbol symbolKind="folder" />{pageCopy.files}</button><button data-window="resume" onClick={openFromButton}><DesktopSymbol symbolKind="resume" />{pageCopy.resume}</button><button data-window="files" data-folder="projects" onClick={openFromButton}><DesktopSymbol symbolKind="github" />{pageCopy.projects}</button><button data-window="about" onClick={openFromButton}><DesktopSymbol symbolKind="about" />{pageCopy.about}</button><a href={RESUME_FILE} download="Yuri-Bakurov-CV.pdf">{pageCopy.download}<span aria-hidden="true">↓</span></a></nav>}
    <nav className="desk__taskbar" aria-label={pageCopy.taskbar}><button className="desk__start" onClick={toggleMenu} aria-label={pageCopy.start} aria-expanded={menuOpened}>yb<span>.</span></button><div className="desk__tasks">{desktopWindows.map(renderTask)}</div><button className="desk__show-desktop" onClick={toggleDesktop} aria-label={allMinimized ? pageCopy.restoreWindows : pageCopy.showDesktop} title={allMinimized ? pageCopy.restoreWindows : pageCopy.showDesktop}><span aria-hidden="true">▣</span></button></nav>
  </DesktopCanvas></DesktopContext.Provider>;
};

export default DesktopOperatingSystem;
