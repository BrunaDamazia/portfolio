import Card from '../components/Card/Card';
import JobContent from '../components/Card/JobContent';
import Button from '../components/UI/Button';

export default function Experiences() {
  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-12">
      <Card 
        cornerTag="LOG_01" 
        subtitle="Projeto Voluntário" 
        title="GID - Gênero, Inclusão e Diversidade"
        footer={
          <Button variant="filled">
            + MAIS INFO
          </Button>
        }
      >
        <JobContent 
          isTimeline={true}
          role="Desenvolvedora Front-End"
          period="JAN/2025 - ATUALMENTE"
          tasks={[
            'Desenvolvo interfaces web com HTML, CSS, TypeScript e Tailwind CSS, evoluindo a arquitetura para React.js e criando componentes reutilizáveis para eliminar duplicação de código.',
            'Converto protótipos do Figma em páginas funcionais e responsivas, garantindo fidelidade visual entre desktop e mobile.',
            'Colaboro em equipe multidisciplinar (UX/UI, Back-end e QA) utilizando Git/GitHub, Pull Requests e code reviews.',
            'Apoio a liderança técnica na gestão do fluxo Kanban, participando do refinamento e priorização de tarefas para manter entregas contínuas.',
            'Identifico, reproduzo e corrijo bugs de interface antes da entrega ao time.'
          ]}
        />

        <JobContent 
          isTimeline={true}
          role="UI/UX Designer"
          period="JAN/2025 - atualmente"
          tasks={[
            'Desenvolvo e mantenho bibliotecas de componentes escaláveis no Figma (utilizando Auto Layout, variantes e tokens visuais), garantindo padronização entre o design e a arquitetura de componentes do front-end.',
            'Crio interfaces de alta fidelidade responsivas (desktop e mobile), aplicando hierarquia visual, tipografia e sistemas de grid para elevar a clareza e a consistência entre telas.',
            'Defino estados de interação (hover, focus, disabled) e critérios de acessibilidade (contraste e legibilidade), otimizando o handoff técnico e reduzindo retrabalho na implementação.',
            'Estruturo fluxos de navegação e protótipos interativos para novas funcionalidades em alinhamento contínuo com os times de produto e desenvolvimento.',
          ]}
        />
      </Card>
      <Card 
        cornerTag="LOG_02" 
        subtitle="Projeto Freelance" 
        title="Jessika Beauty Clinic"
        footer={
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="filled">
              + MAIS INFO
            </Button>
            <Button variant="outlined" href="https://jessikaalbuquerquebeauty.vercel.app/" target="_blank">
              PROJETO ↗
            </Button>
          </div>
        }
      >
        <JobContent 
          isTimeline={false}
          role="Desenvolvedora Front-End"
          period="JAN/2025 - ATUALMENTE"
          tasks={[
            'Desenvolvi a aplicação web responsiva em React.js e Vite com arquitetura modular de componentes reutilizáveis.',
            'Construí layouts mobile-first com Tailwind CSS, CSS Grid e Flexbox.',
            'Implementei HTML5 semântico e boas práticas de acessibilidade (a11y), otimizando a navegação para leitores de tela e SEO técnico.',
            'Otimizei a performance e gerenciei assets estáticos no Vite para garantir carregamento rápido.'
          ]}
        />
      </Card>

    </div>
  );
}