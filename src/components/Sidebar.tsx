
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
  Languages,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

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
  const { language, changeLanguage } = useLanguage();
  const isEnglish = language === "en";

  const navItems = [
    { key: "dashboard", label: isEnglish ? "Dashboard" : "Kontrol Paneli", icon: Home },
    { key: "overview", label: isEnglish ? "Overview" : "Genel Bakış", icon: Eye },
    { key: "posts", label: isEnglish ? "Posts" : "Gönderiler", icon: Calendar },
    { key: "analytics", label: isEnglish ? "Analytics" : "Analizler", icon: BarChart2 },
    { key: "engagement", label: isEnglish ? "Engagement" : "Etkileşim", icon: MessageCircle },
    { key: "campaigns", label: isEnglish ? "Campaigns" : "Kampanyalar", icon: Target },
    { key: "customers", label: isEnglish ? "Customers" : "Müşteriler", icon: UserCheck },
    { key: "users", label: isEnglish ? "Users" : "Kullanıcılar", icon: Users },
    { key: "settings", label: isEnglish ? "Settings" : "Ayarlar", icon: Settings },
  ];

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

       <div className="px-6 py-5 border-b space-y-3">
  <h2 className="text-2xl font-bold">SocialPilot</h2>
  <p className="text-xs text-muted-foreground mt-1">
    {isEnglish ? "Social Media Tools" : "Sosyal Medya Araçları"}
  </p>

  <Button
    variant="outline"
    className="w-full"
    onClick={() => changeLanguage(isEnglish ? "tr" : "en")}
  >
    <Languages className="mr-2 h-4 w-4" />
    {isEnglish ? "Türkçe'ye geç" : "Switch to English"}
  </Button>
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

        <div className="p-4 border-t space-y-3">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => changeLanguage(isEnglish ? "tr" : "en")}
          >
            <Languages className="mr-2 h-4 w-4" />
            {isEnglish ? "Türkçe'ye geç" : "Switch to English"}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()} SocialPilot
          </p>
        </div>
      </aside>
    </>
  );
}
