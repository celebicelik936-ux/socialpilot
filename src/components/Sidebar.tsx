
"use client";

import {
  Home,
  Calendar,
  BarChart2,
  Users,
  MessageCircle,
  Settings,
  UserCheck,
  Target,
  X,
  Eye,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { key: "dashboard", label: "Kontrol Paneli", icon: Home },
  { key: "overview", label: "Genel Bakış", icon: Eye },
  { key: "posts", label: "Gönderiler", icon: Calendar },
  { key: "analytics", label: "Analizler", icon: BarChart2 },
  { key: "engagement", label: "Etkileşim", icon: MessageCircle },
  { key: "campaigns", label: "Kampanyalar", icon: Target },
  { key: "customers", label: "Müşteriler", icon: UserCheck },
  { key: "users", label: "Kullanıcılar", icon: Users },
  { key: "settings", label: "Ayarlar", icon: Settings },
];

export function Sidebar({
  selected,
  onSelect,
  isOpen,
  onClose,
}: {
  selected: string;
  onSelect: (key: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}) {
  const handleItemClick = (key: string) => {
    onSelect(key);
    if (onClose) onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed lg:relative lg:translate-x-0 w-64 min-h-screen bg-card border-r flex flex-col z-50 transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="lg:hidden flex justify-end p-4">
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="px-6 py-5 border-b">
          <h2 className="text-2xl font-bold">SocialPilot</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Sosyal Medya Araçları
          </p>
        </div>

        <nav className="flex-1 py-4 lg:py-6 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={cn(
                "flex items-center w-full px-4 py-3 rounded-lg text-left transition-colors hover:bg-accent hover:text-accent-foreground",
                selected === item.key &&
                  "bg-accent text-accent-foreground font-semibold"
              )}
              onClick={() => handleItemClick(item.key)}
              aria-current={selected === item.key ? "page" : undefined}
            >
              <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 text-xs text-muted-foreground text-center border-t">
          © {new Date().getFullYear()} SocialPilot
        </div>
      </aside>
    </>
  );
}
