import { useCallback, useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import type { Language } from './content';
import { LANGUAGE_STORAGE, PROFILE_LINK } from './content';
import { AquaCanvas, AquaGlobalStyle } from './aqua-home-design';
import { DelayedCursor } from './delayed-cursor';
import { SketchPortrait } from './versions/illustrations';

const RESUME_FILE = '/yuri-bakurov-resume.pdf';
const HOME_COPY = {
  ru: {
    fullName: 'Юрий Бакуров', firstName: 'Юрий', lastName: 'Бакуров',
    personal: 'Личное пространство', profession: 'Python-разработчик',
    download: 'Скачать резюме', navigation: 'Навигация',
    description: 'Личное пространство Юрия Бакурова. GitHub и резюме.',
  },
  en: {
    fullName: 'Yuri Bakurov', firstName: 'Yuri', lastName: 'Bakurov',
    personal: 'A personal space', profession: 'Python developer',
    download: 'Download résumé', navigation: 'Navigation',
    description: 'Yuri Bakurov’s personal space. GitHub and résumé.',
  },
};

const readLanguage = (): Language => {
  try { return localStorage.getItem(LANGUAGE_STORAGE) === 'en' ? 'en' : 'ru'; }
  catch { return 'ru'; }
};

const AquaHome = () => {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const pageCopy = HOME_COPY[language];
  const changeLanguage = useCallback((mouseEvent: MouseEvent<HTMLButtonElement>) => {
    setLanguage(mouseEvent.currentTarget.value === 'en' ? 'en' : 'ru');
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${pageCopy.fullName} — ${pageCopy.personal}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageCopy.description);
    try { localStorage.setItem(LANGUAGE_STORAGE, language); } catch { /* Storage is optional. */ }
  }, [language, pageCopy]);

  return <><AquaGlobalStyle /><DelayedCursor overlayTarget={null} /><AquaCanvas>
    <header className="aqua__header aqua__width">
      <a className="aqua__brand" href="/" aria-label={pageCopy.fullName}>yb<span>.</span></a>
      <span className="aqua__header-note">{pageCopy.personal}</span>
      <nav className="aqua__navigation" aria-label={pageCopy.navigation}><a href={PROFILE_LINK} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a></nav>
      <div className="aqua__language"><button value="ru" aria-pressed={language === 'ru'} onClick={changeLanguage}>RU</button><button value="en" aria-pressed={language === 'en'} onClick={changeLanguage}>EN</button></div>
    </header>
    <main className="aqua__main aqua__width">
      <div className="aqua__hero-copy">
        <p className="aqua__eyebrow">{pageCopy.profession}</p>
        <h1><span>{pageCopy.firstName}</span><span><em>{pageCopy.lastName}</em><i>.</i></span></h1>
        <div className="aqua__actions">
          <a className="aqua__download" href={RESUME_FILE} download="Yuri-Bakurov-CV.pdf"><span>{pageCopy.download}<small>PDF</small></span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v12m-5-5 5 5 5-5M5 19h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          <a className="aqua__profile" href={PROFILE_LINK} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="aqua__artwork" aria-hidden="true"><div className="aqua__wash" /><SketchPortrait /></div>
    </main>
    <footer className="aqua__footer aqua__width"><span>{pageCopy.personal}</span><span>© {new Date().getFullYear()} {pageCopy.fullName}</span></footer>
  </AquaCanvas></>;
};

export default AquaHome;
