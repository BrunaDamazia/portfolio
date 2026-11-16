import SparkleIcon from '../UI/SparkleIcon';

interface JobContentProps {
  role: string;
  period: string;
  description?: string;
  tasks?: string[];
  isTimeline?: boolean; 
}

export default function JobContent({ 
  role, 
  period, 
  description, 
  tasks = [], 
  isTimeline = false 
}: JobContentProps) {
  return (
    <div className={`relative pb-8 last:pb-0 ${isTimeline ? 'pl-6 border-l border-neutral-300 ml-1' : ''}`}>
      
      {isTimeline && (
        <div className="absolute left-[-4.5px] top-1.5 w-2 h-2 bg-black rounded-full ring-4 ring-white"></div>
      )}
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-1">
        <h3 className="text-[16px] font-bold font-sans text-black">{role}</h3>
        <span className="font-mono text-[11px] uppercase text-neutral-500 tracking-wider">
          {period}
        </span>
      </div>

      <p className="font-mono text-[13px] text-neutral-700 leading-relaxed mb-4">
        {description}
      </p>

      {tasks.length > 0 && (
        <div className="border border-black bg-[#F9F9F6] p-4">
          <ul className="space-y-2.5">
            {tasks.map((task, idx) => (
              <li key={idx} className="flex items-start gap-2.5 font-sans text-[13px] text-black">
                <SparkleIcon size={14} className="mt-0.5 shrink-0" />
                <span className="leading-relaxed">{task}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}