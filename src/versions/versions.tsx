import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import type { Language, ProjectEntry } from '../content';
import { LANGUAGE_STORAGE, PROFILE_LINK, PROJECT_ENTRIES } from '../content';
import { DelayedCursor } from '../delayed-cursor';
import { CartoonMascot, OrbitalDiagram, PixelWorld, SketchPortrait } from './illustrations';
import { useScrollScenes } from './use-scroll-scenes';
import { LabGlobalStyle, VersionCanvas } from './version-design';

type VersionProperties = { versionNumber: number };
type VariantContext = { language: Language };
type ProjectProperties = { projectEntry: ProjectEntry };
type CoinProperties = { coinName: string; onCollect: (coinName: string) => void; collected: boolean };

const LanguageContext = createContext<VariantContext>({ language:'ru' });
const VERSION_NAMES = ['Original', 'Sketchbook', 'Playground', 'Side quest', 'Orbital'];
const SCENE_WORDS = ['IDEA', 'STRUCTURE', 'CODE'];

const readLanguage = (): Language => { try { return localStorage.getItem(LANGUAGE_STORAGE) === 'en' ? 'en' : 'ru'; } catch { return 'ru'; } };
const renderVersionLink = (versionName: string, versionIndex: number) => <a key={versionName} href={versionIndex === 0 ? '/' : `/version-${versionIndex + 1}`} title={versionName} aria-label={versionName}>{String(versionIndex + 1).padStart(2,'0')}<span>{versionName}</span></a>;
const renderProject = (projectEntry: ProjectEntry) => <VariantProject key={projectEntry.projectId} projectEntry={projectEntry} />;
const VariantProject = ({ projectEntry }: ProjectProperties) => {
  const { language } = useContext(LanguageContext);

  return <a className={`lab__project lab__project--${projectEntry.category}`} href={projectEntry.repository} target="_blank" rel="noreferrer" data-reveal>
    <div className="lab__project-art" aria-hidden="true"><span>{projectEntry.category === 'react' ? '{ }' : '< / >'}</span><small>{projectEntry.stack}</small><i /></div>
    <div className="lab__project-copy"><span className="lab__caption">{projectEntry.category === 'react' ? 'REACT / NEXT.JS' : 'VUE / VITE'}</span><h3>{projectEntry.title}</h3><p>{projectEntry.description[language]}</p><b>{language === 'ru' ? 'Открыть репозиторий' : 'View repository'}</b></div>
  </a>;
};
const SketchVersion = () => {
  const { language } = useContext(LanguageContext);
  const russianCopy = language === 'ru';

  return <>
    <section className="sketch__hero lab__width" data-scene>
      <div className="sketch__hero-copy"><p className="lab__caption">YURI BAKUROV — PYTHON DEVELOPER</p><h1>{russianCopy ? <>Всё начинается<br />с <em>наброска.</em></> : <>It all starts<br />with a <em>sketch.</em></>}</h1><p className="lab__intro">{russianCopy ? 'Немного любопытства. Несколько строчек кода. И идея, которая постепенно обретает форму.' : 'A little curiosity. A few lines of code. And an idea slowly finding its shape.'}</p><a className="sketch__link" href="#sketch-process">{russianCopy ? 'Полистаем?' : 'Turn the page?'}</a></div>
      <div className="sketch__portrait"><SketchPortrait /><span className="sketch__annotation">{russianCopy ? 'не финальная версия себя' : 'not the final version of me'}</span></div>
      <div className="sketch__margin-note">{russianCopy ? 'первые мысли всегда на бумаге' : 'first thoughts live on paper'}</div>
    </section>
    <section className="sketch__process" id="sketch-process" data-scene><div className="sketch__sticky lab__width">
      <div className="sketch__process-copy"><span className="lab__caption">{russianCopy ? 'ОТ МЫСЛИ К ФОРМЕ' : 'FROM THOUGHT TO FORM'}</span><h2>{russianCopy ? <>Сначала —<br /><em>простые линии.</em></> : <>Simple lines.<br /><em>To begin with.</em></>}</h2><p>{russianCopy ? 'Прокрути ещё немного. Наброски собираются в структуру — так же, как разрозненные идеи собираются в проект.' : 'Keep scrolling. Sketches fall into a structure, just as scattered ideas become a project.'}</p></div>
      <div className="sketch__paper-stack" aria-hidden="true"><div className="sketch__sheet sketch__sheet--back"><span>01 / THINK</span><div className="sketch__scribble">what if…</div><svg viewBox="0 0 300 120"><path d="M15 80Q45 0 80 60T150 50T230 70T290 20" /></svg></div><div className="sketch__sheet sketch__sheet--middle"><span>02 / CONNECT</span><div className="sketch__wireframe"><i /><i /><i /></div></div><div className="sketch__sheet sketch__sheet--front"><span>03 / BUILD</span><pre>{'idea = Sketch()\n\nwhile curious:\n    idea.refine()\n\nreturn something_real'}</pre><b>hello, world.</b></div></div>
    </div></section>
    <section className="sketch__projects lab__width" id="projects"><div className="lab__section-head" data-reveal><span className="lab__caption">{russianCopy ? 'ЛИСТЫ ИЗ БЛОКНОТА' : 'PAGES FROM THE NOTEBOOK'}</span><h2>{russianCopy ? 'То, что уже обрело форму.' : 'Ideas that found their form.'}</h2></div><div className="lab__project-grid">{PROJECT_ENTRIES.map(renderProject)}</div></section>
    <section className="sketch__outro lab__width" data-scene><span className="lab__caption" data-reveal>{russianCopy ? 'СВОБОДНОЕ МЕСТО ДЛЯ СЛЕДУЮЩЕЙ ИДЕИ' : 'ROOM FOR THE NEXT IDEA'}</span><h2 data-reveal>{russianCopy ? <>Продолжение<br /><em>следует.</em></> : <>To be<br /><em>continued.</em></>}</h2><a href={PROFILE_LINK} target="_blank" rel="noreferrer" className="sketch__link">GitHub / @yuiauo</a><svg className="sketch__closing-line" viewBox="0 0 1000 80" aria-hidden="true"><path pathLength="1" d="M10 55Q210 10 480 45T990 35M80 66Q500 30 930 54" /></svg></section>
  </>;
};
const CartoonVersion = () => {
  const { language } = useContext(LanguageContext);
  const [excitedMood, setExcitedMood] = useState(false);
  const russianCopy = language === 'ru';
  const toggleMascot = useCallback(() => setExcitedMood((previousMood) => !previousMood), []);

  return <>
    <section className="toon__hero" data-scene><div className="lab__width toon__hero-inner"><div className="toon__hero-copy"><p className="lab__caption">{russianCopy ? 'ПРИВЕТ! Я ЮРИЙ. И Я ДЕЛАЮ ШТУКИ.' : 'HEY! I’M YURI. I MAKE THINGS.'}</p><h1>{russianCopy ? <>Серьёзно<br />о коде.<br /><em>С улыбкой.</em></> : <>Serious<br />about code.<br /><em>Not myself.</em></>}</h1><p>{russianCopy ? 'Python-разработчик, немного экспериментатор и большой поклонник любопытства.' : 'Python developer, occasional experimenter, and a big fan of staying curious.'}</p><a className="lab__button" href="#toon-story">{russianCopy ? 'Погнали смотреть' : 'Let’s explore'}</a></div>
      <div className={`toon__mascot-scene ${excitedMood ? 'toon__mascot-scene--excited' : ''}`}><div className="toon__bubble">{excitedMood ? (russianCopy ? 'Вот это вайб!' : 'Now that’s a vibe!') : 'hello, human!'}</div><CartoonMascot excited={excitedMood} /><button className="toon__mood" onClick={toggleMascot} aria-pressed={excitedMood}>{russianCopy ? 'Нажми. Я не кусаюсь.' : 'Click me. I don’t bite.'}</button><span className="toon__sticker toon__sticker--code">&lt;good vibes /&gt;</span><span className="toon__sticker toon__sticker--star" aria-hidden="true">✳</span></div></div><div className="toon__hill" /></section>
    <div className="toon__marquee" aria-hidden="true"><div>{[...SCENE_WORDS,...SCENE_WORDS].map((sceneWord, wordIndex) => <span key={`${sceneWord}-${wordIndex}`}>{sceneWord}<i>✳</i></span>)}</div></div>
    <section className="toon__story lab__width" id="toon-story" data-scene><div className="toon__story-character"><CartoonMascot excited /><div className="toon__story-badge">{russianCopy ? 'Всё получится!' : 'You got this!'}</div></div><div className="toon__story-steps"><article data-reveal><span className="lab__caption">{russianCopy ? 'ЛЮБОПЫТСТВО' : 'CURIOSITY'}</span><h2>{russianCopy ? 'А что, если попробовать?' : 'What if we just try?'}</h2><p>{russianCopy ? 'Мои проекты начинаются с этого вопроса. Не с идеального плана, а с желания понять, как всё устроено.' : 'That’s how my projects begin. Not with a perfect plan, but with a wish to understand how things work.'}</p></article><article data-reveal><span className="lab__caption">{russianCopy ? 'ЭКСПЕРИМЕНТ' : 'EXPERIMENT'}</span><h2>{russianCopy ? 'Собрать. Сломать. Собрать лучше.' : 'Build it. Break it. Build it better.'}</h2><p>{russianCopy ? 'В одном проекте — Vue, в другом — React. Разные инструменты, одно удовольствие: делать идею осязаемой.' : 'Vue in one project. React in another. Different tools, same joy: making an idea tangible.'}</p></article><article data-reveal><span className="lab__caption">{russianCopy ? 'ХАРАКТЕР' : 'CHARACTER'}</span><h2>{russianCopy ? 'У кода тоже есть настроение.' : 'Code can have a personality.'}</h2><p>{russianCopy ? 'Например, этот маленький зелёный друг. Серьёзному сайту иногда просто нужна хорошая компания.' : 'Like this little green friend. Sometimes a serious website just needs good company.'}</p></article></div></section>
    <section className="toon__projects" id="projects"><div className="lab__width"><div className="lab__section-head" data-reveal><span className="lab__caption">{russianCopy ? 'МОЯ ПЕСОЧНИЦА' : 'MY PLAYGROUND'}</span><h2>{russianCopy ? 'Сделано из любопытства.' : 'Built out of curiosity.'}</h2></div><div className="lab__project-grid">{PROJECT_ENTRIES.map(renderProject)}</div></div></section>
    <section className="toon__contact" data-scene><div className="lab__width"><span className="toon__contact-star" aria-hidden="true">✳</span><h2 data-reveal>{russianCopy ? <>Ну что,<br />подружимся?</> : <>Let’s make<br />something fun.</>}</h2><a className="lab__button" href={PROFILE_LINK} target="_blank" rel="noreferrer">{russianCopy ? 'Заглянуть в GitHub' : 'Find me on GitHub'}</a><p>{russianCopy ? 'Юрий Бакуров / Python Developer / немного хорошего настроения' : 'Yuri Bakurov / Python Developer / a little bit of good energy'}</p></div></section>
  </>;
};
const CollectibleCoin = ({ coinName, onCollect, collected }: CoinProperties) => {
  const { language } = useContext(LanguageContext);
  const collectCoin = useCallback(() => onCollect(coinName), [coinName,onCollect]);

  return <button className={`game__coin ${collected ? 'game__coin--collected' : ''}`} onClick={collectCoin} disabled={collected} aria-label={collected ? (language === 'ru' ? 'Монета собрана' : 'Coin collected') : `${language === 'ru' ? 'Собрать монету' : 'Collect coin'}: ${coinName}`}><span aria-hidden="true">{collected ? '✓' : '$'}</span><small>{collected ? '+100 XP' : language === 'ru' ? 'ЗАБЕРИ МЕНЯ' : 'COLLECT ME'}</small></button>;
};
const GameVersion = () => {
  const { language } = useContext(LanguageContext);
  const [collectedCoins, setCollectedCoins] = useState<string[]>([]);
  const russianCopy = language === 'ru';
  const totalExperience = collectedCoins.length * 100;
  const collectCoin = useCallback((coinName: string) => setCollectedCoins((previousCoins) => previousCoins.includes(coinName) ? previousCoins : [...previousCoins,coinName]), []);

  return <>
    <div className="game__hud lab__width"><span>PLAYER: YURI</span><div><span>LVL {collectedCoins.length === 3 ? '02' : '01'}</span><meter value={totalExperience} min={0} max={300} aria-label="Experience" /><span aria-live="polite">{totalExperience}/300 XP</span></div></div>
    <section className="game__hero lab__width" data-scene><div className="game__hero-copy"><p className="lab__caption">PYTHON DEVELOPER / PORTFOLIO QUEST</p><h1>{russianCopy ? <>НОВЫЙ<br /><em>УРОВЕНЬ.</em></> : <>NEXT<br /><em>LEVEL.</em></>}</h1><p>{russianCopy ? 'Я Юрий. Пишу код, исследую веб и собираю проекты. Добро пожаловать в мою маленькую вселенную.' : 'I’m Yuri. I write code, explore the web, and build projects. Welcome to my little universe.'}</p><a className="lab__button" href="#game-map">{russianCopy ? 'Начать путешествие' : 'Start adventure'}</a><span className="game__hint">{russianCopy ? 'ПРОКРУЧИВАЙ И СОБЕРИ 3 МОНЕТЫ' : 'SCROLL TO EXPLORE. COLLECT 3 COINS.'}</span></div><div className="game__world"><PixelWorld /><CollectibleCoin coinName="spawn" onCollect={collectCoin} collected={collectedCoins.includes('spawn')} /></div></section>
    <section className="game__map-section" id="game-map" data-scene><div className="game__map-sticky lab__width"><div><span className="lab__caption">WORLD MAP / SCROLL TO TRAVEL</span><h2>{russianCopy ? 'Каждый проект — новый квест.' : 'Every project is a new quest.'}</h2><p>{russianCopy ? 'От первой идеи до работающего интерфейса. Двигайся по карте вниз — маленькие шаги складываются в большой путь.' : 'From a first idea to a working interface. Travel down the map: small steps make a longer journey.'}</p><CollectibleCoin coinName="explore" onCollect={collectCoin} collected={collectedCoins.includes('explore')} /></div><div className="game__map"><svg viewBox="0 0 500 500" aria-hidden="true"><path className="game__map-track" d="M80 75H360V210H150V345H410V440" /><path className="game__map-progress" data-travel-path pathLength="1" d="M80 75H360V210H150V345H410V440" /><g data-path-traveler><rect x="-8" y="-8" width="16" height="16" fill="#ffe07b" stroke="#9d6d2c" strokeWidth="4" /></g></svg><span className="game__map-node game__map-node--one">01<small>SPAWN</small></span><span className="game__map-node game__map-node--two">02<small>EXPLORE</small></span><span className="game__map-node game__map-node--three">03<small>BUILD</small></span><span className="game__map-node game__map-node--four">04<small>SHIP</small></span></div></div></section>
    <section className="game__quests lab__width" id="projects"><div className="lab__section-head" data-reveal><span className="lab__caption">QUEST LOG / OPEN SOURCE</span><h2>{russianCopy ? 'Открытые квесты.' : 'Open quests.'}</h2><p>{russianCopy ? 'Два настоящих репозитория. Загляни под капот.' : 'Two real repositories. Take a look under the hood.'}</p></div><div className="lab__project-grid">{PROJECT_ENTRIES.map(renderProject)}</div></section>
    <section className={`game__finish ${collectedCoins.length === 3 ? 'game__finish--complete' : ''}`} data-scene><div className="lab__width"><span className="lab__caption">FINAL CHECKPOINT</span><CollectibleCoin coinName="finish" onCollect={collectCoin} collected={collectedCoins.includes('finish')} /><h2 aria-live="polite">{collectedCoins.length === 3 ? 'LEVEL UP!' : russianCopy ? 'СОХРАНИМ ПРОГРЕСС?' : 'SAVE YOUR PROGRESS?'}</h2><p>{collectedCoins.length === 3 ? (russianCopy ? 'Достижение открыто: исследователь личных вселенных.' : 'Achievement unlocked: explorer of personal universes.') : (russianCopy ? 'Собери все монеты — и откроешь маленькое достижение.' : 'Collect every coin to unlock a small achievement.')}</p><a className="lab__button" href={PROFILE_LINK} target="_blank" rel="noreferrer">{russianCopy ? 'Найти меня в GitHub' : 'Find me on GitHub'}</a></div></section>
  </>;
};
const OrbitalVersion = () => {
  const { language } = useContext(LanguageContext);
  const russianCopy = language === 'ru';

  return <>
    <section className="orbit__hero lab__width" data-scene><div className="orbit__hero-orb"><OrbitalDiagram /></div><p className="lab__caption">YURI BAKUROV / INDEPENDENT WEB EXPLORATIONS</p><h1>{russianCopy ? <>Логика<br /><em>в движении.</em></> : <>Logic,<br /><em>in motion.</em></>}</h1><div className="orbit__hero-bottom"><p>{russianCopy ? 'Python-разработчик. Исследую пространство между идеей и её воплощением.' : 'Python developer. Exploring the space between an idea and its execution.'}</p><a href="#orbit-signal">{russianCopy ? 'Следуй за сигналом' : 'Follow the signal'}<span aria-hidden="true">⌁</span></a></div><span className="orbit__coordinate" aria-hidden="true">[ PERSONAL UNIVERSE / EST. IN CODE ]</span></section>
    <section className="orbit__signal" id="orbit-signal" data-scene><div className="orbit__signal-sticky"><div className="orbit__signal-orb" aria-hidden="true"><OrbitalDiagram /></div><div className="orbit__signal-copy"><p className="lab__caption">{russianCopy ? 'ТРИ ТОЧКИ ОДНОЙ ОРБИТЫ' : 'THREE POINTS ON THE SAME ORBIT'}</p><h2><span>{russianCopy ? 'Любопытство.' : 'Curiosity.'}</span><span>{russianCopy ? 'Структура.' : 'Structure.'}</span><span>{russianCopy ? 'Движение.' : 'Motion.'}</span></h2><p>{russianCopy ? 'Любопытство задаёт вопрос. Код придаёт форму. Эксперимент двигает дальше.' : 'Curiosity asks the question. Code gives it form. Experiment moves it forward.'}</p></div></div></section>
    <section className="orbit__horizontal" id="projects" data-scene><div className="orbit__horizontal-sticky"><div className="lab__width"><span className="lab__caption">SELECTED EXPERIMENTS / KEEP SCROLLING</span><h2>{russianCopy ? 'На моей орбите.' : 'In my orbit.'}</h2></div><div className="orbit__project-track">{PROJECT_ENTRIES.map(renderProject)}<div className="orbit__end-card"><span aria-hidden="true">✳</span><p>{russianCopy ? 'Следующая идея уже где-то рядом.' : 'The next idea is already somewhere close.'}</p></div></div></div></section>
    <section className="orbit__contact lab__width" data-scene><span className="lab__caption" data-reveal>{russianCopy ? 'КОНЕЦ СТРАНИЦЫ. НАЧАЛО РАЗГОВОРА.' : 'END OF PAGE. START OF A CONVERSATION.'}</span><h2 data-reveal>{russianCopy ? <>Останемся<br /><em>на связи.</em></> : <>Stay<br /><em>in orbit.</em></>}</h2><a href={PROFILE_LINK} target="_blank" rel="noreferrer">github.com/yuiauo</a><div className="orbit__footer-note"><span>YURI BAKUROV / PYTHON DEVELOPER</span><span>THANK YOU FOR EXPLORING</span></div></section>
  </>;
};

const AlternateVersions = ({ versionNumber }: VersionProperties) => {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const containerRef = useScrollScenes();
  const themeName = ['','','sketch','toon','game','orbit'][versionNumber];
  const changeLanguage = useCallback((mouseEvent: MouseEvent<HTMLButtonElement>) => setLanguage(mouseEvent.currentTarget.value === 'en' ? 'en' : 'ru'), []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${VERSION_NAMES[versionNumber - 1]} · Yuri Bakurov`;
    document.querySelector('meta[name="description"]')?.setAttribute('content',language === 'ru' ? `Юрий Бакуров — Python Developer. ${VERSION_NAMES[versionNumber - 1]}: экспериментальная версия личного сайта.` : `Yuri Bakurov — Python Developer. ${VERSION_NAMES[versionNumber - 1]}: an experimental personal website.`);
    try { localStorage.setItem(LANGUAGE_STORAGE,language); } catch { /* Keep language usable without storage. */ }
  }, [language,versionNumber]);

  return <LanguageContext.Provider value={{language}}><LabGlobalStyle /><DelayedCursor overlayTarget={null} /><VersionCanvas ref={containerRef} data-version={themeName} id="top">
    <div className="lab__progress" aria-hidden="true" />
    <header className="lab__header lab__width"><a className="lab__brand" href="/">yb<span>.</span></a><a className="lab__identity" href="#top">{language === 'ru' ? 'Юрий Бакуров' : 'Yuri Bakurov'}<small>Python Developer</small></a><nav className="lab__navigation" aria-label={language === 'ru' ? 'Навигация' : 'Navigation'}><a href="#projects">{language === 'ru' ? 'Проекты' : 'Projects'}</a><a href={PROFILE_LINK} target="_blank" rel="noreferrer">GitHub</a></nav><div className="lab__language"><button value="ru" aria-pressed={language === 'ru'} onClick={changeLanguage}>RU</button><button value="en" aria-pressed={language === 'en'} onClick={changeLanguage}>EN</button></div></header>
    <main>{versionNumber === 2 ? <SketchVersion /> : versionNumber === 3 ? <CartoonVersion /> : versionNumber === 4 ? <GameVersion /> : <OrbitalVersion />}</main>
    <nav className="lab__versions" aria-label={language === 'ru' ? 'Версии дизайна' : 'Design versions'} data-current={versionNumber}>{VERSION_NAMES.map(renderVersionLink)}</nav>
    <footer className="lab__footer lab__width"><span>© {new Date().getFullYear()} Yuri Bakurov</span><a href="#top">{language === 'ru' ? 'В начало' : 'Back to top'}</a><span>{VERSION_NAMES[versionNumber - 1]} / 0{versionNumber}</span></footer>
  </VersionCanvas></LanguageContext.Provider>;
};

export default AlternateVersions;
