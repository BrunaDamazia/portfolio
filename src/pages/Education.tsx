export default function Education({ lang }) {
  const content = {
    pt: {
      tag: '[ REGISTRO // ACADEMICO_E_IDIOMAS ]',
      title: 'Formação.',
      subtitle: 'Graduação, cursos complementares e idiomas.',
      degreeTitle: 'Análise e Desenvolvimento de Sistemas',
      degreeType: 'TECNÓLOGO',
      institution: 'Centro Universitário Internacional (UNINTER)',
      period: '09/2024 — EM ANDAMENTO',
      langSection: 'IDIOMAS & PROFICIÊNCIA',
      englishTitle: 'Inglês',
      englishSchool: 'Casa de Cultura Britânica (CCB) - UFC',
      englishLevel: 'Intermediário (B1/B2)',
    },
    en: {
      tag: '[ RECORD // ACADEMIC_AND_LANGUAGES ]',
      title: 'Education.',
      subtitle: 'Degree, complementary courses, and languages.',
      degreeTitle: 'Software Analysis and Development',
      degreeType: "BACHELOR'S / TECHNOLOGIST",
      institution: 'International University Center (UNINTER)',
      period: '09/2024 — IN PROGRESS',
      langSection: 'LANGUAGES & PROFICIENCY',
      englishTitle: 'English',
      englishSchool: 'British Culture House (CCB) - UFC',
      englishLevel: 'Intermediate (B1/B2)',
    }
  };

  const t = content[lang];

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-fade-in pb-12">
      
      <header className="border-b border-frame pb-6">
        <div className="flex items-center justify-between font-mono text-xs text-neutral-500 mb-2 uppercase tracking-widest">
          <span>{t.tag}</span>
          <span>EDU_SYS_STATUS: VALID</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-(--color-brand-dark)">
          {t.title}
        </h1>
        <p className="font-mono text-xs text-neutral-600 mt-2">// {t.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <article className="border border-black bg-white p-6 shadow-[4px_4px_0px_0px_rgba(30,29,27,1)] flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center font-mono text-xs border-b border-black pb-3 mb-4">
              <span className="text-neutral-500">// GRADUAÇÃO</span>
              <span className="border border-black px-2 py-0.5 bg-brand-canvas text-[10px]">
                {t.degreeType}
              </span>
            </div>

            <span className="font-mono text-xs font-bold text-neutral-600 block mb-1">
              {t.period}
            </span>
            <h2 className="text-xl font-bold font-sans mb-2 text-neutral-900">
              {t.degreeTitle}
            </h2>
            <p className="font-mono text-xs text-neutral-600 leading-relaxed mb-6">
              {t.institution}
            </p>
          </div>

          <div className="border-t border-black pt-4 font-mono text-[11px] text-neutral-500 flex justify-between items-center">
            <span>STATUS:</span>
            <span className="text-emerald-700 font-bold">● CURSANDO</span>
          </div>
        </article>

        <article className="border border-black bg-white p-6 shadow-[4px_4px_0px_0px_rgba(30,29,27,1)] flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center font-mono text-xs border-b border-black pb-3 mb-4">
              <span className="text-neutral-500">// {t.langSection}</span>
              <span className="border border-black px-2 py-0.5 bg-brand-canvas text-[10px]">
                IDIOMA
              </span>
            </div>

            <h2 className="text-xl font-bold font-sans mb-1 text-neutral-900">
              {t.englishTitle}
            </h2>
            <p className="font-mono text-xs text-neutral-600 mb-6">
              {t.englishSchool}
            </p>

            <div className="border border-black bg-brand-canvas p-4">
              <div className="flex justify-between font-mono text-xs mb-2">
                <span className="text-neutral-600">{t.progressLabel}</span>
                <span className="font-bold">{t.englishLevel}</span>
              </div>
              <div className="h-4 border border-black bg-white p-0.5 flex gap-1">
                <div className="h-full bg-black w-1/4"></div>
                <div className="h-full bg-black w-1/4"></div>
                <div className="h-full bg-black w-1/4"></div>
                <div className="h-full bg-neutral-200 w-1/4"></div>
              </div>
            </div>
          </div>

          <div className="border-t border-black pt-4 mt-6 font-mono text-[11px] text-neutral-500 flex justify-between items-center">
            <span>STATUS:</span>
            <span className="font-bold text-neutral-900">CONCLUÍDO</span>
          </div>
        </article>

      </div>

    </div>
  );
}