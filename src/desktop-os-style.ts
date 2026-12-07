import styled, { createGlobalStyle } from 'styled-components';

type FrameProperties = { $left: number; $top: number; $stacking: number; $maximized: boolean };

const DESKTOP_THEME = { aqua: '#85ced1', ink: '#214846', paper: '#f8f8ef', muted: '#647972', panel: '#e7efe5' };

export const DesktopGlobalStyle = createGlobalStyle`
  * {box-sizing:border-box;}
  html,body,#root {margin:0;width:100%;height:100%;overflow:hidden;}
  body {font-family:Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased;background:${DESKTOP_THEME.aqua};}
  h1,h2,p {margin:0;}button,a {-webkit-tap-highlight-color:transparent;}
  button {font:inherit;color:inherit;cursor:pointer;}a {color:inherit;text-decoration:none;}
  button:disabled {cursor:default;opacity:.35;}
  a:focus-visible,button:focus-visible {outline:2px solid #285755;outline-offset:3px;}
  ::selection {background:#b8ddd3;color:#214846;}
`;

export const DesktopCanvas = styled.div`
  --aqua:${DESKTOP_THEME.aqua};--ink:${DESKTOP_THEME.ink};--paper:${DESKTOP_THEME.paper};--panel:${DESKTOP_THEME.panel};--muted:${DESKTOP_THEME.muted};
  height:100dvh;display:flex;flex-direction:column;color:var(--ink);background:var(--aqua);position:relative;
  .desk__sr-only {position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
  .desk__symbol {display:block;width:64px;height:64px;flex-shrink:0;overflow:visible;}
  .desk__menubar {height:40px;flex-shrink:0;display:flex;align-items:center;gap:24px;padding:0 24px;background:#e8f2e6b8;border-bottom:1px solid #305a5322;font-size:11px;position:relative;z-index:1000;}
  .desk__brand {font-size:24px;line-height:1;letter-spacing:-2px;font-weight:700;}
  .desk__menubar-title {font-weight:600;}
  .desk__owner {margin-left:auto;color:#456762;}
  .desk__language {display:flex;gap:4px;}
  .desk__language button {font-size:10px;border:0;padding:8px 5px;background:transparent;opacity:.6;}
  .desk__language button[aria-pressed=true] {opacity:1;text-decoration:underline;text-underline-offset:3px;}
  .desk__menubar time {font-size:11px;font-variant-numeric:tabular-nums;}
  .desk__workspace {flex:1;min-height:0;position:relative;margin-bottom:88px;isolation:isolate;}
  .desk__wallpaper {position:absolute;right:6%;bottom:6%;display:flex;flex-direction:column;align-items:end;pointer-events:none;user-select:none;color:#3c8d8b;opacity:.36;}
  .desk__wallpaper > span {font:italic 200px/.9 Georgia,serif;letter-spacing:-22px;padding-right:24px;}
  .desk__wallpaper small {font-size:12px;letter-spacing:.08em;margin-top:16px;}
  .desk__desktop-icons {position:absolute;top:24px;left:20px;display:grid;gap:12px;width:100px;}
  .desk__desktop-icons button {background:transparent;border:0;border-radius:8px;padding:10px 4px;display:flex;flex-direction:column;align-items:center;gap:8px;font-size:11px;line-height:1.3;min-width:0;}
  .desk__desktop-icons button:hover,.desk__desktop-icons button:focus-visible {background:#eff8e74d;}
  .desk__desktop-icons .desk__symbol {width:56px;height:56px;filter:drop-shadow(0 3px 0 #2b696516);}
  .desk__desktop-icons button > span {max-width:100%;overflow-wrap:anywhere;}
  .desk__titlebar {height:44px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:0 8px 0 16px;background:#dfebdf;border-bottom:1px solid #416c5e33;touch-action:none;user-select:none;border-radius:10px 10px 0 0;}
  .desk__window-title {font-size:12px;font-weight:600;display:flex;align-items:center;gap:10px;}
  .desk__window-title .desk__symbol {width:24px;height:24px;}
  .desk__window-controls {display:flex;gap:4px;}
  .desk__window-controls button {border:0;background:transparent;width:30px;height:30px;border-radius:4px;font-size:21px;line-height:1;display:grid;place-items:center;}
  .desk__window-controls .desk__maximize {font-size:18px;}
  .desk__window-controls button:hover {background:#b9d5c8;}
  .desk__window-controls .desk__close:hover {background:#d9b6a7;}
  .desk__explorer-toolbar {display:flex;align-items:center;gap:16px;padding:10px 18px;border-bottom:1px solid #3b625e20;background:#f0f3e9;font-size:11px;flex-shrink:0;}
  .desk__explorer-toolbar > button {background:transparent;border:0;border-radius:4px;width:28px;height:28px;font-size:18px;}
  .desk__explorer-toolbar > button:not(:disabled):hover {background:#d6e5d9;}
  .desk__explorer-toolbar > span {display:flex;align-items:center;gap:14px;flex-wrap:wrap;}
  .desk__explorer-toolbar i {font-style:normal;opacity:.4;}
  .desk__explorer-body {display:flex;flex:1;min-height:0;}
  .desk__sidebar {width:164px;flex-shrink:0;background:#eaf0e5;padding:20px 12px;display:flex;flex-direction:column;gap:6px;overflow:auto;}
  .desk__sidebar-label {font-size:9px;color:var(--muted);margin:4px 12px 10px;}
  .desk__sidebar-label:not(:first-child) {margin-top:24px;}
  .desk__sidebar button,.desk__sidebar a {border:0;background:transparent;text-align:left;padding:10px 12px;display:flex;align-items:center;gap:10px;border-radius:5px;font-size:11px;}
  .desk__sidebar button > span,.desk__sidebar a > span {font-size:18px;line-height:1;}
  .desk__sidebar button[aria-current=page] {background:#c6ddd0;}
  .desk__sidebar button:hover,.desk__sidebar a:hover {background:#d7e6d8;}
  .desk__explorer-content {flex:1;min-width:0;padding:24px 28px;overflow:auto;}
  .desk__folder-heading h2 {font-size:22px;font-weight:500;letter-spacing:-.03em;}
  .desk__folder-heading p {font-size:11px;color:var(--muted);margin-top:8px;line-height:1.5;}
  .desk__file-grid {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:28px;}
  .desk__file {min-width:0;text-align:center;}
  .desk__file > button {display:flex;flex-direction:column;align-items:center;gap:12px;background:transparent;border:0;width:100%;border-radius:8px;padding:16px 8px 12px;}
  .desk__file > button:hover,.desk__file > button:focus-visible {background:#dcebdc;}
  .desk__file > button > span {font-size:12px;line-height:1.5;overflow-wrap:anywhere;}
  .desk__file small {display:block;font-size:9px;color:var(--muted);margin-top:4px;}
  .desk__file-download {display:inline-block;font-size:10px;padding:8px;text-decoration:underline;text-underline-offset:3px;}
  .desk__file-download:hover {color:#387e74;}
  .desk__window-status {height:32px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:0 18px;border-top:1px solid #416c5e22;background:#f0f3e9;color:var(--muted);font-size:9px;}
  .desk__repositories {display:grid;gap:8px;margin-top:24px;}
  .desk__repositories > a {display:flex;align-items:center;gap:16px;padding:16px;border-radius:6px;}
  .desk__repositories > a:hover {background:#dcebdc;}
  .desk__repositories .desk__symbol {width:44px;height:44px;}
  .desk__repositories strong {font-size:14px;font-weight:500;display:block;}
  .desk__repositories small {font-size:10px;line-height:1.6;color:var(--muted);display:block;margin-top:6px;}
  .desk__repositories > a > span:last-child {margin-left:auto;font-size:22px;}
  .desk__pdf-toolbar {display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 18px;background:#f0f3e9;font-size:11px;flex-shrink:0;}
  .desk__pdf-toolbar > a {background:#c6ddd0;padding:10px 14px;border-radius:5px;white-space:nowrap;}
  .desk__pdf-toolbar > a:hover {background:#b2d1c2;}
  .desk__pdf {width:100%;flex:1;min-height:0;overflow:auto;background:#d2dcd5;padding:20px;}
  .desk__pdf img {display:block;width:min(100%,820px);height:auto;margin-inline:auto;box-shadow:0 4px 16px #21484620;}
  .desk__pdf-fallback {padding:10px 18px;display:flex;justify-content:space-between;align-items:center;gap:16px;font-size:9px;line-height:1.5;flex-shrink:0;background:#f0f3e9;}
  .desk__pdf-fallback span {max-width:360px;color:var(--muted);}
  .desk__pdf-fallback a {text-decoration:underline;text-underline-offset:3px;}
  .desk__about {flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;text-align:center;}
  .desk__about-monogram {display:grid;place-items:center;width:80px;height:80px;border-radius:20px;background:var(--aqua);font:italic 44px Georgia,serif;letter-spacing:-5px;padding-right:4px;margin-bottom:24px;}
  .desk__about h2 {font-size:28px;letter-spacing:-.04em;font-weight:500;}
  .desk__about > p {margin-top:12px;font-size:13px;color:var(--muted);}
  .desk__about-links {display:flex;gap:24px;justify-content:center;flex-wrap:wrap;margin-top:32px;font-size:11px;}
  .desk__about-links a {text-decoration:underline;text-underline-offset:4px;}
  .desk__about-note {font-size:10px;color:var(--muted);margin-top:36px;}
  .desk__taskbar {position:absolute;bottom:14px;left:50%;transform:translateX(-50%);z-index:2000;display:flex;gap:8px;align-items:center;width:min(620px,calc(100% - 32px));height:64px;padding:6px 8px;background:#eff4e8ed;border:1px solid #f8fff29c;border-radius:14px;box-shadow:0 12px 30px #2c686722;backdrop-filter:blur(16px);}
  .desk__start {flex-shrink:0;width:48px;height:48px;border:0;background:#285755;color:#eaf1e4;border-radius:9px;font-size:27px;letter-spacing:-3px;font-weight:600;padding-right:9px;}
  .desk__start span {color:var(--aqua);}
  .desk__start:hover,.desk__start[aria-expanded=true] {background:#39706b;}
  .desk__tasks {display:flex;gap:6px;align-items:center;flex:1;min-width:0;overflow:auto;scrollbar-width:none;}
  .desk__tasks > button {display:flex;position:relative;align-items:center;gap:8px;min-width:80px;flex:1;max-width:150px;border:0;border-radius:8px;background:transparent;height:48px;padding:8px 12px;font-size:10px;}
  .desk__tasks > button .desk__symbol {width:28px;height:28px;}
  .desk__tasks > button[aria-pressed=true] {background:#c6ddd0;}
  .desk__tasks > button:hover {background:#d6e6d7;}
  .desk__tasks > button > i {position:absolute;bottom:3px;left:50%;width:14px;height:2px;background:#3a7067;border-radius:2px;transform:translateX(-50%);}
  .desk__tasks > button > i[data-minimized=true] {width:4px;opacity:.6;}
  .desk__show-desktop {width:36px;height:44px;flex-shrink:0;border:0;background:transparent;border-radius:8px;font-size:20px;}
  .desk__show-desktop:hover {background:#c6ddd0;}
  .desk__menu {position:absolute;bottom:88px;left:max(16px,calc(50% - 310px));width:310px;max-width:calc(100% - 32px);padding:12px;border:1px solid #c3d8ca;background:#f1f5e9f5;border-radius:12px;box-shadow:0 16px 32px #2c68672b;z-index:2001;backdrop-filter:blur(16px);}
  .desk__menu-profile {display:flex;gap:16px;align-items:center;padding:12px 8px 20px;}
  .desk__menu-profile > span {width:42px;height:42px;display:grid;place-items:center;background:var(--aqua);border-radius:10px;font-size:24px;letter-spacing:-3px;}
  .desk__menu-profile strong {font-size:13px;font-weight:500;}
  .desk__menu-profile small {display:block;margin-top:6px;font-size:10px;color:var(--muted);}
  .desk__menu > button {width:100%;display:flex;align-items:center;gap:16px;padding:8px 12px;background:transparent;border:0;border-radius:6px;font-size:12px;text-align:left;}
  .desk__menu > button .desk__symbol {width:32px;height:32px;}
  .desk__menu > button:hover {background:#d7e8d9;}
  .desk__menu > a {display:flex;justify-content:space-between;align-items:center;padding:16px 12px 8px;margin-top:12px;border-top:1px solid #c3d8ca;font-size:11px;}
  @media(max-width:1000px) {.desk__desktop-icons {left:12px;width:84px;}.desk__desktop-icons .desk__symbol {width:48px;height:48px;}}
  @media(max-width:700px) {
    .desk__menubar {padding:0 16px;gap:16px;}.desk__owner {display:none;}.desk__language {margin-left:auto;}.desk__menubar-title {font-size:10px;}.desk__menubar time {font-size:10px;}
    .desk__workspace {margin-bottom:84px;}
    .desk__desktop-icons {top:20px;left:12px;width:84px;gap:8px;}
    .desk__wallpaper {right:8%;bottom:8%;}.desk__wallpaper > span {font-size:140px;}.desk__wallpaper small {font-size:10px;}
    .desk__titlebar {height:44px;gap:12px;padding-left:12px;touch-action:auto;}
    .desk__window-controls {gap:2px;}.desk__window-controls .desk__maximize {display:none;}
    .desk__explorer-toolbar {padding:8px 12px;gap:10px;font-size:10px;}.desk__explorer-toolbar > span {gap:8px;}
    .desk__explorer-body {flex-direction:column;}
    .desk__sidebar {flex-direction:row;flex-shrink:0;width:100%;padding:8px 12px;gap:8px;overflow:auto;}
    .desk__sidebar-label,.desk__sidebar a {display:none;}.desk__sidebar button {font-size:10px;padding:8px 12px;}
    .desk__explorer-content {padding:20px 16px;}
    .desk__folder-heading h2 {font-size:20px;}.desk__folder-heading p {font-size:10px;}
    .desk__file-grid {grid-template-columns:repeat(2,minmax(0,1fr));margin-top:16px;gap:8px;}
    .desk__file > button {padding:12px 4px 8px;gap:8px;}.desk__file .desk__symbol {width:52px;height:52px;}
    .desk__file > button > span {font-size:11px;}.desk__file small {font-size:8px;}.desk__file-download {font-size:9px;}
    .desk__window-status {padding-inline:12px;font-size:8px;gap:12px;}
    .desk__repositories {gap:4px;margin-top:16px;}.desk__repositories > a {padding:12px 4px;gap:12px;}.desk__repositories strong {font-size:12px;}.desk__repositories small {font-size:9px;}.desk__repositories .desk__symbol {width:36px;height:36px;}
    .desk__pdf-toolbar {font-size:9px;padding:10px 12px;gap:8px;}.desk__pdf-toolbar > a {padding:8px 10px;}.desk__pdf-fallback {font-size:8px;padding:10px 12px;flex-direction:column;align-items:start;gap:6px;}
    .desk__about {padding:24px 20px;}.desk__about h2 {font-size:24px;}.desk__about > p {font-size:12px;}.desk__about-links {flex-direction:column;gap:20px;}
    .desk__taskbar {height:60px;bottom:12px;width:calc(100% - 24px);padding:5px 6px;gap:6px;}
    .desk__start {width:44px;height:44px;}.desk__tasks {gap:4px;}.desk__tasks > button {height:44px;justify-content:center;padding:7px;min-width:46px;}.desk__tasks > button > span {display:none;}.desk__show-desktop {width:30px;}
    .desk__menu {bottom:84px;left:12px;width:300px;}
  }
`;

export const DesktopFrame = styled.section<FrameProperties>`
  position:absolute;left:${({ $left }) => $left}px;top:${({ $top }) => $top}px;z-index:${({ $stacking }) => $stacking};
  width:min(820px,calc(100% - 32px));height:min(480px,calc(100% - 32px));display:flex;flex-direction:column;min-height:0;
  background:#f8f8ef;border:1px solid #406d65;border-radius:11px;box-shadow:6px 10px 0 #28575512,0 24px 50px #28575520;overflow:hidden;
  &[hidden] {display:none;}
  ${({ $maximized }) => $maximized && 'left:12px;top:12px;width:calc(100% - 24px);height:calc(100% - 24px);'}
  @media(max-width:700px) {left:12px;top:16px;width:calc(100% - 24px);height:calc(100% - 32px);border-radius:9px;box-shadow:3px 6px 0 #28575512,0 16px 32px #28575520;}
`;
