import { ArrowLeft, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";
import { notifications } from "@/data/mockData";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const Notifications = () => {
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
          <h1 className="text-xl font-bold">Notificaties</h1>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 py-6">
        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">Geen notificaties</p>
          </div>
        ) : (
          <div className="space-y-3 animate-fade-in">
            {notifications.map((notification) => (
              <Card
                key={notification.id}
                className={cn(
                  "p-4 shadow-soft hover:shadow-hover transition-all cursor-pointer active:scale-[0.98]",
                  !notification.read && "border-l-4 border-l-primary bg-primary-light/10"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">
                      {notification.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(notification.date).toLocaleDateString('nl-NL', {
                        day: 'numeric',
                        month: 'long'
                      })}
                    </p>
                  </div>
                  {!notification.read && (
                    <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default Notifications;
