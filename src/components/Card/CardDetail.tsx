interface CardDetailProps {
  children: string;
}

export default function CardDetail({ children }: CardDetailProps) {
  return (
    <div className="absolute top-0 right-0 bg-black text-white px-3 py-1 font-mono text-[10px] font-bold tracking-widest uppercase z-10">
      {children}
    </div>
  );
}