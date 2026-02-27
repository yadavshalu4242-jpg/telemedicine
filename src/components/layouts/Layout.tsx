import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, PhoneCall, Activity, Camera, FileText, MessageSquare, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useBandwidth } from '@/contexts/BandwidthContext';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'dashboard' },
  { path: '/voice-consult', icon: PhoneCall, label: 'voice_consult' },
  { path: '/symptom-checker', icon: Activity, label: 'symptom_checker' },
  { path: '/ar-diagnosis', icon: Camera, label: 'ar_diagnosis' },
  { path: '/prescription', icon: FileText, label: 'prescription' },
  { path: '/chatbot', icon: MessageSquare, label: 'chatbot' },
  { path: '/profile', icon: User, label: 'profile' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const { isLowBandwidth } = useBandwidth();

  return (
    <div className={cn("min-h-screen pb-20 md:pb-0 md:pl-20 bg-background", isLowBandwidth && "low-bandwidth-mode")}>
      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-20 bg-card border-r items-center py-6 gap-8 z-50">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-bold text-xl">
          GS
        </div>
        <div className="flex flex-col gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "p-3 rounded-xl transition-colors",
                location.pathname === item.path ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"
              )}
              title={t(item.label)}
            >
              <item.icon className="w-6 h-6" />
            </Link>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-4 md:p-8">
        {children}
      </main>

      {/* Floating Chatbot Bubble */}
      {location.pathname !== '/chatbot' && (
        <Link
          to="/chatbot"
          className="fixed bottom-24 right-6 md:bottom-10 md:right-10 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-40 group"
        >
          <MessageSquare className="w-7 h-7" />
          <div className="absolute right-full mr-4 bg-card text-foreground px-3 py-1.5 rounded-xl shadow-lg border text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            डॉक्टर जी, पेट दर्द हो रहा
          </div>
        </Link>
      )}

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t flex justify-around py-3 px-2 z-50">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center gap-1 min-w-[3.5rem]",
              location.pathname === item.path ? "text-primary" : "text-muted-foreground"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-medium truncate max-w-full">
              {t(item.label)}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
};
