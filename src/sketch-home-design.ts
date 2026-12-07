import styled from 'styled-components';

const SPACE_COLORS = {
  ink: '#35372e', paper: '#fff9e8', muted: '#686554', coral: '#ff826d',
  green: '#dfff6e', lavender: '#efdff5', blue: '#b9d8f5', white: '#fffdf5',
};

export const SketchCanvas = styled.div`
  --ink:${SPACE_COLORS.ink}; --paper:${SPACE_COLORS.paper}; --muted:${SPACE_COLORS.muted};
  --coral:${SPACE_COLORS.coral}; --green:${SPACE_COLORS.green}; --lavender:${SPACE_COLORS.lavender};
  --blue:${SPACE_COLORS.blue}; --white:${SPACE_COLORS.white};
  color:var(--ink);background:var(--paper);font-family:Georgia,'Times New Roman',serif;
  background-image:radial-gradient(#70684a18 .6px,transparent .7px);background-size:5px 5px;
  overflow:clip;
  .space__width {width:min(1200px,calc(100% - 112px));margin-inline:auto;}
  .space__header {min-height:104px;display:flex;align-items:center;gap:32px;font-family:'Courier New',monospace;}
  .space__brand {font:italic 38px Georgia,serif;letter-spacing:-4px;}
  .space__brand span {color:var(--coral);}
  .space__header-note {font-size:10px;letter-spacing:.12em;color:var(--muted);}
  .space__navigation {margin-left:auto;display:flex;gap:32px;font-size:13px;}
  .space__navigation a:hover,.space__footer a:hover {text-decoration:underline;text-underline-offset:6px;}
  .space__language {display:flex;gap:4px;margin-left:16px;}
  .space__language button {border:0;background:transparent;padding:8px;color:var(--muted);font-size:12px;}
  .space__language button[aria-pressed=true] {color:var(--ink);text-decoration:underline;text-decoration-color:var(--coral);text-decoration-thickness:2px;text-underline-offset:6px;}
  .space__caption {font:12px/1.7 'Courier New',monospace;letter-spacing:.08em;}
  .space__hero {min-height:min(780px,calc(100svh - 104px));display:grid;grid-template-columns:1.15fr 1fr;align-items:center;position:relative;padding-block:64px 128px;gap:32px;}
  .space__hero-copy {position:relative;z-index:1;}
  h1,h2,h3 {font-weight:400;}
  h1 {font-size:clamp(76px,8.2vw,120px);line-height:1.02;letter-spacing:-.065em;margin-block:24px 32px;}
  h1 em {font-weight:400;position:relative;}
  h1 em::after {content:'';position:absolute;left:0;right:0;bottom:2px;height:18px;background:var(--coral);opacity:.55;z-index:-1;border-radius:55% 30% 45% 25%;transform:rotate(-2deg);}
  .space__introduction {font-size:20px;line-height:1.65;max-width:320px;color:var(--muted);}
  .space__resume-link {display:inline-flex;align-items:center;gap:32px;font-size:22px;font-style:italic;margin-top:40px;padding:10px 0;}
  .space__resume-link > span {width:44px;height:44px;background:var(--green);display:grid;place-items:center;border-radius:45% 55% 49% 51%;font-style:normal;transition:transform .25s;}
  .space__resume-link:hover > span {transform:translate(3px,3px) rotate(8deg);}
  .space__portrait {position:relative;margin:0;transform:translateY(calc(var(--scene) * -24px));isolation:isolate;}
  .space__portrait svg {position:relative;opacity:.75;}
  .space__portrait-color {position:absolute;inset:15% 8% 9% 12%;background:var(--blue);border-radius:48% 52% 42% 58% / 57% 45% 55% 43%;transform:rotate(-12deg);opacity:.7;z-index:-1;}
  .space__portrait svg text {display:none;}
  .space__portrait figcaption {font-size:16px;font-style:italic;text-align:right;margin-right:36px;transform:rotate(-6deg);color:var(--muted);}
  .space__asterisk {position:absolute;right:0;top:2%;font-size:92px;line-height:1;color:var(--coral);transform:rotate(12deg);}
  .space__page-number {position:absolute;bottom:40px;font:10px 'Courier New',monospace;letter-spacing:.15em;color:var(--muted);}
  .sketch__draw {stroke-dasharray:1;animation:space-draw 2.8s ease both;}
  @keyframes space-draw {from {stroke-dashoffset:1;opacity:0;}to {stroke-dashoffset:0;opacity:1;}}
  .space__resume {padding-block:104px;background:var(--lavender);position:relative;}
  .space__resume::before {content:'';position:absolute;top:-20px;height:40px;left:-2%;width:104%;background:var(--lavender);border-radius:50% 50% 0 0;}
  .space__resume-layout {display:grid;grid-template-columns:1fr 1.25fr;gap:96px;align-items:start;}
  .space__section-title {padding-top:24px;}
  .space__section-title h2 {font-size:clamp(52px,5.4vw,76px);letter-spacing:-.055em;line-height:1.1;margin-top:24px;}
  .space__section-title h2 > span {color:var(--coral);}
  .space__section-title > p {font-size:18px;color:var(--muted);margin-top:24px;}
  .space__section-title > svg {width:140px;margin-top:32px;opacity:.6;transform:rotate(8deg);}
  .space__resume-paper {background:var(--white);padding:56px 48px 40px;position:relative;transform:rotate(-2deg);box-shadow:0 16px 40px #5144350c;}
  .space__paper-tab {position:absolute;top:-16px;right:32px;background:var(--green);padding:12px 24px;font:12px 'Courier New',monospace;transform:rotate(5deg);}
  .space__resume-paper h3 {font-size:34px;letter-spacing:-.04em;}
  .space__role {font-size:18px;margin-top:12px;color:var(--muted);}
  dl {margin:40px 0 0;display:grid;gap:28px;}
  dl > div {display:grid;grid-template-columns:120px 1fr;gap:16px;}
  dt {font:11px/1.8 'Courier New',monospace;color:var(--muted);}
  dd {font-size:16px;line-height:1.5;margin:0;overflow-wrap:anywhere;}
  dd a {text-decoration:underline;text-decoration-color:var(--coral);text-underline-offset:5px;}
  .space__paper-signature {display:block;margin-top:40px;text-align:right;font-size:36px;font-style:italic;color:var(--muted);}
  .space__links {display:grid;grid-template-columns:1fr 1.25fr;gap:96px;padding-block:104px 96px;}
  .space__link-list {display:grid;gap:12px;}
  .space__link-list > a {display:flex;justify-content:space-between;align-items:center;gap:24px;padding:24px 28px;transition:transform .25s;}
  .space__link-list > a:nth-child(1) {background:var(--green);border-radius:2px 28px 3px 5px;transform:rotate(1deg);}
  .space__link-list > a:nth-child(2) {background:#b9d8f566;}
  .space__link-list > a:nth-child(3) {background:#ff826d26;}
  .space__link-list > a:hover {transform:translateX(6px);}
  .space__link-list div > span {font-size:26px;letter-spacing:-.03em;}
  .space__link-list small {display:block;margin-top:8px;font:11px/1.6 'Courier New',monospace;color:var(--muted);}
  .space__link-list > a > span {font-size:24px;}
  .space__footer {display:flex;justify-content:space-between;gap:24px;padding-block:32px 40px;font:11px/1.7 'Courier New',monospace;color:var(--muted);}
  [data-reveal] {transition:opacity .7s,translate .7s;}
  &[data-motion-ready] [data-reveal]:not([data-revealed]) {opacity:0;translate:0 24px;}
  @media(max-width:1000px) {
    .space__width {width:calc(100% - 64px);}
    .space__header-note {display:none;}
    .space__resume-layout,.space__links {gap:48px;grid-template-columns:1fr 1.4fr;}
    .space__resume-paper {padding:48px 32px 32px;}
    dl > div {grid-template-columns:96px 1fr;}
  }
  @media(max-width:700px) {
    .space__width {width:calc(100% - 40px);}
    .space__header {min-height:88px;gap:20px;}
    .space__navigation {gap:16px;font-size:11px;}
    .space__language {margin-left:0;gap:0;}
    .space__language button {padding:8px 5px;font-size:11px;}
    .space__hero {grid-template-columns:1fr;min-height:0;padding-block:40px 64px;gap:32px;}
    h1 {font-size:clamp(64px,16vw,104px);margin-block:24px;}
    .space__introduction {font-size:18px;max-width:280px;}
    .space__resume-link {margin-top:24px;font-size:20px;}
    .space__portrait {width:80%;max-width:360px;justify-self:end;margin-right:8px;}
    .space__asterisk {font-size:64px;}
    .space__page-number {bottom:28px;}
    .space__resume {padding-block:64px;}
    .space__resume-layout,.space__links {grid-template-columns:1fr;gap:40px;}
    .space__section-title {padding-top:0;}
    .space__section-title h2 {font-size:52px;margin-top:16px;}
    .space__section-title > p {margin-top:16px;}
    .space__section-title > svg {display:none;}
    .space__resume-paper {padding:40px 28px 28px;transform:rotate(-1deg);}
    .space__resume-paper h3 {font-size:30px;}
    dl > div {grid-template-columns:1fr;gap:6px;}
    dl {gap:24px;margin-top:32px;}
    .space__links {padding-block:64px;}
    .space__link-list > a {padding:24px;}
    .space__footer {font-size:10px;gap:16px;}
  }
  @media(prefers-reduced-motion:reduce) {
    &, & *, & *::before, & *::after {animation:none!important;transition:none!important;}
    .space__portrait {transform:none;}
    &[data-motion-ready] [data-reveal]:not([data-revealed]) {opacity:1;translate:none;}
  }
`;
