import { Building2, MessageSquare, Dumbbell, Palette, Calendar, Briefcase } from "lucide-react";
import { CategoryButton } from "@/components/CategoryButton";
import { BottomNav } from "@/components/BottomNav";

const Index = () => {
  const categories = [
    { 
      icon: Building2, 
      title: "Mijn Gemeente", 
      path: "/gemeente",
      gradientFrom: "hsla(217, 91%, 60%, 0.7)",
      gradientTo: "hsla(217, 91%, 50%, 0.8)"
    },
    { 
      icon: MessageSquare, 
      title: "Prikbord", 
      path: "/prikbord",
      gradientFrom: "hsla(38, 92%, 50%, 0.7)",
      gradientTo: "hsla(25, 95%, 53%, 0.8)"
    },
    { 
      icon: Dumbbell, 
      title: "Sport", 
      path: "/sport",
      gradientFrom: "hsla(0, 84%, 60%, 0.7)",
      gradientTo: "hsla(10, 90%, 55%, 0.8)"
    },
    { 
      icon: Palette, 
      title: "Hobby", 
      path: "/hobby",
      gradientFrom: "hsla(280, 70%, 60%, 0.7)",
      gradientTo: "hsla(320, 75%, 55%, 0.8)"
    },
    { 
      icon: Calendar, 
      title: "Evenementen", 
      path: "/evenementen",
      gradientFrom: "hsla(173, 80%, 40%, 0.7)",
      gradientTo: "hsla(188, 85%, 45%, 0.8)"
    },
    { 
      icon: Briefcase, 
      title: "Bedrijven", 
      path: "/bedrijven",
      gradientFrom: "hsla(231, 48%, 48%, 0.7)",
      gradientTo: "hsla(250, 60%, 50%, 0.8)"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-light/20 to-background pb-20">
      <header className="bg-gradient-to-r from-primary to-accent text-white py-10 px-4 shadow-soft">
        <div className="max-w-screen-xl mx-auto flex flex-col items-center justify-center min-h-[180px] md:min-h-[200px]">
          <img 
            src="/logo.png" 
            alt="Gemeente Hellendoorn" 
            className="h-24 md:h-32 lg:h-36 w-auto mb-4 object-contain max-w-full"
          />
          <p className="text-white/90 text-sm md:text-base font-medium">Jouw community app</p>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6 animate-fade-in">
          {categories.map((category) => (
            <CategoryButton
              key={category.path}
              icon={category.icon}
              title={category.title}
              path={category.path}
              gradientFrom={category.gradientFrom}
              gradientTo={category.gradientTo}
            />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Index;
