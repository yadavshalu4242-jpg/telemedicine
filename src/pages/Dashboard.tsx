import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mic, Search, AlertTriangle, CloudSun, Calendar, User, ArrowRight, Activity, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useBandwidth } from '@/contexts/BandwidthContext';
import { useAuth } from '@/contexts/AuthContext';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const { isLowBandwidth } = useBandwidth();
  const { user } = useAuth();
  const [search, setSearch] = useState('');

  // Patient-specific dashboard content
  const recentConsultations = [
    { id: 1, doctor: 'Dr. Anita Desai', date: '24 Feb 2026', type: 'General Checkup', status: 'Completed' },
    { id: 2, doctor: 'Dr. Rajiv More', date: '10 Feb 2026', type: 'Fever & Cough', status: 'Completed' },
  ];

  const alerts = [
    { type: 'Weather', icon: CloudSun, text: 'Heatwave Alert: Stay hydrated!', color: 'text-orange-600 bg-orange-100' },
    { type: 'Health', icon: AlertTriangle, text: 'Malaria reported in nearby village. Use nets.', color: 'text-red-600 bg-red-100' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">Namaste, {user?.name || 'Guest'}!</h1>
          <p className="text-muted-foreground">{user?.village ? `${user.village} • ` : ''}{t('welcome')}</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary font-bold">
          {user?.name?.substring(0, 2).toUpperCase() || 'GS'}
        </div>
      </header>

      {/* Voice Search */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-muted-foreground" />
        </div>
        <Input
          className="pl-12 pr-12 h-14 text-lg rounded-2xl border-2 focus-visible:ring-primary shadow-sm"
          placeholder="Speak your symptoms..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button
          size="icon"
          className="absolute inset-y-2 right-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground h-10 w-10"
        >
          <Mic className="h-5 w-5" />
        </Button>
      </div>

      {/* Alerts Carousel-like Section */}
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {alerts.map((alert, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 p-4 rounded-2xl min-w-[280px] shrink-0 ${alert.color}`}
          >
            <div className="p-2 rounded-full bg-white/50">
              <alert.icon className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold leading-snug">{alert.text}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Button variant="outline" className="h-40 flex-col gap-2 rounded-3xl bg-secondary/30 border-none hover:bg-secondary/50 transition-all relative overflow-hidden group">
          {!isLowBandwidth && (
            <img src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_87b48acb-d599-4387-8567-36716c7b077f.jpg" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform" alt="Consultation" />
          )}
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground relative z-10">
            <Plus className="h-6 w-6" />
          </div>
          <span className="font-bold relative z-10">New Consult</span>
        </Button>
        <Button variant="outline" className="h-40 flex-col gap-2 rounded-3xl bg-accent/20 border-none hover:bg-accent/30 transition-all relative overflow-hidden group">
          {!isLowBandwidth && (
            <img src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_e991bbba-2178-4893-9b66-cdc3b81ef0d1.jpg" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform" alt="Symptom Check" />
          )}
          <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-accent-foreground relative z-10">
            <Activity className="h-6 w-6" />
          </div>
          <span className="font-bold relative z-10">Offline Check</span>
        </Button>
      </div>

      {/* Recent Activity */}
      <Card className="rounded-3xl border-none shadow-sm overflow-hidden bg-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-xl">Recent Visits</CardTitle>
            <CardDescription>Your healthcare history</CardDescription>
          </div>
          <Button variant="ghost" size="sm" className="text-primary font-bold">
            View All
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {recentConsultations.map((c) => (
              <div key={c.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">{c.doctor}</h4>
                    <p className="text-xs text-muted-foreground">{c.date} • {c.type}</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                  {c.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Low Bandwidth Toggle Indicator */}
      {isLowBandwidth && (
        <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-xl flex items-center gap-2 text-yellow-800 text-sm font-medium">
          <AlertTriangle className="h-4 w-4" />
          Low bandwidth mode active: Images compressed, animations off.
        </div>
      )}
    </div>
  );
};

export default Dashboard;
