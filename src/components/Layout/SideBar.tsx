import { useState } from 'react';
import { NavLink } from 'react-router-dom';

// 1. Tipagem das propriedades que o Sidebar recebe
interface SidebarProps {
  lang: string;
  toggleLang: () => void;
}

// 2. Interface para os itens do menu (melhora a tipagem do array)
interface MenuItem {
  label: string;
  path: string;
}

export default function Sidebar({ lang, toggleLang }: SidebarProps) {
  // O TypeScript infere automaticamente que são booleanos (true/false) pelo valor inicial
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Tipamos a constante menu com a interface criada acima
  const menu: MenuItem[] = lang === 'pt' 
    ? [ { label: 'Início', path: '/' }, { label: 'Projetos', path: '/projetos' }, { label: 'Experiência', path: '/experiencia' }, { label: 'Formação', path: '/formacao' } ]
    : [ { label: 'Home', path: '/' }, { label: 'Projects', path: '/projetos' }, { label: 'Experience', path: '/experiencia' }, { label: 'Education', path: '/formacao' } ];

  return (
    <>
      {/* NAVEGAÇÃO DESKTOP (Persistente com suporte a abrir/fechar) */}
      <aside 
        className={`hidden md:flex flex-col bg-brand-dark text-white border-r border-frame shrink-0 justify-between select-none transition-all duration-300 ease-in-out ${
          isCollapsed ? 'w-16' : 'w-72 lg:w-80'
        }`}
      >
        <div>
          {/* Header do Nome + Botão Toggle de Abrir/Fechar */}
          <div className="h-12 border-b border-frame flex items-center justify-between px-4 font-mono text-sm tracking-tight font-bold">
            <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
              <span className="w-3 h-3 bg-white inline-block shrink-0"></span>
              {!isCollapsed && <span className="truncate">Bruna Damazia</span>}
            </div>

            {/* Botão de Toggle (Recolher / Expandir) */}
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1 hover:bg-neutral-800 text-neutral-400 hover:text-white font-mono text-xs border border-transparent hover:border-neutral-700 transition-colors"
              title={isCollapsed ? "Expandir Sidebar" : "Recolher Sidebar"}
            >
              {isCollapsed ? '»' : '«'}
            </button>
          </div>

          {/* Links de Navegação */}
          <nav className="p-3 flex flex-col gap-2 font-mono text-xs uppercase tracking-wider">
            {menu.map((item, idx) => (
              <NavLink 
                key={item.path} 
                to={item.path} 
                title={isCollapsed ? item.label : undefined}
                className={({ isActive }) => 
                  `flex items-center gap-3 py-2.5 px-3 border border-transparent transition-all overflow-hidden ${
                    isCollapsed ? 'justify-center px-0' : ''
                  } ${
                    isActive ? 'border-neutral-700 bg-neutral-900 text-white' : 'text-neutral-400 hover:text-white'
                  }`
                }
              >
                <span className="text-neutral-500 font-bold shrink-0">0{idx + 1}.</span>
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Rodapé da Sidebar */}
        <div className={`p-4 border-t border-frame flex items-center font-mono text-xs text-neutral-400 ${
          isCollapsed ? 'flex-col gap-3 justify-center' : 'justify-between'
        }`}>
          <button 
            onClick={toggleLang} 
            className="hover:text-white uppercase border border-neutral-700 px-2 py-1 shrink-0"
          >
            [{lang}]
          </button>
          {!isCollapsed && <span className="whitespace-nowrap">2026 // DEV</span>}
        </div>
      </aside>

      {/* HEADER MOBILE (Menu Hamburguer em telas pequenas) */}
      <div className="md:hidden h-12 bg-brand-dark text-white border-b border-frame flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-3 font-mono text-xs font-bold uppercase">
          <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="p-1 focus:outline-none">
            <div className="w-4 h-0.5 bg-white mb-1"></div>
            <div className="w-4 h-0.5 bg-white mb-1"></div>
            <div className="w-4 h-0.5 bg-white"></div>
          </button>
          <span>Bruna Damazia</span>
        </div>
        <button onClick={toggleLang} className="font-mono text-xs uppercase border border-neutral-700 px-2 py-0.5">
          {lang}
        </button>
      </div>

      {/* OVERLAY MOBILE */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 bg-brand-dark text-white z-40 pt-16 p-6 flex flex-col justify-between">
          <nav className="flex flex-col gap-6 font-mono text-sm uppercase">
            {menu.map((item, idx) => (
              <NavLink 
                key={item.path} 
                to={item.path} 
                onClick={() => setIsMobileOpen(false)}
                className="flex items-center gap-4 py-2 border-b border-neutral-800"
              >
                <span className="text-neutral-500">0{idx + 1}.</span>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}