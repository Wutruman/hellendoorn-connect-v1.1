import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";
import { posts } from "@/data/mockData";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const categoryLabels = {
  'te-koop': 'Te Koop',
  'vrijwilligers': 'Vrijwilligers',
  'vacature': 'Vacature',
  'fundraiser': 'Fundraiser',
};

const categoryColors = {
  'te-koop': 'bg-blue-100 text-blue-700 border-blue-200',
  'vrijwilligers': 'bg-green-100 text-green-700 border-green-200',
  'vacature': 'bg-purple-100 text-purple-700 border-purple-200',
  'fundraiser': 'bg-orange-100 text-orange-700 border-orange-200',
};

const Prikbord = () => {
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
          <h1 className="text-xl font-bold">Prikbord</h1>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 py-6">
        <div className="space-y-4 animate-fade-in">
          {posts.map((post) => (
            <Card
              key={post.id}
              className="p-4 shadow-soft hover:shadow-hover transition-all cursor-pointer active:scale-[0.98]"
              onClick={() => navigate(`/prikbord/${post.id}`)}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl">{post.creatorAvatar}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground">{post.title}</h3>
                      <p className="text-xs text-muted-foreground">{post.creatorName}</p>
                    </div>
                    <Badge className={categoryColors[post.category]}>
                      {categoryLabels[post.category]}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{post.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(post.date).toLocaleDateString('nl-NL', {
                      day: 'numeric',
                      month: 'long'
                    })}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Prikbord;
