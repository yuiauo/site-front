import { useCallback, useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import type { Language } from './content';
import { LANGUAGE_STORAGE, PROFILE_LINK } from './content';
import { DelayedCursor } from './delayed-cursor';
import { OptionsCanvas, OptionsGlobalStyle } from './aqua-options-style';

type OptionsProperties = { optionNumber: number };

const RESUME_FILE = '/yuri-bakurov-resume.pdf';
const OPTIONS_COPY = {
  ru: { firstName: 'Юрий', lastName: 'Бакуров', fullName: 'Юрий Бакуров', personal: 'Личное пространство', roleLabel: 'Python-разработчик', download: 'Скачать резюме', resumeLabel: 'Резюме', downloadHint: 'PDF · скачать', githubHint: 'Репозитории и код', cardLabel: 'Визитка', indexLabel: 'Оглавление', filesLabel: 'Файлы', chooseLabel: 'Варианты дизайна', folderLabel: 'Личное', itemsLabel: '2 файла', fileLabel: 'Документ PDF', linksLabel: 'Ссылки' },
  en: { firstName: 'Yuri', lastName: 'Bakurov', fullName: 'Yuri Bakurov', personal: 'A personal space', roleLabel: 'Python developer', download: 'Download résumé', resumeLabel: 'Résumé', downloadHint: 'PDF · download', githubHint: 'Repositories and code', cardLabel: 'Card', indexLabel: 'Index', filesLabel: 'Files', chooseLabel: 'Design options', folderLabel: 'Personal', itemsLabel: '2 files', fileLabel: 'PDF document', linksLabel: 'Links' },
};

const readLanguage = (): Language => {
  try { return localStorage.getItem(LANGUAGE_STORAGE) === 'en' ? 'en' : 'ru'; }
  catch { return 'ru'; }
};

const ResumeSymbol = () => <svg viewBox="0 0 96 112" fill="none" aria-hidden="true"><path d="M18 4h38l24 24v78H18Z" fill="#f8faf5" stroke="currentColor" strokeWidth="2" /><path d="M56 4v24h24M30 45h36M30 55h24" stroke="currentColor" strokeWidth="2" /><rect x="8" y="70" width="59" height="26" rx="4" fill="#204d4d" /><text x="19" y="88" fill="#d7eded" fontFamily="Arial,sans-serif" fontSize="14">PDF</text></svg>;
const FolderSymbol = () => <svg viewBox="0 0 112 100" fill="none" aria-hidden="true"><path d="M8 20V11h35l11 12h50v63H8Z" fill="#5da8a9" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M8 35h96l-9 55H2Z" fill="#b5e0dc" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="m40 53-10 9 10 9m30-18 10 9-10 9m-11-22-8 27" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

const AquaOptions = ({ optionNumber }: OptionsProperties) => {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const pageCopy = OPTIONS_COPY[language];
  const changeLanguage = useCallback((mouseEvent: MouseEvent<HTMLButtonElement>) => setLanguage(mouseEvent.currentTarget.value === 'en' ? 'en' : 'ru'), []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${pageCopy.fullName} / ${[pageCopy.cardLabel, pageCopy.indexLabel, pageCopy.filesLabel][optionNumber - 1]}`;
    try { localStorage.setItem(LANGUAGE_STORAGE, language); } catch { /* Storage is optional. */ }
  }, [language, pageCopy, optionNumber]);

  return <><OptionsGlobalStyle /><DelayedCursor overlayTarget={null} /><OptionsCanvas data-option={optionNumber}>
    <header className="options__header options__width"><a href="/concept-3" className="options__brand" aria-label={pageCopy.personal}>yb.</a><span className="options__header-note">{pageCopy.personal}</span><div className="options__language"><button value="ru" aria-pressed={language === 'ru'} onClick={changeLanguage}>RU</button><button value="en" aria-pressed={language === 'en'} onClick={changeLanguage}>EN</button></div></header>
    <main className="options__main options__width">
      {optionNumber === 1 ? <article className="options__card">
        <div className="options__card-top"><span className="options__small">{pageCopy.personal}</span><span className="options__card-mark" aria-hidden="true">yb.</span></div>
        <div className="options__card-identity"><h1>{pageCopy.firstName}<br />{pageCopy.lastName}</h1><p>{pageCopy.roleLabel}</p></div>
        <div className="options__card-links"><a href={RESUME_FILE} download="Yuri-Bakurov-CV.pdf"><span>{pageCopy.download}<small>PDF</small></span><span aria-hidden="true">↓</span></a><a href={PROFILE_LINK} target="_blank" rel="noreferrer"><span>GitHub<small>@yuiauo</small></span><span aria-hidden="true">↗</span></a></div>
      </article> : optionNumber === 2 ? <div className="options__index">
        <div className="options__index-identity"><span className="options__small">{pageCopy.personal}</span><h1>{pageCopy.firstName}<br /><em>{pageCopy.lastName}.</em></h1><p>{pageCopy.roleLabel}</p></div>
        <nav className="options__index-links" aria-label={pageCopy.linksLabel}><a href={RESUME_FILE} download="Yuri-Bakurov-CV.pdf"><span className="options__index-number">01</span><span className="options__index-copy"><span>{pageCopy.resumeLabel}</span><small>{pageCopy.downloadHint}</small></span><span className="options__index-arrow" aria-hidden="true">↓</span></a><a href={PROFILE_LINK} target="_blank" rel="noreferrer"><span className="options__index-number">02</span><span className="options__index-copy"><span>GitHub</span><small>{pageCopy.githubHint}</small></span><span className="options__index-arrow" aria-hidden="true">↗</span></a></nav>
      </div> : <div className="options__desktop">
        <div className="options__desktop-identity"><h1>{pageCopy.fullName}<span aria-hidden="true">.</span></h1><p>{pageCopy.roleLabel}</p></div>
        <div className="options__window"><div className="options__window-bar"><span className="options__window-dots" aria-hidden="true"><i /><i /><i /></span><span>{pageCopy.folderLabel}</span><span className="options__window-count">{pageCopy.itemsLabel}</span></div><div className="options__window-content"><aside className="options__window-sidebar"><span className="options__sidebar-current"><span aria-hidden="true">⌂</span>{pageCopy.folderLabel}</span><small>yuiauo</small></aside><nav className="options__files" aria-label={pageCopy.linksLabel}><a href={RESUME_FILE} download="Yuri-Bakurov-CV.pdf"><ResumeSymbol /><span>{pageCopy.resumeLabel}<small>{pageCopy.fileLabel} ↓</small></span></a><a href={PROFILE_LINK} target="_blank" rel="noreferrer"><FolderSymbol /><span>GitHub<small>{pageCopy.githubHint} ↗</small></span></a></nav></div></div>
      </div>}
    </main>
    <footer className="options__footer options__width"><span>© {new Date().getFullYear()} {pageCopy.fullName}</span><a href={PROFILE_LINK} target="_blank" rel="noreferrer">@yuiauo ↗</a></footer>
    <nav className="options__switcher" aria-label={pageCopy.chooseLabel}><a href="/aqua-1" aria-current={optionNumber === 1 ? 'page' : undefined}><span>01</span>{pageCopy.cardLabel}</a><a href="/aqua-2" aria-current={optionNumber === 2 ? 'page' : undefined}><span>02</span>{pageCopy.indexLabel}</a><a href="/aqua-3" aria-current={optionNumber === 3 ? 'page' : undefined}><span>03</span>{pageCopy.filesLabel}</a></nav>
  </OptionsCanvas></>;
};

export default AquaOptions;
