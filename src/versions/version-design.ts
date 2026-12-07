import styled, { createGlobalStyle } from 'styled-components';

export const LabGlobalStyle = createGlobalStyle`
  * {box-sizing:border-box;}
  html {scroll-behavior:smooth;scroll-padding-top:32px;}
  body {margin:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;-webkit-font-smoothing:antialiased;}
  button,a { -webkit-tap-highlight-color:transparent; }
  a {color:inherit;text-decoration:none;} button {font:inherit;cursor:pointer;}
  h1,h2,h3,p {margin:0;} svg {display:block;width:100%;}
  a:focus-visible,button:focus-visible {outline:3px solid currentColor;outline-offset:6px;}
  ::selection {background:#f1d86c;color:#24241f;}
  @media(prefers-reduced-motion:reduce) {html {scroll-behavior:auto;}}
`;
export const VersionCanvas = styled.div`
  --page-progress:0; --ink:#252823; --paper:#faf9f6; --accent:#a39c8c; --muted:#73746d; --scene:0; --sticky:0;
  background:var(--paper); color:var(--ink); overflow:clip; min-height:100vh;
  .lab__width {width:min(1280px,calc(100% - 112px));margin-inline:auto;}
  .lab__header {height:104px;display:flex;align-items:center;gap:24px;position:relative;z-index:10;}
  .lab__brand {font-size:32px;letter-spacing:-.1em;font-weight:800;} .lab__brand span {color:var(--accent);}
  .lab__identity {font-size:14px;font-weight:600;line-height:1.5;} .lab__identity small {display:block;font-size:11px;font-weight:400;color:var(--muted);}
  .lab__navigation {margin-left:auto;display:flex;gap:28px;font-size:14px;} .lab__navigation a {padding:10px 0;}
  .lab__navigation a:hover {text-decoration:underline;text-underline-offset:5px;}
  .lab__language {display:flex;gap:4px;margin-left:24px;}
  .lab__language button {border:0;background:transparent;color:var(--muted);padding:7px;font-size:12px;} .lab__language button[aria-pressed=true] {color:var(--ink);font-weight:700;text-decoration:underline;text-underline-offset:5px;}
  .lab__caption {font-family:'Courier New',monospace;font-size:12px;letter-spacing:.12em;font-weight:400;line-height:1.6;}
  .lab__intro {font-size:18px;line-height:1.8;max-width:440px;}
  .lab__progress {position:fixed;top:0;left:0;right:0;height:3px;transform:scaleX(var(--page-progress));transform-origin:left;background:var(--accent);z-index:100;pointer-events:none;}
  .lab__versions {position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:50;display:flex;gap:4px;padding:6px;border:1px solid #ffffff20;background:#202322ed;color:#eee;border-radius:16px;box-shadow:0 8px 30px #0002;backdrop-filter:blur(16px);}
  .lab__versions a {display:flex;align-items:center;gap:6px;padding:12px 15px;font-size:12px;white-space:nowrap;opacity:.6;border-radius:10px;font-family:'Courier New',monospace;transition:background .2s,opacity .2s;}
  .lab__versions a:hover {opacity:1;background:#ffffff16;}
  .lab__versions[data-current="2"] a:nth-child(2),.lab__versions[data-current="3"] a:nth-child(3),.lab__versions[data-current="4"] a:nth-child(4),.lab__versions[data-current="5"] a:nth-child(5) {opacity:1;background:#f6f4ec;color:#24241f;}
  .lab__footer {display:flex;justify-content:space-between;gap:24px;padding-block:34px 120px;font-family:'Courier New',monospace;font-size:11px;letter-spacing:.04em;opacity:.6;}
  .lab__button {display:inline-flex;align-items:center;justify-content:center;min-height:58px;padding:17px 26px;font-size:15px;font-weight:600;background:var(--ink);color:var(--paper);transition:transform .25s,box-shadow .25s;}
  .lab__button:hover {transform:translateY(-5px);}
  .lab__section-head {margin-bottom:44px;max-width:850px;} .lab__section-head h2 {font-size:clamp(38px,5vw,64px);letter-spacing:-.05em;line-height:1.1;margin-top:20px;font-weight:500;}
  .lab__section-head p {font-size:17px;line-height:1.7;margin-top:20px;opacity:.65;}
  .lab__project-grid {display:grid;grid-template-columns:1fr 1fr;gap:36px;}
  .lab__project {display:block;min-width:0;}
  .lab__project-art {aspect-ratio:1.5;display:flex;flex-direction:column;justify-content:center;align-items:center;position:relative;overflow:hidden;}
  .lab__project-art > span {font-size:100px;font-family:'Courier New',monospace;letter-spacing:-.13em;transition:transform .6s cubic-bezier(.2,.8,.2,1);}
  .lab__project-art > small {font-family:'Courier New',monospace;font-size:11px;letter-spacing:.08em;margin-top:22px;}
  .lab__project:hover .lab__project-art > span {transform:rotate(-8deg) scale(1.12);}
  .lab__project-copy {padding-top:26px;}
  .lab__project-copy h3 {font-size:30px;letter-spacing:-.04em;font-weight:500;margin-top:12px;}
  .lab__project-copy p {font-size:16px;line-height:1.7;max-width:440px;margin-top:14px;color:var(--muted);}
  .lab__project-copy b {font-size:13px;display:inline-block;margin-top:22px;font-weight:400;text-decoration:underline;text-underline-offset:5px;}
  [data-reveal] {transition:opacity .9s,transform .9s cubic-bezier(.16,1,.3,1);}
  &[data-motion-ready] [data-reveal]:not([data-revealed]) {opacity:0;transform:translateY(48px) rotate(1deg);}
  [data-reveal]:nth-child(2) {transition-delay:.12s;}
  @keyframes lab-float {0%,100%{transform:translateY(0) rotate(-3deg);}50%{transform:translateY(-20px) rotate(3deg);}}
  @keyframes lab-appear {from{opacity:0;transform:translateY(35px);}to{opacity:1;transform:translateY(0);}}
  @keyframes lab-spin {to{transform:rotate(360deg);}}
  @keyframes lab-marquee {to{transform:translateX(-50%);}}
  @keyframes lab-blink {50%{opacity:0;}}
  @keyframes lab-wiggle {0%,100%{transform:rotate(-8deg);}50%{transform:rotate(12deg);}}

  &[data-version="sketch"] {
    --ink:#65655e; --muted:#8d8b83; --accent:#aaa69b; --paper:#fbfaf7;
    font-family:Georgia,'Times New Roman',serif;
    background-image:radial-gradient(#9c998314 .6px,transparent .7px);background-size:5px 5px;
    .lab__header {opacity:.8;} .lab__brand {font-family:Georgia,serif;font-weight:400;font-style:italic;}
    .lab__identity,.lab__navigation,.lab__language {font-family:'Courier New',monospace;}
    h1,h2 {font-weight:400;letter-spacing:-.065em;} em {font-weight:400;}
    .sketch__hero {min-height:calc(100svh - 104px);display:grid;grid-template-columns:1.15fr 1fr;align-items:center;position:relative;padding-block:60px 130px;}
    .sketch__hero-copy {position:relative;z-index:2;animation:lab-appear 1.3s both;}
    .sketch__hero h1 {font-size:clamp(58px,6.4vw,96px);line-height:1.06;margin-block:30px;}
    .sketch__hero h1 em {position:relative;}
    .sketch__hero h1 em::after {content:'';position:absolute;left:0;right:0;bottom:-8px;height:8px;border-top:1px solid #89877a55;border-radius:50%;transform:rotate(-2deg) scaleX(1);transform-origin:left;animation:sketch-line 2s .6s both;}
    .lab__intro {font-size:18px;color:#8b8980;max-width:390px;}
    .sketch__link {display:inline-block;font-style:italic;font-size:22px;margin-top:34px;padding-bottom:5px;border-bottom:1px solid #a09b8d55;transition:letter-spacing .4s;}
    .sketch__link:hover {letter-spacing:.05em;}
    .sketch__portrait {transform:translateY(calc(var(--scene) * -80px)) rotate(calc(var(--scene) * 5deg));margin-right:-32px;color:#89877d;}
    .sketch__portrait svg {opacity:.48;} .sketch__annotation {display:block;text-align:right;font-size:15px;font-style:italic;opacity:.5;transform:rotate(-5deg);margin-right:45px;}
    .sketch__draw {stroke-dasharray:1;animation:sketch-draw 4s .3s both;}
    .sketch__margin-note {position:absolute;bottom:52px;left:0;font-size:14px;font-style:italic;opacity:.45;transform:rotate(-3deg);}
    .sketch__process {height:200svh;background:#eae9e11f;}
    .sketch__sticky {position:sticky;top:0;height:100svh;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:80px;}
    .sketch__process-copy h2 {font-size:clamp(42px,4.8vw,72px);line-height:1.15;margin-top:26px;}
    .sketch__process-copy p {font-size:18px;line-height:1.8;color:var(--muted);margin-top:28px;max-width:390px;}
    .sketch__paper-stack {position:relative;height:420px;perspective:1000px;}
    .sketch__sheet {position:absolute;inset:0;background:#fdfcf9e8;border:1px solid #afaa952e;padding:34px;box-shadow:0 12px 32px #7d755009;font-family:'Courier New',monospace;transition:box-shadow .6s;}
    .sketch__sheet > span {font-size:11px;opacity:.6;letter-spacing:.16em;}
    .sketch__sheet--back {transform:translate(calc((1 - var(--sticky)) * -140px),calc((1 - var(--sticky)) * -70px)) rotate(calc(-18deg + var(--sticky) * 14deg));}
    .sketch__sheet--middle {transform:translate(calc((1 - var(--sticky)) * 120px),calc((1 - var(--sticky)) * 60px)) rotate(calc(16deg - var(--sticky) * 14deg));}
    .sketch__sheet--front {transform:translateY(calc((1 - var(--sticky)) * 160px)) rotate(calc(-8deg + var(--sticky) * 8deg));background:#fbfaf6d9;backdrop-filter:blur(2px);}
    .sketch__sheet--front pre {font-size:14px;line-height:1.9;opacity:.6;margin-top:52px;}
    .sketch__sheet--front b {font-family:Georgia,serif;font-size:30px;font-style:italic;font-weight:400;opacity:.6;}
    .sketch__scribble {font-size:48px;font-family:Georgia,serif;font-style:italic;padding-top:36px;opacity:.4;}
    .sketch__sheet svg {stroke:currentColor;stroke-width:1;fill:none;opacity:.4;margin-top:24px;}
    .sketch__wireframe {display:grid;gap:20px;margin-top:40px;}
    .sketch__wireframe i {border:1px solid #9d99883d;display:block;height:65px;transform:rotate(-1deg);}
    .sketch__projects {padding-block:140px 100px;}
    .lab__project {transform:rotate(-1.5deg);} .lab__project:nth-child(2) {transform:rotate(1.5deg);margin-top:90px;}
    .lab__project-art {border:1px solid #aaa59155;border-radius:48% 3% 48% 3% / 2% 50% 3% 48%;background:#e2dfd50d;}
    .lab__project-art > span {font-family:Georgia,serif;opacity:.3;font-style:italic;}
    .lab__project-copy h3 {font-family:Georgia,serif;font-weight:400;} .lab__project-copy p {font-family:Georgia,serif;}
    .sketch__outro {padding-block:130px 160px;position:relative;}
    .sketch__outro h2 {font-size:clamp(76px,12vw,180px);line-height:.95;margin-top:40px;color:#99968a;}
    .sketch__closing-line {position:absolute;bottom:60px;left:0;stroke:#aaa58c66;stroke-width:1;fill:none;}
    .sketch__closing-line path {stroke-dasharray:1;stroke-dashoffset:clamp(0,calc(1 - var(--scene) * 2),1);}
  }
  @keyframes sketch-draw {from{stroke-dashoffset:1;opacity:0;}to{stroke-dashoffset:0;opacity:1;}}
  @keyframes sketch-line {from{transform:rotate(-2deg) scaleX(0);}to{transform:rotate(-2deg) scaleX(1);}}

  &[data-version="toon"] {
    --ink:#24241f; --paper:#fff9e8; --accent:#ff826d; --muted:#655d4d; font-family:'Trebuchet MS',Arial,sans-serif;
    .lab__brand {background:var(--ink);color:#dfff6e;padding:7px 13px 11px;border-radius:50% 45% 40% 50%;transform:rotate(-9deg);}
    .lab__brand span {color:#dfff6e;}
    h1,h2 {font-weight:900;letter-spacing:-.065em;line-height:1;}
    .toon__hero {position:relative;min-height:770px;}
    .toon__hero-inner {display:grid;grid-template-columns:1.1fr 1fr;align-items:center;min-height:700px;padding-block:40px 100px;gap:24px;}
    .toon__hero-copy {position:relative;z-index:2;animation:lab-appear .8s both;}
    .toon__hero h1 {font-size:clamp(64px,7.5vw,110px);margin-block:26px;}
    .toon__hero h1 em {font-style:normal;color:#ff826d;text-shadow:3px 3px 0 #24241f;-webkit-text-stroke:1px #24241f;}
    .toon__hero-copy > p:not(.lab__caption) {font-size:18px;line-height:1.65;max-width:390px;}
    .lab__button {border:2px solid var(--ink);border-radius:16px;background:#dfff6e;color:var(--ink);box-shadow:5px 6px 0 var(--ink);margin-top:28px;}
    .lab__button:hover {transform:translate(3px,3px);box-shadow:2px 3px 0 var(--ink);}
    .toon__mascot-scene {position:relative;transform:translateY(calc(var(--scene) * -55px));}
    .toon__mascot-scene svg {filter:drop-shadow(0 10px 0 #24241f06);animation:lab-float 5s ease-in-out infinite;}
    .toon__body {transform-origin:50% 80%;}
    .toon__arm {transform-origin:370px 250px;animation:lab-wiggle 2s ease-in-out infinite;}
    .toon__bubble {position:absolute;z-index:2;top:5px;left:45px;background:white;border:2px solid var(--ink);border-radius:50%;padding:22px 25px;font-size:20px;font-weight:700;transform:rotate(-10deg);}
    .toon__bubble::after {content:'';position:absolute;bottom:-9px;left:50%;width:16px;height:16px;background:white;border-right:2px solid var(--ink);border-bottom:2px solid var(--ink);transform:rotate(45deg);}
    .toon__mood {display:block;position:relative;margin:0 auto;border:0;background:transparent;font-size:14px;text-decoration:underline;text-underline-offset:5px;transform:rotate(3deg);padding:16px;}
    .toon__sticker {position:absolute;pointer-events:none;}
    .toon__sticker--code {background:#c8b5f1;border:2px solid var(--ink);border-radius:10px;padding:12px 14px;right:0;top:35%;transform:rotate(14deg);font-family:'Courier New',monospace;box-shadow:3px 3px 0 var(--ink);}
    .toon__sticker--star {font-size:96px;left:-40px;bottom:40px;color:#ffb5e1;text-shadow:2px 2px 0 #24241f;animation:lab-spin 22s linear infinite;}
    .toon__mascot-scene--excited .toon__body {animation:lab-wiggle .5s ease-in-out 3;}
    .toon__mascot-scene--excited .toon__bubble {background:#ffb5e1;}
    .toon__mascot-scene--excited .toon__bubble::after {background:#ffb5e1;}
    .toon__hill {position:absolute;bottom:0;left:-10%;width:120%;height:110px;background:#b9d8f5;border-radius:50% 50% 0 0 / 90% 90% 0 0;transform:scaleY(calc(.5 + var(--scene)));}
    .toon__marquee {padding:26px 0;background:#b9d8f5;overflow:hidden;transform:rotate(-2deg) scale(1.03);}
    .toon__marquee > div {display:flex;width:max-content;animation:lab-marquee 20s linear infinite;}
    .toon__marquee span {display:flex;align-items:center;font-size:48px;font-weight:900;letter-spacing:-.05em;gap:65px;padding-right:65px;}
    .toon__marquee i {font-style:normal;}
    .toon__story {display:grid;grid-template-columns:1fr 1fr;gap:100px;padding-top:120px;align-items:start;}
    .toon__story-character {position:sticky;top:18vh;transform:rotate(calc(-8deg + var(--scene) * 20deg));}
    .toon__story-character svg {transform:scale(calc(.8 + var(--scene) * .3));}
    .toon__story-badge {display:table;margin:-10px auto 0;border:2px solid var(--ink);background:#ffb5e1;border-radius:50%;padding:22px;font-weight:700;font-size:22px;transform:rotate(-10deg);}
    .toon__story-steps article {min-height:65vh;display:flex;flex-direction:column;justify-content:center;padding-block:70px;}
    .toon__story-steps h2 {font-size:clamp(40px,4.5vw,62px);margin-block:24px;}
    .toon__story-steps p {font-size:18px;line-height:1.7;max-width:430px;}
    .toon__projects {padding-block:120px;background:#efdff5;border-radius:64px 64px 0 0;}
    .lab__project-art {background:#ffc085;border:3px solid var(--ink);border-radius:28px;box-shadow:7px 8px 0 var(--ink);}
    .lab__project--vue .lab__project-art {background:#c6e8cf;}
    .lab__project-art > span {font-weight:900;font-family:'Trebuchet MS',sans-serif;font-size:110px;text-shadow:4px 4px 0 #fff9e8;transform:rotate(-6deg);}
    .lab__project:nth-child(2) {margin-top:70px;}
    .lab__project-copy h3 {font-weight:900;}
    .toon__contact {padding-block:100px 80px;background:#b9d8f5;position:relative;}
    .toon__contact h2 {font-size:clamp(64px,8vw,120px);max-width:850px;position:relative;}
    .toon__contact p {font-size:13px;margin-top:56px;line-height:1.7;}
    .toon__contact-star {position:absolute;right:10%;top:50px;font-size:260px;color:#ff826d;transform:rotate(calc(var(--scene) * 180deg));line-height:1;}
  }

  &[data-version="game"] {
    --ink:#e1e8df;--paper:#131f31;--accent:#c3f582;--muted:#a5b4c3; font-family:'Courier New',monospace;
    background-image:radial-gradient(#c8dbff22 1px,transparent 1px);background-size:64px 64px;
    .lab__brand span {color:#c3f582;}.lab__header {height:90px;}
    .game__hud {display:flex;align-items:center;justify-content:space-between;gap:24px;padding:20px 0;border-block:1px solid #b2cef02b;font-size:12px;letter-spacing:.08em;}
    .game__hud > div {display:flex;gap:18px;align-items:center;}
    .game__hud meter {width:130px;height:12px;appearance:none;border:1px solid #88a5ae; background:#253953;}
    .game__hud meter::-webkit-meter-bar {border:0;background:#253953;border-radius:0;}
    .game__hud meter::-webkit-meter-optimum-value {background:#c3f582;border-radius:0;transition:width .5s;}
    .game__hero {display:grid;grid-template-columns:1fr 1.1fr;align-items:center;min-height:700px;gap:24px;padding-block:60px 100px;}
    .game__hero-copy {position:relative;z-index:1;animation:lab-appear .8s both;}
    .game__hero h1 {font-size:clamp(52px,6.1vw,92px);letter-spacing:-.07em;line-height:1.1;font-weight:900;text-shadow:5px 5px 0 #080f1e;margin-block:30px;}
    .game__hero h1 em {color:#c3f582;font-style:normal;text-shadow:4px 4px 0 #45634a;}
    .game__hero-copy > p:not(.lab__caption) {font-size:16px;line-height:1.8;max-width:430px;color:#a5b4c3;}
    .lab__button {background:#c3f582;color:#17243a;border:0;box-shadow:5px 5px 0 #557b55;margin-top:28px;text-transform:uppercase;font-size:13px;letter-spacing:.02em;}
    .lab__button:hover {transform:translate(3px,3px);box-shadow:2px 2px 0 #557b55;}
    .game__hint {display:block;margin-top:24px;font-size:10px;color:#9fb2c6;line-height:1.8;animation:lab-blink 3s steps(1) infinite;}
    .game__world {position:relative;transform:translateY(calc(var(--scene) * -45px));}
    .game__world svg {image-rendering:pixelated;}
    .game__clouds {animation:game-cloud 9s ease-in-out infinite alternate;}
    .game__character {animation:game-character 1s steps(2) infinite;}
    .game__blink {animation:lab-blink 1s steps(1) infinite;}
    .game__floating-coin {animation:game-character 2s steps(4) infinite;}
    .game__coin {display:inline-flex;flex-direction:column;align-items:center;gap:12px;background:transparent;border:0;color:#ffe07b;padding:18px;}
    .game__coin > span {display:grid;place-items:center;width:44px;height:50px;background:#ffe07b;color:#9d6d2c;font-weight:900;font-size:30px;box-shadow:6px 0 0 #b6853f,-6px 0 0 #b6853f,0 6px 0 #b6853f,0 -6px 0 #b6853f;animation:game-character 1.3s steps(3) infinite;}
    .game__coin small {font-size:9px;letter-spacing:.06em;}
    .game__coin:hover > span {background:#fff1ad;}
    .game__coin--collected {color:#c3f582;} .game__coin--collected > span {animation:none;background:#c3f582;color:#314836;box-shadow:none;}
    .game__world > .game__coin {position:absolute;top:6%;right:26%;}
    .game__map-section {height:210svh;background:#0d1828d9;border-block:1px solid #55768155;}
    .game__map-sticky {position:sticky;top:0;height:100svh;display:grid;grid-template-columns:1fr 1.1fr;align-items:center;gap:70px;}
    .game__map-sticky h2 {font-size:clamp(38px,4vw,60px);letter-spacing:-.065em;line-height:1.1;margin-top:26px;max-width:500px;}
    .game__map-sticky p {font-size:16px;line-height:1.8;color:#a5b4c3;margin-top:24px;max-width:430px;}
    .game__map-sticky .game__coin {margin-top:32px;}
    .game__map {position:relative;aspect-ratio:1;max-height:65vh;}
    .game__map svg {width:100%;height:100%;}
    .game__map-track {stroke:#30475b;stroke-width:4;stroke-dasharray:6 8;fill:none;}
    .game__map-progress {stroke:#c3f582;stroke-width:4;fill:none;stroke-dasharray:1;stroke-dashoffset:calc(1 - var(--sticky));filter:drop-shadow(0 0 4px #b4f98599);}
    .game__map-node {position:absolute;background:#243a4c;border:2px solid #759b8a;padding:14px;font-size:16px;color:#c3f582;box-shadow:4px 4px 0 #070f1b;}
    .game__map-node small {display:block;position:absolute;top:60px;left:0;font-size:10px;letter-spacing:.06em;color:#a5b4c3;}
    .game__map-node--one {left:10%;top:10%;}.game__map-node--two {left:66%;top:36%;}.game__map-node--three {left:25%;top:62%;}.game__map-node--four {left:76%;top:83%;}
    .game__quests {padding-block:120px;}
    .lab__section-head h2 {font-weight:900;}
    .lab__project {border:2px solid #4b6575;padding:20px;background:#18283a;box-shadow:8px 8px 0 #0b1424;transition:border-color .3s,transform .3s;}
    .lab__project:hover {border-color:#c3f582;transform:translateY(-8px);}
    .lab__project-art {background:#223a43;aspect-ratio:1.8;box-shadow:inset 0 0 0 8px #111d31;image-rendering:pixelated;}
    .lab__project-art > span {font-weight:900;color:#c3f582;text-shadow:6px 6px 0 #49634c;}
    .lab__project--vue .lab__project-art {background:#33354b;}
    .lab__project--vue .lab__project-art > span {color:#dcc0f8;text-shadow:6px 6px 0 #6e5c84;}
    .lab__project-copy h3 {font-family:'Courier New',monospace;font-size:28px;font-weight:900;}
    .lab__project-copy p {font-size:14px;}
    .lab__project-copy b {font-size:12px;color:#c3f582;}
    .game__finish {background:#0c1726;padding-block:90px 110px;text-align:center;border-top:2px solid #557b55;}
    .game__finish .game__coin {display:flex;width:max-content;margin:36px auto;}
    .game__finish h2 {font-size:clamp(42px,6vw,80px);font-weight:900;letter-spacing:-.06em;color:#ffe07b;line-height:1.1;}
    .game__finish p {font-size:15px;line-height:1.8;max-width:540px;margin:24px auto 0;color:#a5b4c3;}
    .game__finish--complete h2 {animation:game-win .6s steps(2) infinite alternate;}
    .game__finish--complete {background:radial-gradient(ellipse at center,#284b3d,#0c1726 75%);}
  }
  @keyframes game-character {0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
  @keyframes game-cloud {to{transform:translateX(35px);}}
  @keyframes game-win {to{color:#c3f582;text-shadow:5px 5px #466141;}}

  &[data-version="orbit"] {
    --ink:#dce7ff;--paper:#080e1e;--muted:#8e9db9;--accent:#769cff;
    background:radial-gradient(ellipse at 80% 8%,#11235355,transparent 30%),#080e1e;
    .lab__header {height:104px;} .lab__brand {font-weight:400;}
    .lab__caption {color:#91a8d2;font-size:11px;}
    .orbit__hero {min-height:calc(100svh - 104px);position:relative;padding-block:70px 95px;}
    .orbit__hero > .lab__caption {position:relative;z-index:2;animation:lab-appear 1s both;}
    .orbit__hero h1 {font-weight:400;font-size:clamp(86px,10vw,154px);line-height:.95;letter-spacing:-.07em;position:relative;z-index:2;margin-top:65px;animation:lab-appear 1.2s .15s both;pointer-events:none;}
    .orbit__hero h1 em {font-family:Georgia,serif;font-weight:400;letter-spacing:-.065em;color:#a7c3ff;}
    .orbit__hero-orb {position:absolute;width:65%;right:-10%;top:-55px;transform:translateY(calc(var(--scene) * -130px)) rotate(calc(var(--scene) * 35deg));}
    .orbit__hero-orb svg {animation:orbit-breathe 8s ease-in-out infinite;}
    .orbit__satellites {transform-origin:350px 350px;animation:lab-spin 40s linear infinite;}
    .orbit__hero-bottom {display:flex;justify-content:space-between;align-items:end;position:relative;z-index:2;gap:40px;margin-top:64px;}
    .orbit__hero-bottom p {max-width:340px;font-size:16px;line-height:1.8;color:#a3b0c9;}
    .orbit__hero-bottom > a {font-size:13px;display:flex;align-items:center;gap:22px;}
    .orbit__hero-bottom > a span {font-size:48px;line-height:1;animation:lab-float 4s ease-in-out infinite;}
    .orbit__coordinate {position:absolute;right:0;top:37%;writing-mode:vertical-rl;font-family:'Courier New',monospace;font-size:10px;letter-spacing:.16em;color:#7e95be;}
    .orbit__signal {height:230svh;position:relative;}
    .orbit__signal-sticky {position:sticky;top:0;height:100svh;display:grid;place-items:center;overflow:hidden;}
    .orbit__signal-orb {position:absolute;width:70vh;height:70vh;opacity:calc(.5 - var(--sticky) * .28);transform:scale(calc(.6 + var(--sticky) * 3.7)) rotate(calc(var(--sticky) * 100deg));}
    .orbit__signal-copy {position:relative;z-index:1;text-align:center;width:calc(100% - 40px);}
    .orbit__signal-copy h2 {font-size:clamp(48px,7vw,100px);font-weight:400;letter-spacing:-.06em;line-height:1.3;margin-block:35px;}
    .orbit__signal-copy h2 span {display:block;transition:color .2s;}
    .orbit__signal-copy h2 span:nth-child(1) {opacity:clamp(.12,calc(1 - var(--sticky) * 1.2),1);transform:translateX(calc((1 - var(--sticky)) * -50px));}
    .orbit__signal-copy h2 span:nth-child(2) {opacity:clamp(.2,calc(var(--sticky) * 2),1);font-family:Georgia,serif;font-style:italic;}
    .orbit__signal-copy h2 span:nth-child(3) {opacity:clamp(.1,calc((var(--sticky) - .3) * 2),1);transform:translateX(calc((1 - var(--sticky)) * 50px));}
    .orbit__signal-copy > p:last-child {font-size:16px;line-height:1.7;max-width:470px;margin-inline:auto;color:#91a8d2;}
    .orbit__horizontal {height:240svh;}
    .orbit__horizontal-sticky {position:sticky;top:0;height:100svh;overflow:hidden;padding-top:64px;}
    .orbit__horizontal h2 {font-size:clamp(44px,4vw,64px);font-weight:400;letter-spacing:-.05em;margin-top:16px;}
    .orbit__project-track {display:flex;width:max-content;gap:4vw;padding:40px 4vw 80px;transform:translateX(calc(var(--sticky) * -70vw));will-change:transform;}
    .orbit__project-track .lab__project {width:52vw;max-width:none;display:grid;grid-template-columns:1.2fr 1fr;align-items:center;gap:32px;padding:32px;background:#101e3b;border:1px solid #5875ab33;min-height:45vh;border-radius:4px;opacity:1;transform:none;}
    .orbit__project-track .lab__project--vue {background:#192143;}
    .lab__project-art {aspect-ratio:1;background:radial-gradient(ellipse at 40% 40%,#3265d277,transparent 70%);border:1px solid #5875ab33;border-radius:50%;position:relative;}
    .lab__project-art::before {content:'';position:absolute;inset:15%;border:1px solid #8fb4ff55;border-radius:50%;transform:rotate(-40deg) scaleY(.35);animation:lab-spin 25s linear infinite;}
    .lab__project-art > span {font-size:70px;font-family:Georgia,serif;color:#acc7ff;}
    .lab__project-art > small {font-size:9px;letter-spacing:0;}
    .lab__project-copy {padding:0;} .lab__project-copy h3 {font-size:clamp(24px,2.4vw,38px);}
    .lab__project-copy p {font-size:14px;line-height:1.8;color:#8e9db9;}
    .lab__project-copy .lab__caption {font-size:10px;}
    .orbit__end-card {width:40vw;display:flex;flex-direction:column;justify-content:center;padding:30px 5vw;}
    .orbit__end-card > span {font-size:100px;color:#729cff;animation:lab-spin 24s linear infinite;width:max-content;}
    .orbit__end-card p {font-size:32px;line-height:1.25;font-family:Georgia,serif;font-style:italic;color:#91a8d2;max-width:300px;margin-top:24px;}
    .orbit__contact {padding-block:150px 100px;position:relative;}
    .orbit__contact h2 {font-weight:400;font-size:clamp(76px,11vw,170px);letter-spacing:-.07em;line-height:1;margin-block:46px;}
    .orbit__contact h2 em {font-family:Georgia,serif;color:#91b1f5;font-weight:400;}
    .orbit__contact > a {font-size:clamp(20px,3vw,38px);letter-spacing:-.04em;position:relative;display:inline-block;padding-bottom:8px;}
    .orbit__contact > a::after {content:'';position:absolute;bottom:0;left:0;width:100%;height:1px;background:#729cff;transform:scaleX(calc(.2 + var(--scene)));transform-origin:left;}
    .orbit__footer-note {display:flex;justify-content:space-between;font-size:10px;font-family:'Courier New',monospace;color:#8e9db9;margin-top:110px;gap:24px;letter-spacing:.08em;}
  }
  @keyframes orbit-breathe {0%,100%{opacity:.85;transform:scale(.97);}50%{opacity:1;transform:scale(1.03);}}

  @media(max-width:1000px) {
    .lab__width {width:calc(100% - 64px);}
    .lab__versions a span {display:none;} .lab__versions a {padding:12px 16px;}
    &[data-version="sketch"] {.sketch__sticky {gap:40px;} .sketch__paper-stack {height:360px;} .sketch__sheet {padding:24px;} .sketch__sheet--front pre {font-size:12px;} }
    &[data-version="toon"] {.toon__story {gap:48px;} .toon__sticker--code {font-size:12px;right:-16px;} .toon__hero {min-height:680px;} .toon__hero-inner {min-height:650px;} }
    &[data-version="game"] {.game__map-sticky {gap:32px;} .game__hero {min-height:630px;} }
    &[data-version="orbit"] {.orbit__project-track .lab__project {width:65vw;gap:18px;padding:24px;} .orbit__project-track {transform:translateX(calc(var(--sticky) * -100vw));} .orbit__hero-orb {top:0;width:70%;} }
  }
  @media(max-width:700px) {
    .lab__width {width:calc(100% - 40px);}
    .lab__header {height:88px;gap:15px;} .lab__identity {font-size:12px;} .lab__identity small {font-size:10px;}
    .lab__navigation {display:none;} .lab__language {margin-left:auto;gap:0;} .lab__brand {font-size:28px;}
    .lab__versions {bottom:12px;border-radius:14px;} .lab__versions a {padding:10px 15px;}
    .lab__project-grid {grid-template-columns:1fr;gap:48px;}
    .lab__footer {flex-wrap:wrap;gap:20px;font-size:10px;padding-bottom:100px;} .lab__footer > span:last-child {display:none;}
    .lab__section-head h2 {font-size:38px;} .lab__intro {font-size:17px;}
    &[data-version="sketch"] {
      .sketch__hero {grid-template-columns:1fr;padding-block:36px 70px;min-height:auto;}
      .sketch__hero h1 {font-size:clamp(40px,12vw,72px);margin-block:26px;} .sketch__hero .lab__intro {max-width:360px;}
      .sketch__portrait {width:85%;max-width:400px;margin:50px auto 0;transform:translateY(calc(var(--scene) * -60px));}
      .sketch__margin-note {bottom:35px;left:8px;font-size:12px;}
      .sketch__process {height:175svh;} .sketch__sticky {grid-template-columns:1fr;align-content:center;gap:36px;}
      .sketch__process-copy h2 {font-size:38px;margin-top:16px;} .sketch__process-copy p {font-size:15px;line-height:1.6;margin-top:16px;}
      .sketch__paper-stack {height:260px;width:80%;margin-inline:auto;}
      .sketch__sheet {padding:22px;} .sketch__sheet--front pre {margin-top:26px;font-size:10px;line-height:1.6;}
      .sketch__sheet--front b {font-size:22px;} .sketch__sheet > span {font-size:9px;}
      .sketch__sheet--back {transform:translate(calc((1 - var(--sticky)) * -45px),calc((1 - var(--sticky)) * -20px)) rotate(calc(-13deg + var(--sticky) * 10deg));}
      .sketch__sheet--middle {transform:translate(calc((1 - var(--sticky)) * 35px),calc((1 - var(--sticky)) * 35px)) rotate(calc(12deg - var(--sticky) * 10deg));}
      .sketch__sheet--front {transform:translateY(calc((1 - var(--sticky)) * 50px)) rotate(-2deg);}
      .sketch__projects {padding-block:80px 50px;} .lab__project:nth-child(2) {margin-top:0;}
      .sketch__outro {padding-block:90px 120px;} .sketch__outro h2 {font-size:clamp(64px,17vw,110px);}
    }
    &[data-version="toon"] {
      .toon__hero {min-height:auto;} .toon__hero-inner {grid-template-columns:1fr;padding-block:36px 100px;gap:40px;}
      .toon__hero h1 {font-size:clamp(44px,13vw,86px);line-height:.98;} .toon__hero-copy > p:not(.lab__caption) {font-size:17px;}
      .toon__mascot-scene {width:95%;max-width:420px;margin-inline:auto;transform:none;}
      .toon__bubble {font-size:15px;padding:18px;top:-4px;left:20px;} .toon__sticker--code {font-size:11px;right:-10px;}
      .toon__sticker--star {font-size:68px;left:-10px;}
      .toon__hill {height:70px;} .toon__marquee {padding-block:18px;} .toon__marquee span {font-size:32px;gap:30px;padding-right:30px;}
      .toon__story {grid-template-columns:1fr;padding-top:60px;gap:0;}
      .toon__story-character {position:relative;top:auto;width:70%;max-width:260px;margin-inline:auto;transform:rotate(calc(var(--scene) * 10deg));}
      .toon__story-badge {font-size:16px;padding:14px;}
      .toon__story-steps article {min-height:52vh;padding-block:50px;} .toon__story-steps h2 {font-size:42px;} .toon__story-steps p {font-size:17px;}
      .toon__projects {padding-block:70px;border-radius:36px 36px 0 0;} .lab__project:nth-child(2) {margin-top:0;}
      .toon__contact {padding-block:70px 50px;} .toon__contact h2 {font-size:clamp(54px,13vw,85px);} .toon__contact-star {font-size:140px;right:-10px;top:-20px;opacity:.6;}
      .toon__contact p {font-size:12px;max-width:280px;}
    }
    &[data-version="game"] {
      .lab__header {height:84px;}.game__hud {font-size:9px;gap:14px;padding-block:15px;letter-spacing:0;}.game__hud > div {gap:8px;}.game__hud meter {width:60px;height:10px;}
      .game__hero {grid-template-columns:1fr;gap:50px;padding-block:44px 70px;min-height:0;}
      .game__hero h1 {font-size:clamp(42px,10.5vw,74px);}.game__hero .lab__caption {font-size:10px;letter-spacing:.05em;}
      .game__world {margin-inline:-10px;transform:none;}.game__world > .game__coin {right:23%;top:0;}
      .game__coin > span {width:30px;height:34px;font-size:24px;}.game__coin small {font-size:8px;}
      .game__map-section {height:190svh;}.game__map-sticky {grid-template-columns:1fr;gap:10px;align-content:center;}
      .game__map-sticky h2 {font-size:32px;margin-top:16px;}.game__map-sticky p {font-size:13px;line-height:1.7;margin-top:16px;}
      .game__map-sticky .game__coin {position:absolute;top:20px;right:0;transform:scale(.7);transform-origin:top right;}.game__map-sticky > div:first-child > .lab__caption {font-size:9px;max-width:200px;display:block;}
      .game__map {height:40vh;width:40vh;max-width:100%;margin-inline:auto;}.game__map-node {padding:9px;font-size:12px;}.game__map-node small {font-size:8px;top:39px;}
      .game__quests {padding-block:80px;}.lab__project {padding:16px;box-shadow:5px 5px 0 #0b1424;}.lab__project-copy h3 {font-size:26px;}
      .game__finish {padding-block:70px;}.game__finish h2 {font-size:clamp(30px,9vw,50px);}.game__finish p {font-size:13px;}
    }
    &[data-version="orbit"] {
      .lab__header {height:88px;}.orbit__hero {padding-block:40px 60px;min-height:calc(100svh - 88px);}
      .orbit__hero > .lab__caption {max-width:270px;font-size:10px;line-height:1.7;}
      .orbit__hero h1 {font-size:clamp(48px,15vw,100px);margin-top:150px;line-height:1.02;}
      .orbit__hero-orb {width:110%;top:-10px;right:-35%;opacity:.8;}
      .orbit__hero-bottom {margin-top:40px;flex-direction:column;align-items:start;gap:24px;}.orbit__hero-bottom p {font-size:15px;max-width:280px;}
      .orbit__hero-bottom > a {font-size:12px;}.orbit__coordinate {display:none;}
      .orbit__signal {height:200svh;}.orbit__signal-copy h2 {font-size:clamp(38px,10vw,64px);line-height:1.5;margin-block:24px;}.orbit__signal-copy > p:last-child {font-size:14px;max-width:300px;}.orbit__signal-copy > .lab__caption {font-size:9px;}
      .orbit__signal-orb {width:95vw;height:95vw;}
      .orbit__horizontal {height:240svh;}.orbit__horizontal-sticky {padding-top:48px;}.orbit__horizontal h2 {font-size:38px;}
      .orbit__project-track {padding:30px 20px 60px;gap:20px;transform:translateX(calc(var(--sticky) * -180vw));}
      .orbit__project-track .lab__project {width:82vw;display:block;padding:22px;min-height:0;}
      .lab__project-art {width:150px;max-width:65%;margin:0 auto 24px;}.lab__project-art > span {font-size:50px;}.lab__project-art > small {font-size:7px;margin-top:12px;}
      .lab__project-copy h3 {font-size:28px;}.lab__project-copy p {font-size:13px;line-height:1.7;}.lab__project-copy b {font-size:12px;margin-top:18px;}
      .orbit__end-card {width:75vw;}.orbit__end-card > span {font-size:78px;}.orbit__end-card p {font-size:28px;}
      .orbit__contact {padding-block:80px 60px;}.orbit__contact h2 {font-size:clamp(60px,15vw,96px);margin-block:32px;}.orbit__contact > .lab__caption {font-size:9px;}.orbit__footer-note {margin-top:70px;font-size:8px;gap:20px;}
    }
  }
  @media(max-width:700px) and (max-height:650px) {
    &[data-version="orbit"] {.orbit__horizontal {height:auto;}.orbit__horizontal-sticky {position:relative;height:auto;padding-block:48px;overflow:visible;}.orbit__project-track {transform:none;flex-wrap:wrap;width:auto;padding-bottom:0;}.orbit__project-track .lab__project {width:100%;}.orbit__end-card {width:100%;}}
    &[data-version="sketch"] {.sketch__sticky {gap:20px;}.sketch__paper-stack {height:190px;}.sketch__sheet--front pre {margin-top:14px;line-height:1.4;}.sketch__sheet--front b {font-size:18px;}.sketch__process-copy h2 {font-size:32px;}.sketch__process-copy p {font-size:14px;}}
  }
  @media(prefers-reduced-motion:reduce) {
    &, & *, & *::before, & *::after {animation:none !important;transition:none !important;scroll-behavior:auto !important;}
    &[data-motion-ready] [data-reveal]:not([data-revealed]) {opacity:1;transform:none;}
    &[data-version="sketch"] {.sketch__process {height:auto;}.sketch__sticky {position:relative;height:auto;padding-block:90px;}.sketch__paper-stack {margin-block:50px;}.sketch__draw {stroke-dashoffset:0;}}
    &[data-version="game"] {.game__map-section {height:auto;}.game__map-sticky {position:relative;height:auto;padding-block:90px;}.game__map-progress {stroke-dashoffset:0;}}
    &[data-version="orbit"] {.orbit__signal {height:auto;}.orbit__signal-sticky {position:relative;min-height:90vh;}.orbit__signal-copy h2 span {opacity:1;transform:none;}.orbit__horizontal {height:auto;}.orbit__horizontal-sticky {position:relative;height:auto;overflow:visible;}.orbit__project-track {transform:none;flex-wrap:wrap;width:auto;}.orbit__project-track .lab__project {width:100%;}.orbit__end-card {width:100%;}}
  }
`;
