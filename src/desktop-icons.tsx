type SymbolProperties = { symbolKind: 'folder' | 'resume' | 'about' | 'github' };

export const DesktopSymbol = ({ symbolKind }: SymbolProperties) => <svg className="desk__symbol" viewBox="0 0 96 96" fill="none" aria-hidden="true">
  {symbolKind === 'folder' ? <><path d="M8 27V17h29l10 10h41v53H8Z" fill="#4b9595" stroke="#2e5a58" strokeWidth="1.5" strokeLinejoin="round" /><path d="M8 37h80l-7 45H3Z" fill="#c2e5d9" stroke="#2e5a58" strokeWidth="1.5" strokeLinejoin="round" /><path d="m35 51-9 8 9 8m26-16 9 8-9 8m-10-19-7 23" stroke="#2e5a58" strokeWidth="2" strokeLinecap="round" /></>
    : symbolKind === 'resume' ? <><path d="M21 6h33l21 21v63H21Z" fill="#faf9ee" stroke="#3b625e" strokeWidth="1.5" /><path d="M54 6v21h21M32 42h31M32 51h20" stroke="#3b625e" strokeWidth="1.5" /><rect x="10" y="65" width="52" height="23" rx="4" fill="#285755" /><text x="20" y="81" fill="#e5f1e5" fontFamily="Arial,sans-serif" fontSize="13">PDF</text></>
      : symbolKind === 'about' ? <><rect x="13" y="12" width="70" height="73" rx="9" fill="#e4eee2" stroke="#3b625e" strokeWidth="1.5" /><circle cx="48" cy="38" r="12" fill="#a3ccc2" stroke="#3b625e" strokeWidth="1.5" /><path d="M27 72c1-23 41-23 42 0" fill="#a3ccc2" stroke="#3b625e" strokeWidth="1.5" strokeLinecap="round" /></>
        : <><rect x="10" y="15" width="76" height="67" rx="12" fill="#285755" /><path d="m34 36-13 12 13 12m28-24 13 12-13 12m-10-29-9 34" stroke="#d4ebe0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>}
</svg>;
