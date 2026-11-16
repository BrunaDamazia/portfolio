interface HeaderSectionProps {
  title: string;
  subtitle?: string; 
  description?: string;
}
function HeaderSection({ title, subtitle, description }: HeaderSectionProps) {
  return (
    <header>

      {subtitle && <p>{subtitle}</p>}
      
      <h1 className="text-3xl font-bold">{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}

export default HeaderSection;