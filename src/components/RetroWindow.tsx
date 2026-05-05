import { motion } from "motion/react";
import { ReactNode } from "react";

interface RetroWindowProps {
  title?: string;
  children: ReactNode;
  className?: string;
  headerColor?: string;
  onClose?: () => void;
}

export const RetroWindow = ({ 
  title, 
  children, 
  className = "", 
  headerColor = "bg-retro-coral",
  onClose
}: RetroWindowProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className={`retro-border bg-retro-cream rounded-[4px] overflow-hidden retro-shadow ${className}`}
    >
      {/* Window Header */}
      <div className={`retro-window-header border-b-2 border-retro-brown ${headerColor} px-4 py-2 flex items-center justify-between`}>
        {title && (
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider select-none">
            {title}
          </span>
        )}
        <div className="flex gap-1.5 ml-auto">
          <div className="w-3.5 h-3.5 border-2 border-retro-brown bg-white rounded-sm" />
          {onClose ? (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="w-3.5 h-3.5 border-2 border-retro-brown bg-retro-coral hover:bg-red-400 transition-colors rounded-sm cursor-pointer"
            />
          ) : (
            <div className="w-3.5 h-3.5 border-2 border-retro-brown bg-white rounded-sm" />
          )}
        </div>
      </div>

      {/* Window Content */}
      <div className="p-5 md:p-8">
        {children}
      </div>
    </motion.div>
  );
};
