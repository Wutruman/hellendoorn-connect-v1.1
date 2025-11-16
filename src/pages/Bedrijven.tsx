import { ArrowLeft, Clock, Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";
import { companies } from "@/data/mockData";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Bedrijven = () => {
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
          <h1 className="text-xl font-bold">Bedrijven</h1>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 py-6">
        <div className="space-y-4 animate-fade-in">
          {companies.map((company) => (
            <Card key={company.id} className="p-5 shadow-soft hover:shadow-hover transition-shadow">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-semibold text-lg text-foreground">{company.name}</h3>
                  <Badge variant="outline" className="mt-2">{company.category}</Badge>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-3">{company.description}</p>

              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <Clock className="h-4 w-4 text-primary" />
                <span>{company.openingHours}</span>
              </div>

              {company.hasVacancies && company.vacancies && (
                <div className="border-t border-border pt-3 mt-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase className="h-4 w-4 text-primary" />
                    <span className="font-medium text-sm">Huidige vacatures:</span>
                  </div>
                  <ul className="space-y-1 mb-3">
                    {company.vacancies.map((vacancy, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground pl-4">
                        • {vacancy}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" size="sm" className="w-full">
                    Bekijk vacatures
                  </Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Bedrijven;
