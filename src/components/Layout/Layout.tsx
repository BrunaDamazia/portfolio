import { ReactNode } from 'react';
import Sidebar from './SideBar';
import StatusBar from './StatusBar';
import GridFrame from './GridFrame';

// Tipamos as propriedades que o Layout vai receber
interface LayoutProps {
  children: ReactNode;
  lang: string; 
  toggleLang: () => void; 
}

export default function Layout({ children, lang, toggleLang }: LayoutProps) {
  return (
    <div className="h-screen w-screen flex flex-col md:flex-row overflow-hidden bg-brand-dark">
      
      <Sidebar lang={lang} toggleLang={toggleLang} />


      <div className="flex-1 flex flex-col min-w-0 h-full">
        <StatusBar lang={lang} />
        <GridFrame>
          {children}
        </GridFrame>
      </div>

    </div>
  );
}