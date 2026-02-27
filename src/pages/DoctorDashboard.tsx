import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { Users, Calendar, Activity, TrendingUp, Clock, CheckCircle2, AlertTriangle, Phone, Video, MessageSquare, FileText, BarChart3 } from 'lucide-react';

const DoctorDashboard: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const todayConsultations = [
    { id: 1, patient: 'Ramesh Rao', time: '10:00 AM', type: 'Voice Call', status: 'Completed', issue: 'Fever & Cough' },
    { id: 2, patient: 'Sunita Patil', time: '11:30 AM', type: 'Video Call', status: 'Upcoming', issue: 'Skin Rash' },
    { id: 3, patient: 'Vijay Kumar', time: '02:00 PM', type: 'Chat', status: 'Pending', issue: 'Joint Pain' },
  ];

  const stats = [
    { label: 'Today\'s Patients', value: '12', icon: Users, color: 'text-blue-600 bg-blue-50' },
    { label: 'Pending Consults', value: '5', icon: Clock, color: 'text-orange-600 bg-orange-50' },
    { label: 'Completed', value: '7', icon: CheckCircle2, color: 'text-green-600 bg-green-50' },
    { label: 'This Week', value: '48', icon: TrendingUp, color: 'text-purple-600 bg-purple-50' },
  ];

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">Dr. {user?.name}</h1>
          <p className="text-muted-foreground">{user?.specialization || 'General Medicine'}</p>
        </div>
        <Badge className="bg-green-100 text-green-700 border-green-200 px-4 py-2">
          License: {user?.licenseNumber}
        </Badge>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="rounded-2xl border-none shadow-sm overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Today's Schedule */}
      <Card className="rounded-3xl border-none shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Today's Consultations</CardTitle>
              <CardDescription>Your scheduled appointments</CardDescription>
            </div>
            <Button variant="outline" className="rounded-xl">
              <Calendar className="w-4 h-4 mr-2" />
              View Calendar
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {todayConsultations.map((consult) => (
            <div key={consult.id} className="p-4 rounded-2xl bg-secondary/20 flex items-center justify-between hover:bg-secondary/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {consult.patient.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold">{consult.patient}</h4>
                  <p className="text-sm text-muted-foreground">{consult.issue}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{consult.time}</span>
                    {consult.type === 'Voice Call' && <Phone className="w-3 h-3 text-primary" />}
                    {consult.type === 'Video Call' && <Video className="w-3 h-3 text-primary" />}
                    {consult.type === 'Chat' && <MessageSquare className="w-3 h-3 text-primary" />}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={consult.status === 'Completed' ? 'secondary' : consult.status === 'Upcoming' ? 'default' : 'outline'}>
                  {consult.status}
                </Badge>
                <Button size="sm" className="rounded-xl">
                  {consult.status === 'Completed' ? 'View' : 'Start'}
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-2 hover:border-primary">
          <FileText className="w-6 h-6 text-primary" />
          <span className="font-bold text-sm">Prescriptions</span>
        </Button>
        <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-2 hover:border-primary">
          <Users className="w-6 h-6 text-primary" />
          <span className="font-bold text-sm">My Patients</span>
        </Button>
        <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-2 hover:border-primary">
          <BarChart3 className="w-6 h-6 text-primary" />
          <span className="font-bold text-sm">Analytics</span>
        </Button>
        <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-2 hover:border-primary">
          <Activity className="w-6 h-6 text-primary" />
          <span className="font-bold text-sm">Reports</span>
        </Button>
      </div>
    </div>
  );
};

export default DoctorDashboard;
