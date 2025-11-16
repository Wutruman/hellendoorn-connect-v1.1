import { ArrowLeft, User, Settings, Bell, HelpCircle, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const Profile = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: Settings, label: "Instellingen", action: () => {} },
    { icon: Bell, label: "Notificatie voorkeuren", action: () => {} },
    { icon: HelpCircle, label: "Help & Support", action: () => {} },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-light/20 to-background pb-20">
      <header className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-4 px-4 shadow-soft sticky top-0 z-40">
        <div className="max-w-screen-xl mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="p-2 rounded-full hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-xl font-bold">Profiel</h1>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 py-6">
        <Card className="p-6 shadow-soft mb-6 animate-fade-in">
          <div className="flex flex-col items-center text-center">
            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-4xl mb-4">
              👤
            </div>
            <h2 className="text-xl font-semibold text-foreground">Demo Gebruiker</h2>
            <p className="text-sm text-muted-foreground mt-1">demo@hellendoorn.nl</p>
          </div>
        </Card>

        <Card className="p-4 shadow-soft mb-4 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <div key={item.label}>
                <button
                  onClick={item.action}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-left"
                >
                  <item.icon className="h-5 w-5 text-primary" />
                  <span className="text-foreground font-medium">{item.label}</span>
                </button>
                {index < menuItems.length - 1 && <Separator className="my-1" />}
              </div>
            ))}
          </div>
        </Card>

        <Button
          variant="outline"
          className="w-full justify-start gap-3 h-12 animate-fade-in"
          style={{ animationDelay: '200ms' }}
        >
          <LogOut className="h-5 w-5 text-destructive" />
          <span className="text-destructive font-medium">Uitloggen</span>
        </Button>
      </main>

      <BottomNav />
    </div>
  );
};

export default Profile;
