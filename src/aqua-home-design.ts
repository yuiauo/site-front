import styled, { createGlobalStyle } from 'styled-components';

const AQUA_THEME = { aqua: '#85ced1', paper: '#fafbf7', ink: '#293d3b', muted: '#61706a' };

export const AquaGlobalStyle = createGlobalStyle`
  * {box-sizing:border-box;}
  html {background:${AQUA_THEME.paper};}
  body {margin:0;font-family:Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased;}
  h1,p {margin:0;}
  a {color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent;}
  button {font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;}
  a:focus-visible,button:focus-visible {outline:2px solid currentColor;outline-offset:6px;}
  ::selection {color:${AQUA_THEME.ink};background:${AQUA_THEME.aqua};}
`;

export const AquaCanvas = styled.div`
  --aqua:${AQUA_THEME.aqua};--paper:${AQUA_THEME.paper};--ink:${AQUA_THEME.ink};--muted:${AQUA_THEME.muted};
  min-height:100svh;display:flex;flex-direction:column;color:var(--ink);background:var(--paper);
  background-image:radial-gradient(#57685712 .5px,transparent .6px);background-size:5px 5px;
  .aqua__width {width:min(1120px,calc(100% - 96px));margin-inline:auto;}
  .aqua__header {display:flex;align-items:center;gap:28px;min-height:104px;}
  .aqua__brand {font:italic 36px Georgia,serif;letter-spacing:-3px;}
  .aqua__brand span {color:#469b9e;}
  .aqua__header-note {font:11px 'Courier New',monospace;letter-spacing:.02em;color:var(--muted);}
  .aqua__navigation {margin-left:auto;font:12px 'Courier New',monospace;}
  .aqua__navigation a {display:flex;gap:12px;align-items:center;padding:12px 0;}
  .aqua__navigation a:hover {text-decoration:underline;text-underline-offset:5px;}
  .aqua__language {display:flex;gap:2px;margin-left:20px;}
  .aqua__language button {border:0;background:transparent;color:var(--muted);font:11px 'Courier New',monospace;padding:10px 8px;}
  .aqua__language button[aria-pressed=true] {color:var(--ink);text-decoration:underline;text-decoration-color:#469b9e;text-underline-offset:6px;}
  .aqua__main {flex:1;display:grid;grid-template-columns:1.15fr 1fr;align-items:center;gap:48px;padding-block:64px 88px;}
  .aqua__hero-copy {min-width:0;position:relative;z-index:1;}
  .aqua__eyebrow {font:12px/1.6 'Courier New',monospace;letter-spacing:.02em;color:var(--muted);}
  h1 {font:400 clamp(64px,6.8vw,88px)/1.08 Georgia,'Times New Roman',serif;letter-spacing:-.045em;margin-block:24px 40px;}
  h1 > span {display:block;}
  h1 em {font-weight:400;position:relative;}
  h1 em::after {content:'';position:absolute;left:0;right:0;bottom:4px;height:12px;background:var(--aqua);opacity:.65;z-index:-1;border-radius:60% 30% 60% 25%;transform:rotate(-2deg);}
  h1 i {font-style:normal;color:#469b9e;}
  .aqua__actions {display:flex;align-items:center;gap:32px;flex-wrap:wrap;}
  .aqua__download {display:flex;align-items:center;justify-content:space-between;gap:24px;padding:16px 20px;min-height:56px;background:var(--aqua);color:var(--ink);border-radius:2px;transition:background .2s;}
  .aqua__download:hover {background:#a0dcda;}
  .aqua__download > span {display:flex;align-items:center;gap:16px;font-size:14px;}
  .aqua__download small {font:10px 'Courier New',monospace;opacity:.65;}
  .aqua__download svg {width:20px;height:20px;flex-shrink:0;}
  .aqua__profile {font-size:13px;display:flex;align-items:center;gap:12px;padding:16px 0;}
  .aqua__profile:hover {text-decoration:underline;text-underline-offset:6px;}
  .aqua__artwork {position:relative;min-width:0;max-width:440px;isolation:isolate;}
  .aqua__artwork > svg {position:relative;display:block;width:100%;color:#526e68;opacity:.65;}
  .aqua__artwork svg text {display:none;}
  .aqua__wash {position:absolute;inset:19% 12% 12% 16%;background:var(--aqua);opacity:.26;border-radius:48% 52% 45% 55%;transform:rotate(-14deg);z-index:-1;}
  .sketch__draw {stroke-dasharray:1;animation:aqua-pencil 2.4s ease both;}
  .aqua__footer {display:flex;justify-content:space-between;gap:24px;padding-block:28px 32px;color:var(--muted);font:10px/1.6 'Courier New',monospace;}
  @keyframes aqua-pencil {from {stroke-dashoffset:1;}to {stroke-dashoffset:0;}}
  @media(max-width:1000px) {
    .aqua__width {width:calc(100% - 64px);}
    .aqua__main {gap:24px;}
    h1 {font-size:clamp(56px,7.6vw,76px);}
    .aqua__actions {gap:20px;}
  }
  @media(max-width:760px) {
    .aqua__width {width:calc(100% - 48px);}
    .aqua__header {min-height:88px;gap:20px;}
    .aqua__header-note {display:none;}
    .aqua__language {margin-left:12px;}
    .aqua__main {grid-template-columns:1fr;padding-block:40px;gap:24px;align-content:center;}
    .aqua__hero-copy {width:100%;max-width:480px;margin-inline:auto;}
    h1 {font-size:clamp(52px,10vw,72px);margin-block:20px 32px;}
    .aqua__artwork {width:clamp(180px,50vw,260px);justify-self:end;margin-right:4%;}
    .aqua__actions {gap:24px;}
    .aqua__footer {padding-block:24px;font-size:10px;}
    .aqua__footer > span:last-child {text-align:right;}
  }
  @media(max-width:380px) {
    .aqua__width {width:calc(100% - 40px);}
    .aqua__download {padding:14px 16px;gap:16px;}
    .aqua__download > span {font-size:13px;gap:12px;}
    .aqua__actions {gap:20px;}
    .aqua__artwork {width:160px;}
    .aqua__footer {gap:16px;}
  }
  @media(prefers-reduced-motion:reduce) {
    .sketch__draw {animation:none;stroke-dashoffset:0;}
    .aqua__download {transition:none;}
  }
`;
