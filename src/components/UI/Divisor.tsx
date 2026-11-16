interface DivisorProps {
  className?: string;
}

function Divisor({ className = '' }: DivisorProps) {
  return (
    <hr className={`border-t border-neutral-300 w-full ${className}`} />
  );
}

export default Divisor;