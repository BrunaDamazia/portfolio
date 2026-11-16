interface StatusBarProps {
  lang: 'pt' | 'en';
}

const content = {
  pt: {
    studying: 'ESTUDANDO:',
    working: 'TRABALHANDO EM:',
    studyingVal: 'SQL',
    workingVal: 'GID',
  },
  en: {
    studying: 'CURRENTLY LEARNING:',
    working: 'CURRENTLY WORKING ON:',
    studyingVal: 'POSTGRESQL',
    workingVal: 'GID',
  },
};

export default function StatusBar({ lang }: StatusBarProps) {
  const t = content[lang];

  const statusItems = (
    <div className="flex items-center gap-6 shrink-0 pr-6">
      <div className="flex items-center gap-2 whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>
          {t.studying}{' '}
          <strong className="text-white font-normal">{t.studyingVal}</strong>
        </span>
      </div>
      <span className="text-neutral-600">|</span>
      <div className="flex items-center gap-2 whitespace-nowrap">
        <span>
          {t.working}{' '}
          <strong className="text-white font-normal">{t.workingVal}</strong>
        </span>
      </div>
    </div>
  );

  return (
    <header className="h-12 border-b border-frame bg-brand-dark text-neutral-300 font-mono text-[11px] tracking-wider uppercase flex items-center overflow-hidden shrink-0 select-none">
      {statusItems}
    </header>
  );
}
