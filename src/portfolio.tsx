import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { LANGUAGE_STORAGE, NOTE_ENTRIES, PROFILE_LINK, PROJECT_ENTRIES, SITE_COPY } from './content';
import type { Language, ProjectCategory, ProjectEntry } from './content';
import * as Elements from './design';
import { DelayedCursor } from './delayed-cursor';

type PortfolioContext = { language: Language; selectProject: (projectEntry: ProjectEntry) => void };
type ProjectProperties = { projectEntry: ProjectEntry };
type NoteProperties = { noteEntry: typeof NOTE_ENTRIES[number] };

const PortfolioState = createContext<PortfolioContext>({ language: 'ru', selectProject: () => undefined });
const CATEGORY_VALUES: ProjectCategory[] = ['all', 'react', 'vue'];

const readLanguage = (): Language => {
  try { return localStorage.getItem(LANGUAGE_STORAGE) === 'en' ? 'en' : 'ru'; } catch { return 'ru'; }
};
const renderProject = (projectEntry: ProjectEntry) => <PortfolioProject key={projectEntry.projectId} projectEntry={projectEntry} />;
const renderNoteEntry = (noteEntry: typeof NOTE_ENTRIES[number]) => <PortfolioNote key={noteEntry.noteId} noteEntry={noteEntry} />;
const PortfolioProject = ({ projectEntry }: ProjectProperties) => {
  const { language, selectProject } = useContext(PortfolioState);
  const translations = SITE_COPY[language];
  const handleSelection = useCallback(() => selectProject(projectEntry), [projectEntry, selectProject]);

  return <Elements.ProjectCard>
    <Elements.ProjectArtwork $variant={projectEntry.category} aria-hidden="true">
      {projectEntry.category === 'react' ? <Elements.BrowserMockup>
        <div><span /><span /><span /></div><p>YURI BAKUROV / PERSONAL SPACE</p><b>Hi, there!<br />Let’s build.</b><em />
      </Elements.BrowserMockup> : <Elements.ExperienceMockup>
        <span>AN EARLY EXPERIMENT</span><h4>Python<br />Developer.</h4><div><span>Vue</span><span>Vite</span><span>CSS</span></div><strong>*</strong>
      </Elements.ExperienceMockup>}
    </Elements.ProjectArtwork>
    <div><Elements.ProjectMeta><h3>{projectEntry.title}</h3><span>{projectEntry.stack}</span></Elements.ProjectMeta>
      <p>{projectEntry.description[language]}</p><button onClick={handleSelection}>{translations.projectAction}</button></div>
  </Elements.ProjectCard>;
};
const PortfolioNote = ({ noteEntry }: NoteProperties) => {
  const { language } = useContext(PortfolioState);

  return <details><summary><span>{noteEntry.tag}</span><h3>{noteEntry.title[language]}</h3><span aria-hidden="true">+</span></summary><p>{noteEntry.body[language]}</p></details>;
};

export const Portfolio = () => {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [navigationOpened, setNavigationOpened] = useState(false);
  const projectDialogRef = useRef<HTMLDialogElement>(null);
  const translations = SITE_COPY[language];
  const displayedProjects = PROJECT_ENTRIES.filter((projectEntry) => activeCategory === 'all' || projectEntry.category === activeCategory);
  const selectProject = useCallback((projectEntry: ProjectEntry) => setSelectedProject(projectEntry), []);
  const closeProject = useCallback(() => { projectDialogRef.current?.close(); setSelectedProject(null); }, []);
  const handleDialogClick = useCallback((mouseEvent: MouseEvent<HTMLDialogElement>) => { if (mouseEvent.target === mouseEvent.currentTarget) closeProject(); }, [closeProject]);
  const handleLanguage = useCallback((mouseEvent: MouseEvent<HTMLButtonElement>) => { setLanguage(mouseEvent.currentTarget.value === 'en' ? 'en' : 'ru'); }, []);
  const handleCategory = useCallback((mouseEvent: MouseEvent<HTMLButtonElement>) => { const categoryValue = mouseEvent.currentTarget.value as ProjectCategory; if (CATEGORY_VALUES.includes(categoryValue)) setActiveCategory(categoryValue); }, []);
  const toggleNavigation = useCallback(() => setNavigationOpened((previousOpened) => !previousOpened), []);
  const closeNavigation = useCallback(() => setNavigationOpened(false), []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${SITE_COPY[language].name} · Python Developer`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', SITE_COPY[language].intro);
    try { localStorage.setItem(LANGUAGE_STORAGE, language); } catch { /* Language stays available when browser storage is disabled. */ }
  }, [language]);
  useEffect(() => {
    if (selectedProject && !projectDialogRef.current?.open) projectDialogRef.current?.showModal();
    if (selectedProject) { const previousOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = previousOverflow; }; }
  }, [selectedProject]);

  return <PortfolioState.Provider value={{ language, selectProject }}>
    <Elements.GlobalStyle />
    <DelayedCursor overlayTarget={selectedProject ? projectDialogRef.current : null} />
    <Elements.Body id="top">
      <Elements.HeaderBar><Elements.PageWidth>
        <Elements.BrandLink href="#top" onClick={closeNavigation}><span aria-hidden="true">yb.</span><span>{translations.name}</span></Elements.BrandLink>
        <Elements.Navigation $opened={navigationOpened} id="main-navigation" aria-label={language === 'ru' ? 'Основная навигация' : 'Main navigation'} onClick={closeNavigation}>
          <a href="#projects">{translations.navigation[0]}</a><a href="#about">{translations.navigation[1]}</a><a href="#notes">{translations.navigation[2]}</a><a href="#contact">{translations.navigation[3]}</a>
        </Elements.Navigation>
        <Elements.HeaderActions><Elements.LanguageControl aria-label={language === 'ru' ? 'Язык сайта' : 'Website language'}>
          <button value="ru" lang="ru" aria-label="Русский" aria-pressed={language === 'ru'} onClick={handleLanguage}>RU</button><button value="en" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={handleLanguage}>EN</button>
        </Elements.LanguageControl><Elements.MenuButton onClick={toggleNavigation} aria-expanded={navigationOpened} aria-controls="main-navigation" aria-label={translations.menu}>{navigationOpened ? '×' : '☰'}</Elements.MenuButton></Elements.HeaderActions>
      </Elements.PageWidth></Elements.HeaderBar>
      <main>
        <Elements.PageWidth><Elements.HeroSection>
          <Elements.Eyebrow>{translations.eyebrow}</Elements.Eyebrow>
          <Elements.HeroMain><h1 lang="en"><span>Python</span><span>Developer<Elements.Asterisk aria-hidden="true">*</Elements.Asterisk></span></h1>
            <Elements.HeroSide aria-hidden="true"><Elements.Orbit><b>py</b><i /></Elements.Orbit></Elements.HeroSide>
          </Elements.HeroMain>
          <Elements.HeroBottom><div><h2>{translations.greeting}</h2><p>{translations.intro}</p></div><div><Elements.PrimaryLink href="#projects">{translations.explore}</Elements.PrimaryLink><Elements.TextLink href={PROFILE_LINK} target="_blank" rel="noreferrer">{translations.github}</Elements.TextLink></div></Elements.HeroBottom>
          <Elements.HeroFooter><span>{translations.scroll}</span><span>CODE / CURIOSITY / CRAFT</span></Elements.HeroFooter>
        </Elements.HeroSection></Elements.PageWidth>
        <Elements.TechBand aria-label={language === 'ru' ? 'Направления и технологии проектов' : 'Focus and project technologies'}><Elements.PageWidth><span>PYTHON</span><i aria-hidden="true">✳</i><span>REACT</span><i aria-hidden="true">✳</i><span>NEXT.JS</span><i aria-hidden="true">✳</i><span>VUE</span><i aria-hidden="true">✳</i><span>IDEAS INTO CODE</span></Elements.PageWidth></Elements.TechBand>
        <Elements.PageWidth>
          <Elements.ContentSection id="projects">
            <Elements.SectionHeading><Elements.Eyebrow>{translations.projectLabel}</Elements.Eyebrow><div><h2>{translations.projectTitle}</h2><p>{translations.projectIntro}</p></div></Elements.SectionHeading>
            <Elements.FiltersBar aria-label={language === 'ru' ? 'Фильтр проектов' : 'Project filters'}>
              <button value="all" aria-pressed={activeCategory === 'all'} onClick={handleCategory}>{translations.filters[0]}</button><button value="react" aria-pressed={activeCategory === 'react'} onClick={handleCategory}>{translations.filters[1]}</button><button value="vue" aria-pressed={activeCategory === 'vue'} onClick={handleCategory}>{translations.filters[2]}</button>
            </Elements.FiltersBar>
            <Elements.ProjectGrid aria-live="polite">{displayedProjects.map(renderProject)}</Elements.ProjectGrid>
          </Elements.ContentSection>
          <Elements.AboutPanel as="section" id="about"><div><Elements.Eyebrow>{translations.aboutLabel}</Elements.Eyebrow><h2>{translations.aboutTitle}</h2><Elements.Monogram aria-hidden="true">yb.</Elements.Monogram></div><div><p>{translations.aboutText}</p><p>{translations.aboutSecond}</p><Elements.AboutFacts><div><dt>{translations.focus}</dt><dd>{translations.focusValue}</dd></div><div><dt>{translations.playground}</dt><dd>{translations.playgroundValue}</dd></div><div><dt>{translations.principle}</dt><dd>{translations.principleValue}</dd></div></Elements.AboutFacts></div></Elements.AboutPanel>
          <Elements.ContentSection id="notes"><Elements.SectionHeading><Elements.Eyebrow>{translations.notesLabel}</Elements.Eyebrow><div><h2>{translations.notesTitle}</h2><p>{translations.notesIntro}</p></div></Elements.SectionHeading><Elements.NotesList>{NOTE_ENTRIES.map(renderNoteEntry)}</Elements.NotesList></Elements.ContentSection>
        </Elements.PageWidth>
        <Elements.ContactSection id="contact"><Elements.PageWidth><Elements.Eyebrow>{translations.contactLabel}</Elements.Eyebrow><div><h2>{translations.contactTitle}</h2><p>{translations.contactText}</p><Elements.PrimaryLink href={PROFILE_LINK} target="_blank" rel="noreferrer">{translations.contactAction}</Elements.PrimaryLink></div></Elements.PageWidth></Elements.ContactSection>
      </main>
      <Elements.FooterBar><Elements.PageWidth><p>© {new Date().getFullYear()} {translations.name}<br />{translations.footerNote}</p><p>{translations.footer}</p><a href="#top">{translations.backTop}</a></Elements.PageWidth></Elements.FooterBar>
      <Elements.ProjectDialog ref={projectDialogRef} onClick={handleDialogClick} onCancel={closeProject} onClose={closeProject} aria-labelledby="project-title">
        <button onClick={closeProject}>{translations.close} ×</button><h2 id="project-title">{selectedProject?.title}</h2><p>{selectedProject?.details[language]}</p>{selectedProject && <Elements.PrimaryLink href={selectedProject.repository} target="_blank" rel="noreferrer">{translations.source}</Elements.PrimaryLink>}
      </Elements.ProjectDialog>
    </Elements.Body>
  </PortfolioState.Provider>;
};
