export const SketchPortrait = () => <svg viewBox="0 0 520 520" fill="none" aria-hidden="true">
  <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="266" cy="254" rx="179" ry="191" strokeDasharray="2 8" opacity=".25" />
    <path className="sketch__draw" pathLength="1" d="M168 452c-4-78 12-118 40-137-30-27-44-72-31-119-9-47 39-90 84-88 66-6 112 47 99 98 17 45-7 92-32 112 40 18 59 63 56 135M175 194c11-10 16-28 21-39 38 38 93 40 156 28M207 237c8-7 18-7 24 0m65 0c8-7 18-7 24 0M261 240l-9 35 15 4m-30 16c17 13 35 11 49-2M208 318l53 51 66-52M171 380l-59 56 102 34 48-37 48 37 103-41-48-48" />
    <path d="M151 206c-5-23 4-43 14-51m198 37c6 18 7 30 2 47M204 456l-20-47 75-17 58 21-13 44m-45-65 2 41M98 88l12-8m-5 21 15-1M408 136l13 7m-15 5 10 8" opacity=".5" />
    <path d="M77 318c-46 32-22 65 18 60m-1-7 10 8-14 7M384 74c18-7 39 0 43 24" strokeDasharray="3 5" />
    <path d="M63 482c112-8 265-10 393-2M71 486c121-9 252-7 371-1" opacity=".2" />
    <circle cx="226" cy="237" r="18" /><circle cx="307" cy="237" r="18" /><path d="M244 236h45m-81-4-30-10m147 10 28-11" />
  </g>
  <g fill="currentColor" fontFamily="Georgia, serif" fontStyle="italic" fontSize="16" opacity=".5"><text x="36" y="307" transform="rotate(-9 36 307)">always curious</text><text x="326" y="67" transform="rotate(7 326 67)">work in progress</text></g>
</svg>;

export const CartoonMascot = ({ excited = false }: { excited?: boolean }) => <svg viewBox="0 0 520 500" fill="none" aria-hidden="true">
  <ellipse cx="270" cy="451" rx="147" ry="19" fill="#222119" opacity=".12" />
  <g className="toon__body" stroke="#24241f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
    <path d="m171 358-32 76 52 4 38-66m85-14 18 79 57-2-33-88" fill="#ff826d" />
    <path d="M136 436c-33-8-50 10-48 24h103v-23m140-1-1 24h107c-3-21-33-32-57-24" fill="#fff9e8" />
    <path className="toon__arm" d="M351 230c45-50 48-100 65-110 26-13 28 15 17 46 32-6 37 8 16 24-7 32-23 78-53 104" fill="#dfff6e" />
    <path d="M164 257c-52 0-78 24-84 65-4 26 17 32 29 12l20-27 46 2" fill="#dfff6e" />
    <path d="M166 115c54-23 134-19 175 3 30 55 48 166 35 240-53 28-149 30-216-3-17-90-14-175 6-240Z" fill="#dfff6e" />
    <path d="m165 126 25-45 34 25 34-41 32 40 35-18 15 36" fill="#dfff6e" />
    {excited ? <><path d="m200 216 20-15 19 15m47 0 20-15 18 15" /><path d="M228 262h76c-5 56-70 54-76 0Z" fill="#24241f" /><path d="M247 291c15-11 26-12 39-2" stroke="#ff826d" /></> : <><rect x="191" y="194" width="61" height="47" rx="15" fill="#24241f" /><rect x="282" y="194" width="61" height="47" rx="15" fill="#24241f" /><path d="M253 207h27m-68-4 14 23m75-23 14 23" stroke="#fff9e8" strokeWidth="3" /><path d="M239 267c18 19 36 21 56 0" /></>}
    <path d="m227 331 20-13m-20 13 20 13m65-26 20 13-20 13m-34-31-11 36" strokeWidth="4" />
  </g>
  <g fill="#ffb5e1" stroke="#24241f" strokeWidth="3"><path d="m58 114 10-28 11 28 28 10-28 11-11 28-10-28-28-11Z" /><path d="m428 325 7-19 8 19 19 8-19 7-8 20-7-20-19-7Z" /></g>
</svg>;

export const PixelWorld = () => <svg viewBox="0 0 640 480" fill="none" shapeRendering="crispEdges" aria-hidden="true">
  <g fill="#d3ddfb" opacity=".8"><path d="M30 54h4v4h-4zm88 65h4v4h-4zM520 42h4v4h-4zM590 160h4v4h-4zM280 30h4v4h-4zM450 90h4v4h-4z" /><path d="M80 35h4v12h-4zm-4 4h12v4H76zM550 112h4v12h-4zm-4 4h12v4h-12z" /></g>
  <g className="game__clouds" fill="#3e4e73"><path d="M38 180h20v-16h56v16h24v16H38zm422-40h24v-16h66v16h30v18H460z" /></g>
  <path d="M0 320h52v-40h60v-50h45v82h45v-57h52v65h60v-105h60v105h30v-65h72v65h49v-95h58v95h57v160H0Z" fill="#253454" />
  <path d="M0 400h640v80H0Z" fill="#263d3c" /><path d="M0 399h640v12H0Z" fill="#9cda70" /><path d="M0 411h640v10H0Z" fill="#578447" />
  <g stroke="#101d2d" strokeWidth="8"><path d="M168 283h289v24H168z" fill="#be996b" /><path d="M185 307h18v92h-18zm239 0h18v92h-18z" fill="#896c53" /><path d="M232 161h165v109H232z" fill="#b6c8cf" /><path d="M246 174h137v78H246z" fill="#112a32" /><path d="M305 270v13h-32 82-29v-13" fill="#b6c8cf" /></g>
  <g fill="#b3f27a"><path d="m263 198 14 10-14 10v-7l7-3-7-3zm22 18h28v5h-28z" /><path className="game__blink" d="M322 215h7v8h-7z" /></g>
  <path d="M466 208h36v72h-36z" fill="#4b6987" /><path d="M473 220h22v8h-22zm0 17h22v8h-22z" fill="#b3f27a" />
  <g className="game__character"><path d="M124 299h40v16h16v56h-68v-56h12z" fill="#f4ce61" /><path d="M126 315h8v10h-8zm30 0h8v10h-8z" fill="#172239" /><path d="M130 338h26v7h-26z" fill="#172239" /><path d="M118 371h20v27h-28v-12h8zm34 0h20v15h10v12h-30z" fill="#ed8e85" /></g>
  <path d="M513 350h51v49h-51z" fill="#daab80" /><path d="M532 347v-43h-15v-30h13v21h9v-52h13v62h18v-26h12v39h-30v29" fill="#9cda70" />
  <g className="game__floating-coin"><path d="M414 50h30v8h8v30h-8v8h-30v-8h-8V58h8z" fill="#ffe07b" /><path d="M426 61h7v24h-7z" fill="#ad813e" /></g>
</svg>;

export const OrbitalDiagram = () => <svg viewBox="0 0 700 700" fill="none" aria-hidden="true">
  <defs><radialGradient id="orb-glow"><stop stopColor="#a8c8ff" /><stop offset=".35" stopColor="#5687fb" /><stop offset="1" stopColor="#123ac6" stopOpacity="0" /></radialGradient><linearGradient id="orb-core" x1="250" y1="220" x2="410" y2="460" gradientUnits="userSpaceOnUse"><stop stopColor="#c3dbff" /><stop offset=".45" stopColor="#5b90ff" /><stop offset="1" stopColor="#1642da" /></linearGradient></defs>
  <circle cx="350" cy="350" r="280" fill="url(#orb-glow)" opacity=".6" />
  <g stroke="#8db1ff" strokeWidth=".7"><ellipse cx="350" cy="350" rx="302" ry="105" transform="rotate(-30 350 350)" /><ellipse cx="350" cy="350" rx="302" ry="105" transform="rotate(35 350 350)" /><ellipse cx="350" cy="350" rx="302" ry="105" transform="rotate(95 350 350)" /><circle cx="350" cy="350" r="240" strokeDasharray="2 12" opacity=".4" /></g>
  <circle cx="350" cy="350" r="124" fill="url(#orb-core)" /><path d="m315 320-31 30 31 30m70-60 31 30-31 30m-25-76-20 92" stroke="#e3edff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  <g className="orbit__satellites" fill="#c9dbff"><circle cx="89" cy="500" r="9" /><circle cx="610" cy="208" r="6" /><circle cx="425" cy="60" r="4" /></g>
</svg>;
