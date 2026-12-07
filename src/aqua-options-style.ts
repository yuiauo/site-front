import styled, { createGlobalStyle } from 'styled-components';

const OPTIONS_THEME = { aqua: '#85ced1', ink: '#183e3e', paper: '#f6f6ed', muted: '#49645e' };

export const OptionsGlobalStyle = createGlobalStyle`
  * {box-sizing:border-box;}
  body {margin:0;font-family:Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased;background:${OPTIONS_THEME.aqua};}
  h1,p {margin:0;}a {color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent;}button {font:inherit;cursor:pointer;}
  a:focus-visible,button:focus-visible {outline:2px solid currentColor;outline-offset:5px;}
  ::selection {color:${OPTIONS_THEME.paper};background:${OPTIONS_THEME.ink};}
`;

export const OptionsCanvas = styled.div`
  --aqua:${OPTIONS_THEME.aqua};--ink:${OPTIONS_THEME.ink};--paper:${OPTIONS_THEME.paper};--muted:${OPTIONS_THEME.muted};
  min-height:100svh;display:flex;flex-direction:column;background:var(--aqua);color:var(--ink);overflow:clip;
  .options__width {width:min(1200px,calc(100% - 96px));margin-inline:auto;}
  .options__header {min-height:104px;display:flex;align-items:center;gap:32px;}
  .options__brand {font-size:32px;font-weight:700;letter-spacing:-3px;}
  .options__header-note {font-size:12px;}
  .options__language {margin-left:auto;display:flex;gap:4px;}
  .options__language button {color:inherit;background:transparent;border:0;padding:10px 8px;font-size:11px;opacity:.6;}
  .options__language button[aria-pressed=true] {opacity:1;text-decoration:underline;text-underline-offset:6px;}
  .options__main {flex:1;display:grid;place-items:center;padding-block:48px 64px;min-width:0;}
  .options__small {font-size:11px;letter-spacing:.02em;}
  .options__footer {display:flex;justify-content:space-between;gap:24px;padding-block:24px 108px;font-size:10px;opacity:.7;}
  .options__footer a:hover {text-decoration:underline;text-underline-offset:4px;}
  .options__switcher {position:fixed;z-index:100;bottom:20px;left:50%;transform:translateX(-50%);display:flex;gap:4px;padding:5px;background:var(--ink);color:var(--paper);border-radius:14px;box-shadow:0 8px 32px #183e3e28;}
  .options__switcher a {display:flex;gap:10px;align-items:center;font-size:12px;white-space:nowrap;padding:12px 16px;border-radius:9px;}
  .options__switcher a > span {font-size:10px;opacity:.6;}
  .options__switcher a[aria-current=page] {background:var(--paper);color:var(--ink);}
  .options__switcher a:hover {background:#ffffff20;}.options__switcher a[aria-current=page]:hover {background:var(--paper);}
  .options__card {width:min(760px,100%);background:var(--paper);border-radius:4px;padding:36px 44px 0;box-shadow:0 24px 64px #1e686322;position:relative;}
  .options__card-top {display:flex;justify-content:space-between;align-items:start;gap:24px;}
  .options__card-top .options__small {color:var(--muted);}
  .options__card-mark {font:italic 72px/1 Georgia,serif;letter-spacing:-8px;color:#438b87;}
  .options__card-identity {margin-block:20px 48px;}
  .options__card h1 {font-size:clamp(44px,5vw,64px);font-weight:500;line-height:1.04;letter-spacing:-.055em;}
  .options__card-identity > p {font-size:14px;color:var(--muted);margin-top:20px;}
  .options__card-links {display:grid;grid-template-columns:1.35fr 1fr;margin-inline:-44px;background:#e4ebe0;border-radius:0 0 4px 4px;overflow:hidden;}
  .options__card-links > a {display:flex;justify-content:space-between;align-items:center;gap:24px;padding:28px 40px;transition:background .2s;}
  .options__card-links > a:first-child {background:#cfdfd6;}
  .options__card-links > a:hover {background:#badbd4;}
  .options__card-links > a > span:first-child {font-size:15px;}
  .options__card-links > a > span:last-child {font-size:24px;}
  .options__card-links small {display:block;font-size:10px;color:var(--muted);margin-top:8px;}
  .options__index {width:100%;display:grid;grid-template-columns:1fr 1.25fr;gap:96px;align-items:center;}
  .options__index-identity h1 {font:400 clamp(42px,4.7vw,64px)/1.08 Georgia,serif;letter-spacing:-.045em;margin-block:32px 24px;}
  .options__index-identity em {font-weight:400;}
  .options__index-identity > p {font-size:13px;}
  .options__index-links {display:grid;}
  .options__index-links > a {display:flex;align-items:center;gap:28px;padding:36px 8px;border-top:1px solid #183e3e50;transition:background .2s,padding .2s;}
  .options__index-links > a:last-child {border-bottom:1px solid #183e3e50;}
  .options__index-links > a:hover {padding-inline:20px;background:#ffffff28;}
  .options__index-number {align-self:start;margin-top:10px;font-size:11px;}
  .options__index-copy > span {display:block;font-size:clamp(40px,4vw,56px);letter-spacing:-.055em;line-height:1.1;}
  .options__index-copy small {display:block;font-size:11px;margin-top:16px;}
  .options__index-arrow {font-size:36px;line-height:1;margin-left:auto;}
  .options__desktop {width:min(920px,100%);}
  .options__desktop-identity {display:flex;justify-content:space-between;gap:24px;align-items:baseline;margin-bottom:28px;}
  .options__desktop-identity h1 {font-size:32px;line-height:1.2;font-weight:500;letter-spacing:-.04em;}
  .options__desktop-identity h1 > span {color:#367d7b;}
  .options__desktop-identity > p {font-size:12px;}
  .options__window {background:var(--paper);box-shadow:8px 12px 0 #346e6d24;border:1px solid #326b67;border-radius:12px;overflow:hidden;}
  .options__window-bar {display:flex;align-items:center;gap:28px;min-height:56px;padding:16px 24px;background:#e3eee4;border-bottom:1px solid #326b6733;font-size:12px;}
  .options__window-dots {display:flex;gap:7px;}
  .options__window-dots i {display:block;width:9px;height:9px;border:1px solid #456b65;border-radius:50%;}
  .options__window-count {margin-left:auto;font-size:10px;color:var(--muted);}
  .options__window-content {display:grid;grid-template-columns:180px 1fr;min-height:300px;}
  .options__window-sidebar {background:#edf0e7;padding:24px 16px;font-size:12px;}
  .options__sidebar-current {display:flex;align-items:center;gap:12px;padding:12px;background:#c8ded3;border-radius:5px;}
  .options__sidebar-current > span {font-size:20px;line-height:1;}
  .options__window-sidebar > small {display:block;margin:24px 12px;font-size:10px;color:var(--muted);}
  .options__files {display:grid;grid-template-columns:1fr 1fr;align-content:center;gap:24px;padding:40px;}
  .options__files > a {display:flex;align-items:center;flex-direction:column;padding:20px 12px;border-radius:8px;transition:background .2s;}
  .options__files > a:hover {background:#dcebe1;}
  .options__files svg {display:block;width:88px;height:104px;overflow:visible;}
  .options__files > a > span {font-size:15px;text-align:center;margin-top:20px;}
  .options__files small {display:block;font-size:10px;color:var(--muted);line-height:1.6;margin-top:8px;}
  @media(max-width:1000px) {
    .options__width {width:calc(100% - 64px);}
    .options__index {gap:48px;}
    .options__window-content {grid-template-columns:140px 1fr;}
    .options__files {padding:28px;gap:16px;}
  }
  @media(max-width:700px) {
    .options__width {width:calc(100% - 40px);}
    .options__header {min-height:88px;gap:20px;}
    .options__brand {font-size:28px;}
    .options__header-note {font-size:10px;}
    .options__main {padding-block:32px 40px;}
    .options__footer {font-size:9px;padding-bottom:96px;}
    .options__switcher {bottom:12px;gap:0;}
    .options__switcher a {padding:12px 10px;font-size:11px;gap:6px;}
    .options__switcher a > span {font-size:9px;}
    .options__card {padding:28px 28px 0;}
    .options__card-top {gap:16px;}.options__card-mark {font-size:54px;letter-spacing:-6px;}
    .options__card-top .options__small {font-size:10px;max-width:100px;line-height:1.5;}
    .options__card-identity {margin-block:24px 36px;}
    .options__card h1 {font-size:clamp(38px,9vw,52px);}
    .options__card-identity > p {font-size:12px;margin-top:16px;}
    .options__card-links {margin-inline:-28px;grid-template-columns:1fr;}
    .options__card-links > a {padding:20px 28px;}
    .options__card-links > a > span:first-child {font-size:13px;}
    .options__card-links small {font-size:9px;margin-top:6px;}
    .options__index {grid-template-columns:1fr;gap:40px;}
    .options__index-identity h1 {font-size:44px;margin-block:20px 16px;}
    .options__index-identity .options__small {font-size:10px;}
    .options__index-identity > p {font-size:12px;}
    .options__index-links > a {padding:28px 4px;gap:20px;}
    .options__index-copy > span {font-size:40px;}.options__index-copy small {font-size:10px;margin-top:12px;}
    .options__index-number {font-size:10px;}.options__index-arrow {font-size:30px;}
    .options__desktop-identity {flex-direction:column;gap:12px;margin-bottom:24px;}
    .options__desktop-identity h1 {font-size:28px;}
    .options__desktop-identity > p {font-size:11px;}
    .options__window {border-radius:8px;box-shadow:4px 7px 0 #346e6d24;}
    .options__window-bar {padding:16px;gap:16px;min-height:52px;font-size:11px;}
    .options__window-count {font-size:9px;}.options__window-dots {gap:5px;}.options__window-dots i {width:7px;height:7px;}
    .options__window-content {grid-template-columns:1fr;min-height:0;}
    .options__window-sidebar {display:none;}
    .options__files {padding:32px 12px;gap:8px;}
    .options__files > a {padding:16px 8px;}
    .options__files svg {width:64px;height:80px;}
    .options__files > a > span {font-size:13px;margin-top:16px;}
    .options__files small {font-size:9px;max-width:120px;}
  }
  @media(prefers-reduced-motion:reduce) {.options__card-links > a,.options__index-links > a,.options__files > a {transition:none;}}
`;
