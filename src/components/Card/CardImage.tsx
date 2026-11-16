interface CardImageProps {
  src: string;
  alt: string;
  className?: string;
}

function CardImage({ src, alt, className = '' }: CardImageProps) {
  return (
    <div className={`border border-black w-full overflow-hidden mb-6 ${className}`}>
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
    </div>
  );
}

export default CardImage;