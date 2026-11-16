import cvPt from '../../public/cv/Bruna_Damazia_Desenvolvedora_Frontend_pt.pdf';
// import cvEn from '../../public/cv/Bruna_Damazia_Desenvolvedora_Frontend_en.pdf';

export default function Home({ lang }) {
  const content = {
    pt: {
      tag: '[ PROFILE ]',
      role: 'Desenvolvedora Front-End & UI Designer',
      heading: 'Bruna Damazia',
      bioP1:
        'Atuo na convergência entre o design de interfaces e o desenvolvimento de software. Como graduanda em Análise e Desenvolvimento de Sistemas, meu foco está em entregar produtos digitais com solidez técnica e excelente usabilidade.',
      bioP2:
        'Minha trajetória une a pesquisa e prototipagem no Figma — aplicando princípios de UI/UX, arquitetura de informação e design systems — à implementação no Front-End com React, JavaScript e TailwindCSS.',
      resume: 'CURRÍCULO ↗',
      github: 'GITHUB',
      linkedin: 'LINKEDIN',
      specTitle: 'ESPECIFICAÇÕES TÉCNICAS',
      catDesign: '01. UI/UX & DESIGN',
      catFront: '02. FRONT-END DEV',
      catTools: '03. FERRAMENTAS & FLUXO',
      statusLabel: 'STATUS DA SESSÃO',
      statusVal: 'DISPONÍVEL PARA PROJETOS',
    },
    en: {
      tag: '[ PROFILE ]',
      role: 'Front-End Developer & UI/UX Designer',
      heading:
        'Crafting complex requirements into functional, accessible, and refined interfaces.',
      bioP1:
        'Working at the intersection of interface design and software development. As a Software Analysis and Development student, my focus is on delivering digital products with technical strength and great usability.',
      bioP2:
        'My journey combines research and prototyping in Figma — applying UI/UX principles, information architecture, and design systems — with Front-End implementation using React, JavaScript, and TailwindCSS.',
      resume: 'RESUME ↗',
      github: 'GITHUB',
      linkedin: 'LINKEDIN',
      specTitle: 'TECHNICAL SPECIFICATIONS',
      catDesign: '01. UI/UX & DESIGN',
      catFront: '02. FRONT-END DEV',
      catTools: '03. TOOLS & WORKFLOW',
      statusLabel: 'SESSION STATUS',
      statusVal: 'AVAILABLE FOR PROJECTS',
    },
  };

  const t = content[lang];

  const skills = {
    design: [
      'Figma',
      'UI Design',
      'UX Research',
      'Prototyping',
      'Design Systems',
    ],
    frontend: [
      'React',
      'JavaScript',
      'TailwindCSS',
      'HTML5 / CSS3',
      'Git / GitHub',
    ],
    tools: ['Vite', 'NPM', 'VS Code', 'PostgreSQL (Estudando)'],
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-fade-in pb-12">
      <section className="border-b border-frame pb-8">
        <div className="flex items-center justify-between font-mono text-xs text-neutral-500 mb-2 uppercase tracking-widest">
          <span>{t.tag}</span>
          <span className="hidden sm:inline">LOC: FORTALEZA, BR</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-2 max-w-4xl text-(--color-brand-dark)">
          {t.heading}
        </h1>
        <span className="font-mono text-base uppercase tracking-wider text-neutral-600 block">
          // {t.role}
        </span>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-neutral-800 font-sans">
            <p className="border-l-2 border-black pl-4 py-0.5">{t.bioP1}</p>
            <p>{t.bioP2}</p>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4 font-mono text-xs">
            <a
              href={lang === 'pt' ? cvPt : cvEn}
              target="_blank"
              rel="noreferrer"
              className="bg-(--color-brand-dark) text-white px-6 py-3 border border-black hover:bg-neutral-800 transition-colors flex items-center gap-2 font-bold tracking-wider"
            >
              {t.resume}
            </a>

            <a
              href="https://github.com/BrunaDamazia"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-3 border border-black hover:bg-neutral-200 transition-colors font-bold"
            >
              {t.github} ↗
            </a>

            <a
              href="https://www.linkedin.com/in/brunadamazia/"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-3 border border-black hover:bg-neutral-200 transition-colors font-bold"
            >
              {t.linkedin} ↗
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 border border-black bg-white p-6 shadow-[4px_4px_0px_0px_rgba(30,29,27,1)] relative">
          {/* Marcação de cantoneira editorial */}
          <div className="absolute top-0 right-0 bg-black text-white px-2 py-0.5 font-mono text-[10px]">
            SPEC_SYS
          </div>

          <h3 className="font-mono text-xs font-bold uppercase tracking-wider border-b border-black pb-3 mb-6">
            // {t.specTitle}
          </h3>

          <div className="space-y-6 font-mono text-xs">
            {/* Categoria 1: Design */}
            <div>
              <span className="text-neutral-500 block mb-2">{t.catDesign}</span>
              <div className="flex flex-wrap gap-1.5">
                {skills.design.map((item) => (
                  <span
                    key={item}
                    className="border border-black px-2 py-1 bg-brand-canvas text-neutral-900"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Categoria 2: Front-End */}
            <div>
              <span className="text-neutral-500 block mb-2">{t.catFront}</span>
              <div className="flex flex-wrap gap-1.5">
                {skills.frontend.map((item) => (
                  <span
                    key={item}
                    className="border border-black px-2 py-1 bg-brand-canvas text-neutral-900"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Categoria 3: Tools */}
            <div>
              <span className="text-neutral-500 block mb-2">{t.catTools}</span>
              <div className="flex flex-wrap gap-1.5">
                {skills.tools.map((item) => (
                  <span
                    key={item}
                    className="border border-black px-2 py-1 bg-brand-canvas text-neutral-900"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-black flex justify-between items-center font-mono text-[10px] text-neutral-500">
            <span>{t.statusLabel}</span>
            <span className="text-emerald-700 font-bold">● {t.statusVal}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
