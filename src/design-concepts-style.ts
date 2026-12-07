import styled, { createGlobalStyle } from 'styled-components';

const CONCEPT_THEME = { aqua: '#85ced1', ink: '#152c2d', paper: '#f6f6f0', dark: '#111b1b', muted: '#a6b9b4' };

export const ConceptGlobalStyle = createGlobalStyle`
  * {box-sizing:border-box;}
  body {margin:0;font-family:Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased;}
  h1,p {margin:0;} a {color:inherit;text-decoration:none;} button {font:inherit;cursor:pointer;}
  a:focus-visible,button:focus-visible {outline:2px solid currentColor;outline-offset:6px;}
  ::selection {background:#85ced1;color:#152c2d;}
`;

export const ConceptCanvas = styled.div`
  --aqua:${CONCEPT_THEME.aqua};--ink:${CONCEPT_THEME.ink};--paper:${CONCEPT_THEME.paper};
  min-height:100svh;display:flex;flex-direction:column;overflow:clip;
  .concept__width {width:min(1280px,calc(100% - 96px));margin-inline:auto;}
  .concept__header {display:flex;align-items:center;min-height:104px;gap:32px;}
  .concept__brand {font-size:32px;letter-spacing:-3px;font-weight:700;}
  .concept__header-note {font-size:12px;}
  .concept__language {margin-left:auto;display:flex;gap:4px;}
  .concept__language button {padding:10px 8px;color:inherit;background:transparent;border:0;opacity:.5;font-size:11px;}
  .concept__language button[aria-pressed=true] {opacity:1;text-decoration:underline;text-underline-offset:6px;}
  .concept__main {flex:1;min-width:0;position:relative;}
  .concept__eyebrow {font-size:13px;line-height:1.7;}
  .concept__text-link {display:inline-flex;align-items:center;gap:24px;font-size:14px;padding-block:16px;}
  .concept__text-link:hover {text-decoration:underline;text-underline-offset:6px;}
  .concept__download {display:inline-flex;align-items:center;gap:32px;padding:20px 24px;min-height:60px;font-size:14px;}
  .concept__download > span {font-size:24px;line-height:1;}
  .concept__download small {font-size:10px;opacity:.5;}
  .concept__footer {display:flex;justify-content:space-between;gap:24px;padding-block:32px 104px;font-size:10px;opacity:.65;}
  .concept__switcher {position:fixed;z-index:100;bottom:20px;left:50%;transform:translateX(-50%);display:flex;padding:5px;background:#fff;color:#152c2d;border-radius:12px;box-shadow:0 6px 30px #0002;gap:4px;font:12px Arial,sans-serif;}
  .concept__switcher a {padding:12px 16px;display:flex;gap:10px;border-radius:8px;white-space:nowrap;}
  .concept__switcher a[aria-current=page] {background:#152c2d;color:#f6f6f0;}
  .concept__switcher a:hover {background:#dcefed;color:#152c2d;}
  &[data-concept="1"] {
    background:var(--paper);color:var(--ink);
    .concept__main {display:grid;grid-template-columns:1fr 300px;align-content:center;gap:40px 72px;padding-block:48px 64px;}
    .concept__eyebrow {margin-bottom:24px;}
    h1 {font-size:clamp(72px,8vw,112px);font-weight:500;letter-spacing:-.065em;line-height:.98;}
    h1 > span {display:block;} h1 > span:first-child {font:italic 1.1em/.98 Georgia,serif;letter-spacing:-.07em;}
    h1 > span:last-child {margin-top:12px;} h1 i {font-style:normal;color:#448c8f;}
    .concept__light-note {background:var(--aqua);align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;padding:32px;min-height:300px;transform:rotate(3deg);}
    .concept__light-note > span:first-child {font-size:12px;}
    .concept__light-note p {font:italic 38px/1.1 Georgia,serif;letter-spacing:-.04em;max-width:220px;margin-block:40px;}
    .concept__note-arrow {font-size:48px;line-height:1;align-self:flex-end;}
    .concept__light-bottom {grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:16px;}
    .concept__download {background:var(--ink);color:var(--paper);}
    .concept__download:hover {background:#2e5353;}
  }
  &[data-concept="2"] {
    background:${CONCEPT_THEME.dark};color:#e6ede5;font-family:'Courier New',monospace;
    .concept__header-note,.concept__footer {color:${CONCEPT_THEME.muted};}
    .concept__main {display:grid;grid-template-columns:160px 1fr;align-content:center;gap:40px;padding-block:64px 72px;}
    .concept__dark-sidebar {font-size:10px;letter-spacing:.06em;color:var(--aqua);display:flex;align-items:center;gap:12px;align-self:start;padding-top:8px;}
    .concept__status-dot {display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--aqua);}
    .concept__dark-content {position:relative;z-index:1;}
    .concept__eyebrow {font-size:12px;color:${CONCEPT_THEME.muted};}
    h1 {font-size:clamp(56px,6vw,88px);font-weight:400;line-height:1.12;letter-spacing:-.07em;margin-block:28px 40px;}
    .concept__caret {color:var(--aqua);}
    .concept__dark-actions {display:flex;gap:40px;align-items:center;flex-wrap:wrap;}
    .concept__download {background:var(--aqua);color:var(--ink);font-family:Arial,sans-serif;}
    .concept__download:hover {background:#afe3e1;}
    .concept__dark-monogram {position:absolute;right:-48px;top:50%;transform:translateY(-55%);font:700 clamp(240px,36vw,520px)/1 Arial,sans-serif;letter-spacing:-.12em;color:#1b2b2b;user-select:none;}
    .concept__dark-caption {grid-column:2;font-size:10px;color:${CONCEPT_THEME.muted};margin-top:40px;}
  }
  &[data-concept="3"] {
    background:var(--aqua);color:var(--ink);
    .concept__brand {font:italic 36px Georgia,serif;letter-spacing:-3px;}
    .concept__main {display:flex;flex-direction:column;justify-content:center;padding-block:40px 64px;}
    .concept__eyebrow {align-self:flex-end;font-size:12px;}
    h1 {font:400 clamp(80px,9vw,132px)/.95 Georgia,serif;letter-spacing:-.06em;margin-block:32px 40px;}
    h1 > span {display:block;} h1 em {font-weight:400;display:block;margin-left:16%;}
    .concept__aqua-bottom {display:flex;align-items:end;justify-content:space-between;gap:32px;}
    .concept__round-download {width:156px;height:156px;border-radius:50%;background:var(--ink);color:#d9eeea;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8px;transform:rotate(-10deg);transition:transform .25s;}
    .concept__round-download > span:first-child {font-size:13px;max-width:100px;text-align:center;line-height:1.4;}
    .concept__round-arrow {font-size:32px;line-height:1;}
    .concept__round-download small {font-size:9px;opacity:.6;}
    .concept__round-download:hover {transform:rotate(0);}
    .concept__text-link {font-size:18px;}
  }
  @media(max-width:1000px) {
    .concept__width {width:calc(100% - 64px);}
    &[data-concept="1"] {.concept__main {grid-template-columns:1fr 220px;gap:40px;} .concept__light-note {padding:24px;min-height:260px;} .concept__light-note p {font-size:32px;} h1 {font-size:clamp(64px,8.4vw,90px);}}
    &[data-concept="2"] {.concept__main {grid-template-columns:100px 1fr;gap:28px;}.concept__dark-sidebar {font-size:8px;gap:8px;}}
  }
  @media(max-width:700px) {
    .concept__width {width:calc(100% - 40px);}
    .concept__header {min-height:88px;gap:20px;}
    .concept__header-note {font-size:10px;}
    .concept__brand {font-size:28px;}
    .concept__switcher {bottom:12px;gap:0;}
    .concept__switcher a {padding:12px 10px;gap:6px;font-size:11px;}
    .concept__footer {padding-block:24px 96px;font-size:9px;}
    .concept__footer > span:last-child {text-align:right;}
    &[data-concept="1"] {
      .concept__main {grid-template-columns:1fr;gap:32px;padding-block:32px 40px;}
      h1 {font-size:clamp(58px,13vw,90px);}
      .concept__light-note {min-height:0;flex-direction:row;gap:20px;align-items:center;padding:24px;transform:rotate(1deg);}
      .concept__light-note > span:first-child {display:none;}.concept__light-note p {font-size:28px;margin:0;max-width:180px;}.concept__note-arrow {font-size:36px;align-self:center;}
      .concept__light-bottom {flex-wrap:wrap;gap:16px;margin-top:0;}
      .concept__text-link {font-size:12px;}.concept__download {font-size:13px;min-height:56px;padding:16px 20px;gap:20px;}
    }
    &[data-concept="2"] {
      .concept__main {grid-template-columns:1fr;padding-block:32px 48px;gap:32px;}
      .concept__dark-sidebar {font-size:10px;}.concept__dark-caption {grid-column:1;font-size:9px;margin-top:24px;}
      h1 {font-size:clamp(46px,11vw,72px);margin-block:24px 32px;}
      .concept__dark-actions {gap:24px;}.concept__download {font-size:13px;gap:24px;padding:18px 20px;}
      .concept__dark-monogram {font-size:260px;right:-10px;top:55%;opacity:.7;}
    }
    &[data-concept="3"] {
      .concept__main {padding-block:32px 48px;}.concept__eyebrow {align-self:start;}
      h1 {font-size:clamp(64px,14vw,96px);margin-block:32px 48px;line-height:1;}
      h1 em {margin-left:6%;}
      .concept__round-download {width:136px;height:136px;}.concept__text-link {font-size:16px;}
    }
  }
  @media(prefers-reduced-motion:reduce) {.concept__round-download {transition:none;}}
`;
