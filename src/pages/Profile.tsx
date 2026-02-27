import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { User, Languages, Zap, ShieldCheck, LogOut, Settings, CreditCard, Bell, ChevronRight, Activity, MapPin, Phone, HelpCircle, FileText, Globe } from 'lucide-react';
import { useBandwidth } from '@/contexts/BandwidthContext';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Profile: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { isLowBandwidth, toggleBandwidth } = useBandwidth();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'Hindi' },
    { code: 'mr', label: 'Marathi' },
  ];

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const menuItems = [
    { icon: CreditCard, label: 'ABDM Health ID', desc: 'Mock Ayushman Bharat ID link' },
    { icon: MapPin, label: 'My Village Info', desc: 'Connectivity & Weather alerts' },
    { icon: Bell, label: 'Notification Settings', desc: 'SMS & Voice alerts' },
    { icon: HelpCircle, label: 'Support & Feedback', desc: 'Contact ASHA workers' },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 text-center items-center">
         <div className="relative">
            <div className="w-24 h-24 rounded-full bg-secondary border-4 border-primary/20 flex items-center justify-center text-primary font-bold text-4xl shadow-xl">
               {user?.name?.substring(0, 2).toUpperCase() || 'GS'}
            </div>
            <div className="absolute bottom-0 right-0 p-1.5 bg-primary rounded-full text-primary-foreground shadow-lg border-2 border-white">
               <ShieldCheck className="w-4 h-4" />
            </div>
         </div>
         <div>
            <h1 className="text-2xl font-bold text-primary">{user?.name || 'Guest User'}</h1>
            <p className="text-muted-foreground font-medium">
              {user?.role === 'patient' && user?.village ? `Village: ${user.village}` : 
               user?.role === 'doctor' && user?.specialization ? user.specialization :
               user?.role === 'admin' ? 'System Administrator' : 'Not Set'}
            </p>
         </div>
         <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-1.5 rounded-full text-sm font-bold">
            {user?.role === 'patient' && user?.healthId ? `Health ID: ${user.healthId}` :
             user?.role === 'doctor' && user?.licenseNumber ? `License: ${user.licenseNumber}` :
             user?.role === 'admin' ? 'Admin Access' : 'User'}
         </Badge>
      </header>

      {/* Language Section */}
      <Card className="rounded-3xl border-none shadow-sm bg-card overflow-hidden">
         <CardHeader className="bg-secondary/10 flex flex-row items-center gap-2 py-4">
            <Globe className="h-5 w-5 text-primary" />
            <CardTitle className="text-sm font-bold">Language Settings</CardTitle>
         </CardHeader>
         <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-2">
               {languages.map((lang) => (
                  <Button
                     key={lang.code}
                     variant={i18n.language === lang.code ? "default" : "outline"}
                     className={i18n.language === lang.code ? "rounded-xl font-bold h-12" : "rounded-xl font-medium h-12 border-2 hover:border-primary/50"}
                     onClick={() => changeLanguage(lang.code)}
                  >
                     {lang.label}
                  </Button>
               ))}
            </div>
         </CardContent>
      </Card>

      {/* Connectivity Section */}
      <Card className="rounded-3xl border-none shadow-sm bg-card overflow-hidden">
         <CardHeader className="bg-secondary/10 flex flex-row items-center gap-2 py-4">
            <Zap className="h-5 w-5 text-primary" />
            <CardTitle className="text-sm font-bold">App Optimization</CardTitle>
         </CardHeader>
         <CardContent className="p-6">
            <div className="flex items-center justify-between gap-6">
               <div className="space-y-1">
                  <Label htmlFor="bandwidth-mode" className="text-lg font-bold">Low Bandwidth Mode</Label>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                     Saves data by compressing images and disabling heavy animations. Best for slow internet.
                  </p>
               </div>
               <Switch
                  id="bandwidth-mode"
                  checked={isLowBandwidth}
                  onCheckedChange={toggleBandwidth}
                  className="data-[state=checked]:bg-primary"
               />
            </div>
         </CardContent>
      </Card>

      {/* Menu Section */}
      <Card className="rounded-3xl border-none shadow-sm bg-card overflow-hidden">
         <CardContent className="p-0 divide-y">
            {menuItems.map((item, i) => (
               <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                        <item.icon className="h-5 w-5" />
                     </div>
                     <div>
                        <p className="font-bold text-sm">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                     </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
               </div>
            ))}
         </CardContent>
      </Card>

      <Button variant="ghost" className="w-full h-14 rounded-2xl text-red-500 font-bold gap-2 hover:bg-red-50 hover:text-red-600 mb-4 transition-colors" onClick={handleLogout}>
         <LogOut className="h-5 w-5" />
         Logout from Account
      </Button>

      <p className="text-center text-[10px] text-muted-foreground pb-4">
         GraminSeva v1.0.2 • Powered by RuralHealth Maharashtra
      </p>
    </div>
  );
};

export default Profile;
