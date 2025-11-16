import { LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface CategoryButtonProps {
  icon: LucideIcon;
  title: string;
  path: string;
  className?: string;
  gradientFrom?: string;
  gradientTo?: string;
}

export const CategoryButton = ({ icon: Icon, title, path, className, gradientFrom, gradientTo }: CategoryButtonProps) => {
  const navigate = useNavigate();

  const gradientStyle = gradientFrom && gradientTo 
    ? { background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }
    : undefined;

  return (
    <button
      onClick={() => navigate(path)}
      style={gradientStyle}
      className={cn(
        "group relative overflow-hidden rounded-2xl p-6 shadow-soft transition-all duration-300 hover:shadow-hover hover:scale-105 active:scale-95",
        "flex flex-col items-center justify-center gap-3 min-h-[140px]",
        !gradientStyle && "bg-gradient-to-br from-primary to-accent",
        className
      )}
    >
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="rounded-full bg-white/20 p-4 backdrop-blur-sm transition-transform group-hover:scale-110">
          <Icon className="h-8 w-8 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-white text-center">
          {title}
        </h3>
      </div>
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/10 opacity-0 transition-opacity group-hover:opacity-100" />
    </button>
  );
};
