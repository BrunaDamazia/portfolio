import { useState } from 'react';
import gidImg from '../assets/images/gid.jpg';
import lirioDoValeImg from '../assets/images/lirioDoVale.png';
import amelieImg from '../assets/images/amelie.png';
import beautyClinicImg from '../assets/images/beautyClinic.png';
import bikcraftImg from '../assets/images/bikcraft.png';
import amigoSecretoImg from '../assets/images/amigoSecreto.png';

interface Project {
  id: string;
  title: string;
  type: string;
  status: string;
  desc: {
    pt: string;
    en: string;
  };
  tags: string[];
  img: string;
  link: string;
}

interface ProjectsProps {
  lang: 'pt' | 'en';
}

export default function Projects({ lang }: ProjectsProps) {
  const [filter, setFilter] = useState<string>('Todos');

  const content = {
    pt: {
      tag: '[ CATALOGO // PROJETOS_SELECIONADOS ]',
      title: 'Projetos.',
      subtitle: 'Aplicações web, protótipos e estudos de interface.',
      fAll: 'TODOS',
      fPro: 'PROFISSIONAL',
      fStudy: 'ESTUDO',
      fEmAndamento: 'EM ANDAMENTO',
      fConcluido: 'CONCLUÍDO',
      btnInfo: '+ INFO',
      btnLive: 'VER PROJETO ↗',
    },
    en: {
      tag: '[ CATALOG // SELECTED_PROJECTS ]',
      title: 'Projects.',
      subtitle: 'Web applications, prototypes, and interface studies.',
      fAll: 'ALL',
      fPro: 'PROFESSIONAL',
      fStudy: 'STUDY',
      fEmAndamento: 'IN PROGRESS',
      fConcluido: 'COMPLETED',
      btnInfo: '+ INFO',
      btnLive: 'PROJECT ↗',
    }
  };

  const t = content[lang];

  const projects: Project[] = [
    {
      id: 'gid',
      title: 'GID - Gênero, Inclusão e Diversidade',
      type: 'Profissional',
      status: 'Em andamento',
      desc: {
        pt: 'Landing page para salão de beleza com foco em agendamento e apresentação de serviços de estética.',
        en: 'Beauty salon landing page focusing on appointment scheduling and service presentation.'
      },
      tags: ['Typescript', 'Next.js', 'TailwindCSS', 'Git'],
      img: gidImg,
      link: '#'
      
    },
       {
      id: 'beauty-clinic',
      title: 'Jessika Albuquerque Beauty Clinic',
      type: 'Profissional',
      status: 'Concluído',
      desc: {
        pt: 'Landing page para salão de beleza com foco em agendamento e apresentação de serviços de estética.',
        en: 'Beauty salon landing page focusing on appointment scheduling and service presentation.'
      },
      tags: ['Typescript', 'Next.js', 'TailwindCSS', 'Git'],
      img: beautyClinicImg,
      link: 'https://jessikaalbuquerquebeauty.vercel.app/'
    },
    {
      id: 'lirio-do-vale',
      title: 'Lírio do Vale',
      type: 'Estudo',
      status: 'Em andamento',
      desc: {
        pt: 'Interface para monitoramento e agendamento focado em conscientização ambiental. Desenvolvimento do layout e componentes responsivos.',
        en: 'Environmental awareness monitoring and scheduling interface. Layout and responsive component development.'
      },
      tags: ['React.js', 'Tailwind', 'JavaScript'],
      img: lirioDoValeImg,
      link: 'https://liriodovaleeventos.vercel.app/'
    },
    {
      id: 'amelie',
      title: 'Amélie - Café e Confeitaria',
      type: 'Estudo',
      status: 'Concluído',
      desc: {
        pt: 'Interface para monitoramento e agendamento focado em conscientização ambiental. Desenvolvimento do layout e componentes responsivos.',
        en: 'Environmental awareness monitoring and scheduling interface. Layout and responsive component development.'
      },
      tags: ['React.js', 'Tailwind', 'JavaScript'],
      img: amelieImg,
      link: '#'
    },
    {
      id: 'bikcraft',
      title: 'Bikcraft',
      type: 'Estudo',
      status: 'Concluído',
      desc: {
        pt: 'E-commerce conceitual de bicicletas elétricas personalizadas de alta performance.',
        en: 'Conceptual e-commerce for high-performance custom electric bicycles.'
      },
      tags: ['HTML', 'CSS', 'JavaScript'],
      img: bikcraftImg,
      link: '#'
    },
    {
      id: 'amigo-secreto',
      title: 'Amigo Secreto',
      type: 'Estudo',
      status: 'Concluído',
      desc: {
        pt: 'Aplicação web simples para sorteio de amigo secreto de forma aleatória e rápida.',
        en: 'Simple web application for quick and random secret santa drawing.'
      },
      tags: ['HTML', 'CSS', 'JavaScript'],
      img: amigoSecretoImg,
      link: '#'
    }
  ];

  const filteredProjects = projects.filter(p => {
    if (filter === 'Todos') return true;
    if (filter === 'Em andamento') return p.status === 'Em andamento';
    if (filter === 'Concluído') return p.status === 'Concluído';
    return p.type === filter;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-fade-in pb-12">
      
      <header className="border-b border-frame pb-6">
        <div className="flex items-center justify-between font-mono text-xs text-neutral-500 mb-2 uppercase tracking-widest">
          <span>{t.tag}</span>
          <span>COUNT: 0{filteredProjects.length}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-dark">
          {t.title}
        </h1>
        <p className="font-mono text-xs text-neutral-600 mt-2">// {t.subtitle}</p>

        <div className="flex flex-wrap gap-2 mt-6 font-mono text-xs">
          {[
            { label: t.fAll, value: 'Todos' },
            { label: t.fPro, value: 'Profissional' },
            { label: t.fStudy, value: 'Estudo' },
            { label: t.fEmAndamento, value: 'Em andamento' },
            { label: t.fConcluido, value: 'Concluído' }
          ].map(btn => (
            <button
              key={btn.value}
              onClick={() => setFilter(btn.value)}
              className={`px-4 py-2 border border-black font-bold tracking-wider transition-colors cursor-pointer ${
                filter === btn.value 
                  ? 'bg-brand-dark text-white' 
                  : 'bg-white text-black hover:bg-neutral-200'
              }`}
            >
              [ {btn.label} ]
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((item, idx) => (
          <article 
            key={item.id} 
            className="border border-black bg-white p-6 shadow-[4px_4px_0px_0px_rgba(30,29,27,1)] relative flex flex-col justify-between"
          >
            <span className="absolute -top-1 -left-1 font-mono text-[10px]">┌</span>
            <span className="absolute -top-1 -right-1 font-mono text-[10px]">┐</span>

            <div>
              <div className="flex justify-between items-center font-mono text-xs border-b border-black pb-3 mb-4">
                <span className="font-bold">// 0{idx + 1}. {item.title}</span>
                <span className="border border-black px-2 py-0.5 bg-brand-canvas text-[10px] uppercase">
                  {item.type}
                </span>
              </div>

              <div className="border border-black p-2 bg-brand-canvas mb-4 overflow-hidden">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-48 object-cover border border-black grayscale hover:grayscale-0 transition-all duration-300" 
                />
              </div>

              <p className="text-sm font-sans text-neutral-800 mb-4 leading-relaxed">
                {item.desc[lang]}
              </p>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px] mb-6">
                {item.tags.map(tag => (
                  <span key={tag} className="border border-black px-2 py-0.5 bg-neutral-100">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-black flex gap-3 font-mono text-xs">
              <button className="flex-1 border border-black py-2.5 px-3 bg-white hover:bg-neutral-200 transition-colors font-bold cursor-pointer">
                {t.btnInfo}
              </button>
              {item.link && item.link !== '#' && (
                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 border border-black py-2.5 px-3 bg-brand-dark text-white text-center hover:bg-neutral-800 transition-colors font-bold"
                >
                  {t.btnLive}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

    </div>
  );
}