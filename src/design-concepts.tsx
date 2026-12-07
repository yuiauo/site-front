import { useCallback, useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import type { Language } from './content';
import { LANGUAGE_STORAGE, PROFILE_LINK } from './content';
import { DelayedCursor } from './delayed-cursor';
import { ConceptCanvas, ConceptGlobalStyle } from './design-concepts-style';

type ConceptProperties = { conceptNumber: number };

const CONCEPT_COPY = {
  ru: { firstName: 'Юрий', lastName: 'Бакуров', fullName: 'Юрий Бакуров', personal: 'Личное пространство', roleLabel: 'Python-разработчик', download: 'Скачать резюме', fileLabel: 'Резюме в PDF', lightLabel: 'Светлый', darkLabel: 'Тёмный', aquaLabel: 'Аква', chooseLabel: 'Варианты оформления' },
  en: { firstName: 'Yuri', lastName: 'Bakurov', fullName: 'Yuri Bakurov', personal: 'A personal space', roleLabel: 'Python developer', download: 'Download résumé', fileLabel: 'Résumé in PDF', lightLabel: 'Light', darkLabel: 'Dark', aquaLabel: 'Aqua', chooseLabel: 'Design options' },
};
const RESUME_FILE = '/yuri-bakurov-resume.pdf';

const readLanguage = (): Language => {
  try { return localStorage.getItem(LANGUAGE_STORAGE) === 'en' ? 'en' : 'ru'; }
  catch { return 'ru'; }
};

const DesignConcepts = ({ conceptNumber }: ConceptProperties) => {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const pageCopy = CONCEPT_COPY[language];
  const changeLanguage = useCallback((mouseEvent: MouseEvent<HTMLButtonElement>) => setLanguage(mouseEvent.currentTarget.value === 'en' ? 'en' : 'ru'), []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${pageCopy.fullName} · ${conceptNumber.toString().padStart(2, '0')}`;
    try { localStorage.setItem(LANGUAGE_STORAGE, language); } catch { /* Storage is optional. */ }
  }, [language, pageCopy, conceptNumber]);

  return <><ConceptGlobalStyle /><DelayedCursor overlayTarget={null} /><ConceptCanvas data-concept={conceptNumber}>
    <header className="concept__header concept__width">
      <a className="concept__brand" href="/" aria-label={pageCopy.fullName}>yb.</a>
      <span className="concept__header-note">{pageCopy.personal}</span>
      <div className="concept__language"><button value="ru" aria-pressed={language === 'ru'} onClick={changeLanguage}>RU</button><button value="en" aria-pressed={language === 'en'} onClick={changeLanguage}>EN</button></div>
    </header>
    <main className="concept__main concept__width">
      {conceptNumber === 1 ? <>
        <div className="concept__light-title"><p className="concept__eyebrow">{pageCopy.roleLabel}</p><h1><span>{pageCopy.firstName}</span><span>{pageCopy.lastName}<i>.</i></span></h1></div>
        <aside className="concept__light-note" aria-hidden="true"><span>YB /</span><p>{pageCopy.personal}</p><span className="concept__note-arrow">↙</span></aside>
        <div className="concept__light-bottom"><a className="concept__text-link" href={PROFILE_LINK} target="_blank" rel="noreferrer">github.com/yuiauo <span aria-hidden="true">↗</span></a><a className="concept__download" href={RESUME_FILE} download="Yuri-Bakurov-CV.pdf">{pageCopy.download}<span aria-hidden="true">↓</span><small>PDF</small></a></div>
      </> : conceptNumber === 2 ? <>
        <div className="concept__dark-sidebar"><span className="concept__status-dot" aria-hidden="true" /><span>@yuiauo</span></div>
        <div className="concept__dark-content"><p className="concept__eyebrow">{pageCopy.roleLabel}</p><h1>{pageCopy.firstName}<br />{pageCopy.lastName}<span className="concept__caret" aria-hidden="true">_</span></h1><div className="concept__dark-actions"><a className="concept__download" href={RESUME_FILE} download="Yuri-Bakurov-CV.pdf">{pageCopy.download}<span aria-hidden="true">↘</span></a><a className="concept__text-link" href={PROFILE_LINK} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a></div></div>
        <span className="concept__dark-monogram" aria-hidden="true">yb</span>
        <span className="concept__dark-caption">{pageCopy.personal} / {new Date().getFullYear()}</span>
      </> : <>
        <p className="concept__eyebrow">{pageCopy.roleLabel}</p><h1><span>{pageCopy.firstName}</span><em>{pageCopy.lastName}.</em></h1>
        <div className="concept__aqua-bottom"><a className="concept__round-download" href={RESUME_FILE} download="Yuri-Bakurov-CV.pdf"><span>{pageCopy.download}</span><span className="concept__round-arrow" aria-hidden="true">↘</span><small>PDF</small></a><a className="concept__text-link" href={PROFILE_LINK} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a></div>
      </>}
    </main>
    <footer className="concept__footer concept__width"><span>© {new Date().getFullYear()} {pageCopy.fullName}</span><span>{pageCopy.personal}</span></footer>
    <nav className="concept__switcher" aria-label={pageCopy.chooseLabel}>
      <a href="/concept-1" aria-current={conceptNumber === 1 ? 'page' : undefined}>01 <span>{pageCopy.lightLabel}</span></a><a href="/concept-2" aria-current={conceptNumber === 2 ? 'page' : undefined}>02 <span>{pageCopy.darkLabel}</span></a><a href="/concept-3" aria-current={conceptNumber === 3 ? 'page' : undefined}>03 <span>{pageCopy.aquaLabel}</span></a>
    </nav>
  </ConceptCanvas></>;
};

export default DesignConcepts;
