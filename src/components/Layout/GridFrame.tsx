import { ReactNode } from 'react';

// Tipagem da propriedade children
interface GridFrameProps {
  children: ReactNode;
}

export default function GridFrame({ children }: GridFrameProps) {
  return (
    <div className="flex-1 flex flex-col min-w-0 bg-brand-canvas relative overflow-hidden">
      
      <div className="flex-1 flex min-h-0">
        
        {/* Typo de classe corrigido aqui */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10 text-brand-dark">
          {children}
        </main>
        
        <div className="hidden lg:flex w-12 border-l border-frame flex-col bg-brand-canvas shrink-0">
          <div className="h-12 border-b border-frame bg-brand-canvas"></div>
          <div className="flex-1"></div>
        </div>
      </div>

      <footer className="h-12 border-t border-frame flex items-center bg-brand-canvas shrink-0">
        <div className="w-12 h-full border-r border-frame shrink-0"></div>
        <div className="flex-1 px-4 font-mono text-[10px] text-neutral-500 uppercase tracking-widest flex items-center justify-between">
          <span>PORTFOLIO_OS_V2</span>
          <span className="hidden sm:inline">GRID_SYSTEM // ACTIVE</span>
        </div>
        <div className="w-12 h-full border-l border-frame shrink-0"></div>
      </footer>

    </div>
  );
}