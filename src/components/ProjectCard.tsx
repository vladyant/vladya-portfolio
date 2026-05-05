import { motion } from "motion/react";

interface ProjectCardProps {
  title: string;
  description: string;
  tools: string[];
  imageUrl: string;
}

export const ProjectCard = ({ title, description, tools, imageUrl }: ProjectCardProps) => {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="flex flex-col gap-3 group"
    >
      <div className="bg-retro-coral retro-border shadow-sm p-4 flex flex-col justify-between overflow-hidden relative aspect-video">
        <div className="font-display text-5xl leading-none font-black opacity-10 absolute -right-4 top-10 rotate-12 select-none group-hover:rotate-0 transition-transform duration-500">
          WORK
        </div>
        <div className="w-full h-full border border-white/30 flex items-center justify-center relative z-10 overflow-hidden rounded-sm">
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110 opacity-90 group-hover:opacity-100"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
      <div>
        <h3 className="font-display font-bold text-lg leading-tight mb-1">{title}</h3>
        <p className="text-xs opacity-80 leading-relaxed font-medium mb-3">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tools.map((tool) => (
            <span 
              key={tool} 
              className="px-2 py-0.5 retro-border-thin bg-retro-yellow rounded-sm text-[9px] font-mono font-bold uppercase"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
