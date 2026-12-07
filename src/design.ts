import styled, { createGlobalStyle } from 'styled-components';

export const DESIGN_TOKENS = { paper: '#f4f4ee', ink: '#1b1e1c', muted: '#686d66', acid: '#dfff00', white: '#fff', soft: '#e8e9e0' };
export const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; scroll-padding-top: 100px; }
  body { margin: 0; background: ${DESIGN_TOKENS.paper}; color: ${DESIGN_TOKENS.ink}; font-family: Arial, Helvetica, sans-serif; -webkit-font-smoothing: antialiased; font-size: 16px; }
  button, input { font: inherit; }
  a { color: inherit; text-decoration: none; }
  button, a, summary { -webkit-tap-highlight-color: transparent; }
  button { cursor: pointer; }
  button:focus-visible, a:focus-visible, summary:focus-visible { outline: 3px solid #707c00; outline-offset: 6px; }
  button:disabled { cursor: default; }
  ::selection { background: ${DESIGN_TOKENS.acid}; color: ${DESIGN_TOKENS.ink}; }
  h1,h2,h3,p { margin: 0; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; } html { scroll-behavior: auto; } }
`;
export const Body = styled.div`overflow: clip;`;
export const PageWidth = styled.div`width: min(1280px, calc(100% - 112px)); margin-inline: auto; @media(max-width: 760px) { width: calc(100% - 40px); }`;
export const HeaderBar = styled.header`
  position: sticky; top: 0; z-index: 20; background: #f4f4eef2; backdrop-filter: blur(16px);
  & > div { min-height: 94px; display: flex; align-items: center; justify-content: space-between; gap: 32px; }
  @media(max-width:760px) { & > div { min-height: 80px; gap: 16px; } }
`;
export const BrandLink = styled.a`
  display: flex; align-items: center; gap: 12px; font-size: 16px; font-weight: 700; white-space: nowrap;
  & > span:first-child { display: grid; place-items: center; background: ${DESIGN_TOKENS.ink}; color: ${DESIGN_TOKENS.acid}; width: 38px; height: 38px; border-radius: 50%; font-size: 14px; letter-spacing: -1px; }
  @media(max-width:480px) { font-size: 14px; gap: 8px; }
  @media(max-width:380px) { & > span:last-child { display:none; } }
`;
export const Navigation = styled.nav<{ $opened: boolean }>`
  display: flex; gap: 30px; align-items: center; font-size: 14px;
  a { padding-block: 12px; transition: opacity .2s; } a:hover { opacity: .5; }
  @media(max-width:920px) { gap: 18px; }
  @media(max-width:760px) { display: ${({ $opened }) => $opened ? 'flex' : 'none'}; position: absolute; top: 80px; left: 0; right: 0; background: ${DESIGN_TOKENS.paper}; padding: 24px; flex-direction: column; align-items: stretch; gap: 4px; box-shadow: 0 12px 12px #1b1e1c0d; a { font-size: 18px; } }
`;
export const HeaderActions = styled.div`display:flex; align-items:center; gap:16px;`;
export const LanguageControl = styled.div`
  display:flex; gap: 2px; border-radius: 30px; background: ${DESIGN_TOKENS.soft}; padding: 4px;
  button { background: transparent; border: 0; font-size: 12px; padding: 7px 9px; border-radius: 20px; color: ${DESIGN_TOKENS.muted}; }
  button[aria-pressed="true"] { background: ${DESIGN_TOKENS.ink}; color: white; }
`;
export const MenuButton = styled.button`display: none; border: 0; background: transparent; padding: 8px; color: inherit; font-size: 24px; @media(max-width:760px) { display:block; }`;
export const Eyebrow = styled.p`font-family: 'Courier New', monospace; font-size: 12px; letter-spacing: .12em; font-weight: 700; line-height: 1.5;`;
export const HeroSection = styled.section`
  position: relative; padding-top: 66px;
  h1 { font-size: clamp(74px, 10.4vw, 148px); font-weight: 800; letter-spacing: -.075em; line-height: .93; margin-top: 32px; position:relative; z-index:2; }
  h1 span { display: block; } h1 span:last-child { display:flex; align-items: center; gap: 28px; }
  @media(max-width:760px) { padding-top: 42px; h1 { font-size: clamp(58px, 13.3vw, 100px); margin-top: 24px; } h1 span:last-child { gap: 12px; } }
  @media(max-width:380px) { h1 { font-size:clamp(40px,13vw,50px); } h1 span:last-child {gap:8px;} }
`;
export const HeroMain = styled.div`position:relative;`;
export const Asterisk = styled.span`
  font-family: Arial, sans-serif; font-size: 1.1em; font-weight: 400; line-height: .6; display: inline-block !important; color: ${DESIGN_TOKENS.ink}; transform: translateY(.14em); position:relative;
  &::before { content:''; position:absolute; background:${DESIGN_TOKENS.acid}; width:.75em; height:.75em; border-radius:50%; z-index:-1; left:-.04em; top:-.05em; }
`;
export const HeroSide = styled.div`
  position:absolute; right: 2px; top: 13px; width: 250px; height: 250px; display:grid; place-items:center;
  @media(max-width:1120px) { width:180px; height:180px; top: -15px; }
  @media(max-width:920px) { display:none; }
`;
export const Orbit = styled.div`
  width: 220px; height: 220px; border:1px solid #c1c6b4; border-radius:50%; display:grid; place-items:center; transform:rotate(-20deg); position:relative;
  &::before { content:''; position:absolute; width:80%; height:100%; border:1px solid #c1c6b4; border-radius:50%; transform:rotate(65deg) scaleX(.48); }
  &::after { content:''; position:absolute; width:100%; height:38%; border:1px solid #c1c6b4; border-radius:50%; transform:rotate(-20deg); }
  b { background:${DESIGN_TOKENS.acid}; width:74px; height:74px; display:grid; place-items:center; border-radius:22px; font-family:'Courier New',monospace; font-size:27px; transform:rotate(20deg); z-index:1; }
  i { position:absolute; width:12px; height:12px; border-radius:50%; background:${DESIGN_TOKENS.ink}; top:24px; right:30px; }
  @media(max-width:1120px) { width:160px; height:160px; b { width:60px; height:60px; } }
`;
export const HeroBottom = styled.div`
  display:grid; grid-template-columns: 1fr 1fr; gap: 70px; align-items:end; margin-top: 46px;
  h2 { font-size: 26px; font-weight:500; letter-spacing:-.04em; margin-bottom: 14px; }
  p { color:${DESIGN_TOKENS.muted}; line-height:1.65; max-width:430px; font-size:17px; }
  & > div:last-child { display:flex; align-items:center; justify-content:flex-end; gap:28px; }
  @media(max-width:760px) { grid-template-columns:1fr; gap:28px; margin-top:32px; & > div:last-child { justify-content:flex-start; flex-wrap:wrap; gap:24px; } h2 {font-size:24px;} }
`;
export const PrimaryLink = styled.a`
  display:inline-flex; align-items:center; justify-content:center; background:${DESIGN_TOKENS.ink}; color:white; padding:19px 28px; border-radius:8px; font-size:14px; font-weight:600; min-height:56px; transition:transform .2s, background .2s;
  &:hover { background:#353c31; transform:translateY(-3px); }
`;
export const TextLink = styled.a`font-size:14px; padding-block:10px; text-decoration:underline; text-underline-offset:6px; text-decoration-color:#b3b7aa; &:hover { text-decoration-color:currentColor; }`;
export const HeroFooter = styled.div`
  display:flex; justify-content:space-between; align-items:center; margin-top:68px; margin-bottom:32px; font-family:'Courier New',monospace; font-size:12px; color:${DESIGN_TOKENS.muted};
  span:last-child { display:flex; gap:10px; align-items:center; } span:last-child::before { content:''; width:5px; height:5px; border-radius:50%; background:currentColor; }
  @media(max-width:760px) { margin-top:48px; font-size:11px; gap:18px; span:last-child {display:none;} }
`;
export const TechBand = styled.div`
  background:${DESIGN_TOKENS.acid}; overflow:hidden; padding:21px 0;
  & > div { display:flex; align-items:center; justify-content:space-between; gap:32px; white-space:nowrap; font-family:'Courier New',monospace; font-size:14px; font-weight:700; }
  i { font-style:normal; font-size:18px; }
  @media(max-width:760px) { & > div { width:max-content; gap:30px; } padding-block:17px; }
`;
export const ContentSection = styled.section`padding-block:100px 0; @media(max-width:760px) { padding-top:68px; }`;
export const SectionHeading = styled.div`
  display:grid; grid-template-columns:1fr 3fr; gap:30px;
  ${Eyebrow} { padding-top:10px; color:${DESIGN_TOKENS.muted}; }
  h2 { font-size:clamp(36px,4.4vw,60px); letter-spacing:-.06em; font-weight:500; line-height:1.08; }
  p:not(${Eyebrow}) { font-size:16px; color:${DESIGN_TOKENS.muted}; margin-top:18px; line-height:1.6; }
  @media(max-width:760px) { grid-template-columns:1fr; gap:20px; }
`;
export const FiltersBar = styled.div`
  display:flex; gap:8px; margin-top:38px; flex-wrap:wrap;
  button { border:0; border-radius:30px; padding:11px 20px; background:transparent; color:${DESIGN_TOKENS.muted}; font-size:14px; }
  button[aria-pressed="true"] { background:${DESIGN_TOKENS.ink}; color:white; }
  button:hover { background:${DESIGN_TOKENS.soft}; color:${DESIGN_TOKENS.ink}; } button[aria-pressed="true"]:hover {background:${DESIGN_TOKENS.ink};color:white;}
`;
export const ProjectGrid = styled.div`display:grid; grid-template-columns:1fr 1fr; gap:28px; margin-top:24px; @media(max-width:760px) {grid-template-columns:1fr; gap:36px;}`;
export const ProjectCard = styled.article`
  min-width:0;
  h3 {font-size:26px; letter-spacing:-.04em; font-weight:500;}
  & > div:last-child {padding:24px 2px 0;}
  p {color:${DESIGN_TOKENS.muted}; font-size:15px; line-height:1.65; max-width:470px; margin-top:12px;}
  button {border:0; padding:12px 0 4px; background:transparent; text-decoration:underline; text-underline-offset:5px; font-size:14px; color:inherit;}
`;
export const ProjectMeta = styled.div`display:flex; align-items:center; justify-content:space-between; gap:16px; span {font-family:'Courier New',monospace; font-size:11px; color:${DESIGN_TOKENS.muted};} @media(max-width:1050px) {flex-direction:column; align-items:flex-start; gap:8px;}`;
export const ProjectArtwork = styled.div<{ $variant: string }>`
  aspect-ratio:1.5; border-radius:14px; overflow:hidden; background:${({ $variant }) => $variant === 'react' ? '#dfe1d6' : '#20241f'}; position:relative; display:grid; place-items:center; padding:38px; transition:transform .3s;
  ${ProjectCard}:hover & {transform:translateY(-4px);}
  @media(max-width:760px) {padding:28px;}
`;
export const BrowserMockup = styled.div`
  width:100%; background:#f8f8f3; border-radius:8px; box-shadow:0 18px 35px #1b1e1c20; transform:rotate(-5deg); padding:16px 24px 28px;
  & > div:first-child {display:flex; gap:4px; margin-bottom:26px; span {width:5px;height:5px;border-radius:50%;background:#c8cabe;} }
  p {font-size:8px;margin:0;font-family:'Courier New',monospace;color:#6b6e65;}
  b {display:block;font-size:clamp(28px,3vw,48px);line-height:.95;letter-spacing:-.07em;font-weight:800;margin-top:12px;}
  em {display:block;width:54px;height:8px;background:${DESIGN_TOKENS.acid};margin-top:20px;}
`;
export const ExperienceMockup = styled.div`
  width:100%; position:relative; transform:rotate(5deg); color:${DESIGN_TOKENS.paper};
  & > span {font-family:'Courier New',monospace;font-size:10px;letter-spacing:.12em;color:#a5aa9d;}
  h4 {font-size:clamp(29px,3.6vw,53px);letter-spacing:-.06em;line-height:1; margin:16px 0 24px;}
  & > div {display:flex;gap:8px;span {font-size:10px;padding:6px 10px;border-radius:20px;background:#393e33;color:#e5e9dc;}}
  strong {position:absolute;right:-6px;top:-18px;color:${DESIGN_TOKENS.acid};font-size:100px;line-height:1;font-weight:400;}
`;
export const AboutPanel = styled.div`
  margin-top:90px; background:${DESIGN_TOKENS.ink}; color:${DESIGN_TOKENS.paper}; border-radius:20px; padding:64px; display:grid; grid-template-columns:1fr 1.5fr; gap:80px; position:relative;
  ${Eyebrow} {color:#a7ad9e;}
  h2 {font-size:clamp(36px,4vw,54px);line-height:1.08;letter-spacing:-.05em;font-weight:500;margin-top:24px;}
  p:not(${Eyebrow}) {font-size:17px;line-height:1.75;color:#c4c8bd;}
  p + p {margin-top:20px;}
  @media(max-width:900px) {padding:40px;gap:40px;grid-template-columns:1fr;}
  @media(max-width:760px) {margin-top:64px;padding:30px 24px;}
`;
export const AboutFacts = styled.dl`
  margin:36px 0 0; display:grid; gap:22px;
  div {display:grid;grid-template-columns:1fr 1.4fr; gap:16px;} dt {color:#a7ad9e;font-family:'Courier New',monospace;font-size:12px;line-height:1.7;} dd {margin:0;font-size:14px;line-height:1.5;}
  @media(max-width:480px) {div {grid-template-columns:1fr;gap:6px;}}
`;
export const Monogram = styled.div`margin-top:36px;color:${DESIGN_TOKENS.acid};font-size:84px;font-weight:700;letter-spacing:-.1em;line-height:1;@media(max-width:900px) {display:none;}`;
export const NotesList = styled.div`
  margin-top:38px;
  details {border-top:1px solid #d4d7cb; padding:0;}
  details:last-child {border-bottom:1px solid #d4d7cb;}
  summary {list-style:none;cursor:pointer;display:grid;grid-template-columns:1fr 3fr auto;gap:30px;align-items:center;min-height:100px;padding-block:24px;}
  summary::-webkit-details-marker {display:none;}
  summary > span:first-child {font-family:'Courier New',monospace;font-size:11px;color:${DESIGN_TOKENS.muted};}
  h3 {font-size:24px;font-weight:500;letter-spacing:-.04em;}
  summary > span:last-child {font-size:28px;font-weight:400;}
  details[open] summary > span:last-child {transform:rotate(45deg);}
  details > p {padding:0 72px 30px 26%;line-height:1.75;color:${DESIGN_TOKENS.muted};font-size:16px;max-width:1000px;}
  @media(max-width:760px) {summary {grid-template-columns:1fr auto;gap:12px;min-height:110px;} summary > span:first-child {grid-column:1 / -1;} h3 {font-size:22px;} details > p {padding:0 10px 28px 0;}}
`;
export const ContactSection = styled.section`
  margin-top:100px;background:${DESIGN_TOKENS.acid};padding-block:66px;
  & > div {display:grid;grid-template-columns:1fr 3fr;gap:30px;}
  h2 {font-size:clamp(40px,5.5vw,76px);font-weight:500;letter-spacing:-.06em;line-height:1.05;max-width:780px;}
  p:not(${Eyebrow}) {margin-top:22px;font-size:17px;line-height:1.65;max-width:480px;}
  ${PrimaryLink} {margin-top:30px;}
  @media(max-width:760px) {margin-top:64px;padding-block:42px;& > div {grid-template-columns:1fr;gap:24px;}}
`;
export const FooterBar = styled.footer`
  padding-block:28px; & > div {display:flex;justify-content:space-between;gap:24px;align-items:center;} p {font-size:12px;color:${DESIGN_TOKENS.muted};line-height:1.6;} a {font-size:12px;} @media(max-width:760px) {& > div {align-items:flex-start;flex-direction:column;gap:14px;}}
`;
export const ProjectDialog = styled.dialog`
  border:0;border-radius:18px;background:${DESIGN_TOKENS.paper};color:${DESIGN_TOKENS.ink};padding:36px;max-width:600px;width:calc(100% - 40px);max-height:85dvh;
  &::backdrop {background:#10150fc2;backdrop-filter:blur(6px);}
  & > button {display:block;margin-left:auto;background:${DESIGN_TOKENS.soft};border:0;border-radius:20px;padding:8px 15px;font-size:14px;}
  h2 {font-size:36px;letter-spacing:-.05em;margin-block:24px 12px;}
  p {font-size:17px;color:${DESIGN_TOKENS.muted};line-height:1.7;}
  ${PrimaryLink} {margin-top:28px;}
`;
