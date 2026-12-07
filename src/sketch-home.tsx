import { useCallback, useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import type { Language } from './content';
import { LANGUAGE_STORAGE, PROFILE_LINK } from './content';
import { SketchPortrait } from './versions/illustrations';
import { LabGlobalStyle } from './versions/version-design';
import { useScrollScenes } from './versions/use-scroll-scenes';
import { SketchCanvas } from './sketch-home-design';

const RESUME_COPY = {
  ru: {
    fullName: 'Юрий Бакуров', firstName: 'Юрий.', lastName: 'Бакуров',
    personal: 'ЛИЧНОЕ ПРОСТРАНСТВО', introduction: 'Здесь — немного обо мне, резюме и ссылки.',
    resume: 'Резюме', links: 'Ссылки', viewResume: 'К резюме',
    portrait: 'на полях', profile: 'ПРОФИЛЬ', profession: 'Python-разработчик',
    nameLabel: 'Имя', directionLabel: 'Направление', profileLabel: 'Профиль',
    elsewhere: 'ЕЩЁ Я', elsewhereTitle: 'В сети.', repositories: 'Репозитории и код',
    repositoryOne: 'Личный сайт · Next.js', repositoryTwo: 'Личный сайт · Vue',
    topLink: 'Наверх ↑', navigation: 'Навигация', resumeNote: 'Коротко обо мне.',
  },
  en: {
    fullName: 'Yuri Bakurov', firstName: 'Yuri.', lastName: 'Bakurov',
    personal: 'A PERSONAL SPACE', introduction: 'A little about me, my résumé, and a few links.',
    resume: 'Résumé', links: 'Links', viewResume: 'View résumé',
    portrait: 'in the margins', profile: 'PROFILE', profession: 'Python developer',
    nameLabel: 'Name', directionLabel: 'Focus', profileLabel: 'Profile',
    elsewhere: 'ELSEWHERE', elsewhereTitle: 'Online.', repositories: 'Repositories and code',
    repositoryOne: 'Personal website · Next.js', repositoryTwo: 'Personal website · Vue',
    topLink: 'Back to top ↑', navigation: 'Navigation', resumeNote: 'A short introduction.',
  },
};

const readLanguage = (): Language => {
  try { return localStorage.getItem(LANGUAGE_STORAGE) === 'en' ? 'en' : 'ru'; }
  catch { return 'ru'; }
};

const SketchHome = () => {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const pageCopy = RESUME_COPY[language];
  const containerRef = useScrollScenes();
  const changeLanguage = useCallback((mouseEvent: MouseEvent<HTMLButtonElement>) => {
    setLanguage(mouseEvent.currentTarget.value === 'en' ? 'en' : 'ru');
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${pageCopy.fullName} — ${pageCopy.resume}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', `${pageCopy.fullName}. ${pageCopy.profession}. ${pageCopy.introduction}`);
    try { localStorage.setItem(LANGUAGE_STORAGE, language); } catch { /* Storage is optional. */ }
  }, [language, pageCopy]);

  return <><LabGlobalStyle /><SketchCanvas ref={containerRef} id="top">
    <header className="space__header space__width">
      <a className="space__brand" href="#top" aria-label={pageCopy.fullName}>yb<span>.</span></a>
      <span className="space__header-note">{pageCopy.personal}</span>
      <nav className="space__navigation" aria-label={pageCopy.navigation}>
        <a href="#resume">{pageCopy.resume}</a><a href="#links">{pageCopy.links}</a>
      </nav>
      <div className="space__language"><button value="ru" aria-pressed={language === 'ru'} onClick={changeLanguage}>RU</button><button value="en" aria-pressed={language === 'en'} onClick={changeLanguage}>EN</button></div>
    </header>
    <main>
      <section className="space__hero space__width" data-scene>
        <div className="space__hero-copy">
          <p className="space__caption">{pageCopy.profession}</p>
          <h1>{pageCopy.firstName}<br /><em>{pageCopy.lastName}</em></h1>
          <p className="space__introduction">{pageCopy.introduction}</p>
          <a className="space__resume-link" href="#resume">{pageCopy.viewResume}<span aria-hidden="true">↘</span></a>
        </div>
        <figure className="space__portrait">
          <div className="space__portrait-color" aria-hidden="true" />
          <SketchPortrait />
          <figcaption>{pageCopy.portrait}<span aria-hidden="true"> ↗</span></figcaption>
          <span className="space__asterisk" aria-hidden="true">✳</span>
        </figure>
        <span className="space__page-number" aria-hidden="true">01 — YB</span>
      </section>
      <section className="space__resume" id="resume">
        <div className="space__resume-layout space__width">
          <div className="space__section-title" data-reveal><span className="space__caption">01 / {pageCopy.profile}</span><h2>{pageCopy.resume}<span>.</span></h2><p>{pageCopy.resumeNote}</p><svg viewBox="0 0 180 90" fill="none" aria-hidden="true"><path d="M8 20C70 4 47 77 157 61m-23-17 24 17-27 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></div>
          <article className="space__resume-paper" aria-label={pageCopy.resume} data-reveal>
            <span className="space__paper-tab" aria-hidden="true">CV</span>
            <h3>{pageCopy.fullName}</h3><p className="space__role">{pageCopy.profession}</p>
            <dl>
              <div><dt>{pageCopy.nameLabel}</dt><dd>{pageCopy.fullName}</dd></div>
              <div><dt>{pageCopy.directionLabel}</dt><dd>Python</dd></div>
              <div><dt>{pageCopy.profileLabel}</dt><dd><a href={PROFILE_LINK} target="_blank" rel="noreferrer">github.com/yuiauo ↗</a></dd></div>
            </dl>
            <span className="space__paper-signature" aria-hidden="true">yb.</span>
          </article>
        </div>
      </section>
      <section className="space__links space__width" id="links">
        <div className="space__section-title" data-reveal><span className="space__caption">02 / {pageCopy.elsewhere}</span><h2>{pageCopy.elsewhereTitle}</h2></div>
        <div className="space__link-list" data-reveal>
          <a href={PROFILE_LINK} target="_blank" rel="noreferrer"><div><span>GitHub</span><small>{pageCopy.repositories}</small></div><span aria-hidden="true">↗</span></a>
          <a href={`${PROFILE_LINK}/site-front`} target="_blank" rel="noreferrer"><div><span>site-front</span><small>{pageCopy.repositoryOne}</small></div><span aria-hidden="true">↗</span></a>
          <a href={`${PROFILE_LINK}/my-site-front`} target="_blank" rel="noreferrer"><div><span>my-site-front</span><small>{pageCopy.repositoryTwo}</small></div><span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
    <footer className="space__footer space__width"><span>© {new Date().getFullYear()} {pageCopy.fullName}</span><a href="#top">{pageCopy.topLink}</a></footer>
  </SketchCanvas></>;
};

export default SketchHome;
