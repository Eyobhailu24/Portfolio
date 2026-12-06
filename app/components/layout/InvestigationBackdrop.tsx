export function InvestigationBackdrop() {
  return (
    <div className="investigation-backdrop" aria-hidden="true">
      <div className="archive-grain" />
      <svg className="archive-connections" viewBox="0 0 1440 1000" fill="none" preserveAspectRatio="xMidYMid slice">
        <path d="M38 0v195l136 98v362L44 779v221M1402 0v130l-112 172v302l93 133v263" />
        <path d="m0 213 174 80M1290 302l150 65M44 779l130-124M1383 737l57-9" />
        <circle cx="174" cy="293" r="5" /><circle cx="174" cy="655" r="5" />
        <circle cx="1290" cy="302" r="5" /><circle cx="1383" cy="737" r="5" />
        <path d="M96 92h48m-24-24v48M1296 882h48m-24-24v48" />
      </svg>
      <span className="archive-margin archive-margin-left">EH / PERSONAL ARCHIVE — FIELD NOTES & SELECTED WORK</span>
      <span className="archive-margin archive-margin-right">DESIGN · ENGINEER · CONNECT / EST. IN CURIOSITY</span>
    </div>
  );
}
