import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";
import { announcements } from "@/data/mockData";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Gemeente = () => {
  const navigate = useNavigate();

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
          <h1 className="text-xl font-bold">Mijn Gemeente</h1>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 py-6">
        <div className="space-y-4 animate-fade-in">
          {announcements.map((announcement) => (
            <Card key={announcement.id} className="p-4 shadow-soft hover:shadow-hover transition-shadow">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-semibold text-lg text-foreground">{announcement.title}</h3>
                <Badge variant="secondary">{announcement.category}</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{announcement.text}</p>
              <p className="text-xs text-muted-foreground">
                {new Date(announcement.date).toLocaleDateString('nl-NL', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </p>
            </Card>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Gemeente;
