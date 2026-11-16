import { ReactNode } from 'react';
import CardDetail from './CardDetail';
import Divisor from '../UI/Divisor';

interface CardProps {
  cornerTag?: string;
  subtitle?: string;  
  title?: string;  
  headerTag?: ReactNode; 
  children: ReactNode;
  footer?: ReactNode;
}

export default function Card({ 
  cornerTag, 
  subtitle, 
  title, 
  headerTag, 
  children, 
  footer 
}: CardProps) {
  return (
    <article className="relative border border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 sm:p-8 flex flex-col mb-10">
      
      {cornerTag && <CardDetail>{cornerTag}</CardDetail>}
      
      {(subtitle || title) && (
        <div className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            {subtitle && (
              <span className="font-mono text-[12px] text-neutral-400 block mb-1">
                // {subtitle}
              </span>
            )}
            {title && (
              <h2 className="text-[20px] sm:text-[24px] font-bold font-sans text-black leading-tight">
                {title}
              </h2>
            )}
          </div>
          
          {headerTag && (
            <div className="shrink-0 mb-1">
              {headerTag}
            </div>
          )}
        </div>
      )}

      {(subtitle || title) && <Divisor className="mb-8" />}
      
      <div className="flex-1">
        {children}
      </div>
      
      {footer && (
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {footer}
        </div>
      )}
      
    </article>
  );
}