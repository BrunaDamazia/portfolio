import { useState } from 'react';
import Card from '../components/Card/Card';
import JobContent from '../components/Card/JobContent';
import Button from '../components/UI/Button';

interface ExperiencesProps {
  lang: 'pt' | 'en';
}

const content = {
  pt: {
    moreInfo: '+ MAIS INFO',
    lessInfo: '- MENOS INFO',
    viewProject: 'PROJETO ↗',
    gid: {
      subtitle: 'Projeto Voluntário',
      title: 'GID - Gênero, Inclusão e Diversidade',
      extraInfo:
        'Plataforma de impacto social voltada à comunidade LGBTQIAPN+. Atuação em squad multidisciplinar remota seguindo fluxo ágil (Kanban), com foco em escalabilidade de componentes, revisão de Pull Requests e qualidade de entrega junto ao time de QA.',
      devRole: 'Desenvolvedora Front-End',
      devPeriod: 'JAN/2025 - ATUALMENTE',
      devTasks: [
        'Desenvolvo interfaces web com HTML, CSS, TypeScript e Tailwind CSS, evoluindo a arquitetura para React.js e criando componentes reutilizáveis para eliminar duplicação de código.',
        'Converto protótipos do Figma em páginas funcionais e responsivas, garantindo fidelidade visual entre desktop e mobile.',
        'Colaboro em equipe multidisciplinar (UX/UI, Back-end e QA) utilizando Git/GitHub, Pull Requests e code reviews.',
        'Apoio a liderança técnica na gestão do fluxo Kanban, participando do refinamento e priorização de tarefas para manter entregas contínuas.',
        'Identifico, reproduzo e corrijo bugs de interface antes da entrega ao time.'
      ],
      designRole: 'UI/UX Designer',
      designPeriod: 'JAN/2025 - JUL/2026',
      designTasks: [
        'Desenvolvo e mantenho bibliotecas de componentes escaláveis no Figma (utilizando Auto Layout, variantes e tokens visuais), garantindo padronização entre o design e a arquitetura de componentes do front-end.',
        'Crio interfaces de alta fidelidade responsivas (desktop e mobile), aplicando hierarquia visual, tipografia e sistemas de grid para elevar a clareza e a consistência entre telas.',
        'Defino estados de interação (hover, focus, disabled) e critérios de acessibilidade (contraste e legibilidade), otimizando o handoff técnico e reduzindo retrabalho na implementação.',
        'Estruturo fluxos de navegação e protótipos interativos para novas funcionalidades em alinhamento contínuo com os times de produto e desenvolvimento.'
      ]
    },
    jessika: {
      subtitle: 'Projeto Freelance',
      title: 'Jessika Beauty Clinic',
      extraInfo:
        'Redesign completo e migração de um site estático anterior (feito no Canva) para uma aplicação web moderna em React, Vite e Tailwind CSS, estruturada para carregamento rápido, SEO técnico e conversão de agendamentos via WhatsApp.',
      role: 'Desenvolvedora Front-End',
      period: 'AGO/2025 - SET/2026',
      tasks: [
        'Desenvolvi a aplicação web responsiva em React.js e Vite com arquitetura modular de componentes reutilizáveis.',
        'Construí layouts mobile-first com Tailwind CSS, CSS Grid e Flexbox.',
        'Implementei HTML5 semântico e boas práticas de acessibilidade (a11y), otimizando a navegação para leitores de tela e SEO técnico.',
        'Otimizei a performance e gerenciei assets estáticos no Vite para garantir carregamento rápido.'
      ]
    }
  },
  en: {
    moreInfo: '+ MORE INFO',
    lessInfo: '- LESS INFO',
    viewProject: 'PROJECT ↗',
    gid: {
      subtitle: 'Volunteer Project',
      title: 'GID - Gender, Inclusion & Diversity',
      extraInfo:
        'Social impact platform dedicated to the LGBTQIAPN+ community. Working in a remote multidisciplinary squad using Kanban, focusing on scalable components, Pull Request reviews, and UI quality alongside the QA team.',
      devRole: 'Front-End Developer',
      devPeriod: 'JAN/2025 - PRESENT',
      devTasks: [
        'Develop web interfaces with HTML, CSS, TypeScript, and Tailwind CSS, evolving the architecture to React.js and building reusable components to eliminate code duplication.',
        'Convert Figma prototypes into functional, responsive pages, ensuring visual fidelity across desktop and mobile.',
        'Collaborate within a multidisciplinary team (UX/UI, Back-end, and QA) using Git/GitHub, Pull Requests, and code reviews.',
        'Support tech leadership in managing the Kanban workflow, participating in task refinement and prioritization to maintain continuous delivery.',
        'Identify, reproduce, and fix UI bugs prior to team handoff.'
      ],
      designRole: 'UI/UX Designer',
      designPeriod: 'JAN/2025 - JUL/2026',
      designTasks: [
        'Build and maintain scalable component libraries in Figma (using Auto Layout, variants, and visual tokens), ensuring consistency between design and front-end architecture.',
        'Create responsive high-fidelity interfaces (desktop and mobile), applying visual hierarchy, typography, and grid systems for clarity across screens.',
        'Define interaction states (hover, focus, disabled) and accessibility criteria (contrast and readability), streamlining developer handoff and reducing rework.',
        'Structure user flows and interactive prototypes for new features in continuous alignment with product and engineering teams.'
      ]
    },
    jessika: {
      subtitle: 'Freelance Project',
      title: 'Jessika Beauty Clinic',
      extraInfo:
        'Full redesign and migration from a previous Canva website to a modern web application built with React, Vite, and Tailwind CSS, engineered for fast loading, technical SEO, and WhatsApp booking conversion.',
      role: 'Front-End Developer',
      period: 'AUG/2025 - SEP/2026',
      tasks: [
        'Developed a responsive web application in React.js and Vite with a modular architecture of reusable components.',
        'Built mobile-first layouts using Tailwind CSS, CSS Grid, and Flexbox.',
        'Implemented semantic HTML5 and accessibility (a11y) best practices, optimizing screen reader navigation and technical SEO.',
        'Optimized performance and managed static assets in Vite to ensure fast load times.'
      ]
    }
  }
};

export default function Experiences({ lang }: ExperiencesProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const t = content[lang];

  const handleToggleInfo = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-12">

      <Card
        cornerTag="LOG_01"
        subtitle={t.gid.subtitle}
        title={t.gid.title}
        footer={
          <Button variant="filled" onClick={() => handleToggleInfo('gid')}>
            {expandedId === 'gid' ? t.lessInfo : t.moreInfo}
          </Button>
        }
      >
        <JobContent
          isTimeline={true}
          role={t.gid.devRole}
          period={t.gid.devPeriod}
          tasks={t.gid.devTasks}
        />

        <JobContent
          isTimeline={true}
          role={t.gid.designRole}
          period={t.gid.designPeriod}
          tasks={t.gid.designTasks}
        />

        {expandedId === 'gid' && (
          <div className="mt-6 border border-black bg-[#F9F9F6] p-4 font-mono text-[13px] text-neutral-800 leading-relaxed">
            {t.gid.extraInfo}
          </div>
        )}
      </Card>

      <Card
        cornerTag="LOG_02"
        subtitle={t.jessika.subtitle}
        title={t.jessika.title}
        footer={
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="filled" onClick={() => handleToggleInfo('jessika')}>
              {expandedId === 'jessika' ? t.lessInfo : t.moreInfo}
            </Button>
            <Button
              variant="outlined"
              href="https://jessikaalbuquerquebeauty.vercel.app/"
              target="_blank"
            >
              {t.viewProject}
            </Button>
          </div>
        }
      >
        <JobContent
          isTimeline={false}
          role={t.jessika.role}
          period={t.jessika.period}
          tasks={t.jessika.tasks}
        />

        {expandedId === 'jessika' && (
          <div className="mt-6 border border-black bg-[#F9F9F6] p-4 font-mono text-[13px] text-neutral-800 leading-relaxed">
            {t.jessika.extraInfo}
          </div>
        )}
      </Card>
    </div>
  );
}