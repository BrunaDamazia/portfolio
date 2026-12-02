import cvPt from '../../public/resume/Bruna_Damazia_Desenvolvedora_Frontend.pdf';
import cvEn from '../../public/resume/Bruna_Damazia_Frontend_Developer.pdf';

export default function Home({ lang }: { lang: 'pt' | 'en' }) {
  const content = {
    pt: {
      tag: '[ PROFILE ]',
      role: 'Desenvolvedora Front-End',
      heading: 'Bruna Damazia',
      bioP1:
        'Desenvolvo interfaces web modernas, responsivas e acessíveis com foco em arquitetura de componentes, performance e código limpo. Graduanda em Análise e Desenvolvimento de Sistemas, atuo na construção de aplicações escaláveis utilizando React.js, TypeScript e Tailwind CSS.',
      bioP2:
        'Minha base complementar em UI/UX e Design Systems no Figma facilita a tradução fiel de protótipos para o código e a colaboração direta com equipes multidisciplinares usando Git e metodologias ágeis.',
      resume: 'CURRÍCULO ↗',
      github: 'GITHUB',
      linkedin: 'LINKEDIN',
      specTitle: 'ESPECIFICAÇÕES TÉCNICAS',
      catFront: '01. FRONT-END DEV',
      catTools: '02. ECOSSISTEMA & PRÁTICAS',
      catDesign: '03. UI/UX & DESIGN',
      statusLabel: 'STATUS DA SESSÃO',
      statusVal: 'DISPONÍVEL PARA PROJETOS',
    },
    en: {
      tag: '[ PROFILE ]',
      heading: 'Bruna Damazia',
      role: 'Front-End Developer',
      bioP1:
        'I build modern, responsive, and accessible web interfaces focused on component architecture, web performance, and clean code. Currently pursuing a degree in Systems Analysis and Development, I develop scalable applications using React.js, TypeScript, and Tailwind CSS.',
      bioP2:
        'My complementary background in UI/UX and Figma Design Systems bridges the gap between design and engineering, ensuring pixel-accurate implementation and smooth collaboration in agile, cross-functional teams.',
      resume: 'RESUME ↗',
      github: 'GITHUB',
      linkedin: 'LINKEDIN',
      specTitle: 'TECHNICAL SPECIFICATIONS',
      catFront: '01. FRONT-END DEV',
      catTools: '02. ECOSYSTEM & PRACTICES',
      catDesign: '03. UI/UX & DESIGN',
      statusLabel: 'SESSION STATUS',
      statusVal: 'AVAILABLE FOR PROJECTS',
    },
  };

  const t = content[lang];

  const skills = {
    frontend: [
      'TypeScript',
      'React.js',
      'JavaScript (ES6+)',
      'TailwindCSS',
      'HTML5',
      'CSS3',
      'Acessibilidade (a11y)',
      'Componentização',
      'Design Responsivo',
    ],
    tools: [
      'Git / GitHub',
      'Pull Requests',
      'Vite', 
      'SQL',
      'Scrum', 
      'Kanban',
      'Performance Web',
    ],
    design: [
      'Figma',
      'Prototipação',
      'Design Systems',
      'Auto Layout',
      'Tokens Visuais',
      'Handoff',
    ],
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
          {t.role}
        </span>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-neutral-800 font-sans">
            <p>{t.bioP1}</p>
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
          <div className="absolute top-0 right-0 bg-black text-white px-2 py-0.5 font-mono text-[10px]">
            SPEC_SYS
          </div>

          <h3 className="font-mono text-xs font-bold uppercase tracking-wider border-b border-black pb-3 mb-6">
            // {t.specTitle}
          </h3>

          <div className="space-y-6 font-mono text-xs">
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
          </div>
        </div>
      </div>
    </div>
  );
}
