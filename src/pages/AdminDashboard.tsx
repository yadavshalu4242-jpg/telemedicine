import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { Users, UserCheck, Stethoscope, Activity, Settings, Shield, Search, MoreVertical, Ban, CheckCircle, AlertTriangle, BarChart3, Database, Bell } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [search, setSearch] = useState('');

  const systemStats = [
    { label: 'Total Users', value: '1,248', icon: Users, color: 'text-blue-600 bg-blue-50', change: '+12%' },
    { label: 'Active Patients', value: '856', icon: UserCheck, color: 'text-green-600 bg-green-50', change: '+8%' },
    { label: 'Doctors', value: '42', icon: Stethoscope, color: 'text-purple-600 bg-purple-50', change: '+3' },
    { label: 'Consultations', value: '3,421', icon: Activity, color: 'text-orange-600 bg-orange-50', change: '+24%' },
  ];

  const recentUsers = [
    { id: 1, name: 'Ramesh Rao', role: 'Patient', village: 'Malegaon', status: 'Active', joined: '2 days ago' },
    { id: 2, name: 'Dr. Anita Desai', role: 'Doctor', specialization: 'General Medicine', status: 'Active', joined: '1 week ago' },
    { id: 3, name: 'Sunita Patil', role: 'Patient', village: 'Nashik', status: 'Active', joined: '3 days ago' },
    { id: 4, name: 'Dr. Rajiv More', role: 'Doctor', specialization: 'Pediatrics', status: 'Pending', joined: '1 day ago' },
  ];

  const alerts = [
    { type: 'warning', message: 'Server load at 85% - Consider scaling', time: '10 mins ago' },
    { type: 'info', message: 'New doctor verification pending', time: '1 hour ago' },
    { type: 'success', message: 'System backup completed successfully', time: '2 hours ago' },
  ];

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}</p>
        </div>
        <Badge className="bg-purple-100 text-purple-700 border-purple-200 px-4 py-2 flex items-center gap-2">
          <Shield className="w-4 h-4" />
          System Administrator
        </Badge>
      </header>

      {/* System Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {systemStats.map((stat, i) => (
          <Card key={i} className="rounded-2xl border-none shadow-sm overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <Badge variant="secondary" className="text-xs">{stat.change}</Badge>
              </div>
              <p className="text-2xl font-bold mb-1">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* System Alerts */}
      <Card className="rounded-3xl border-none shadow-sm bg-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              <CardTitle>System Alerts</CardTitle>
            </div>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {alerts.map((alert, i) => (
            <div key={i} className={`p-3 rounded-xl flex items-start gap-3 ${
              alert.type === 'warning' ? 'bg-orange-50 border border-orange-200' :
              alert.type === 'info' ? 'bg-blue-50 border border-blue-200' :
              'bg-green-50 border border-green-200'
            }`}>
              {alert.type === 'warning' && <AlertTriangle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />}
              {alert.type === 'info' && <Activity className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />}
              {alert.type === 'success' && <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />}
              <div className="flex-1">
                <p className="text-sm font-medium">{alert.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* User Management */}
      <Card className="rounded-3xl border-none shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Manage patients, doctors, and admins</CardDescription>
            </div>
            <Button className="rounded-xl">
              <Users className="w-4 h-4 mr-2" />
              Add User
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search users by name, phone, or role..."
                className="pl-10 h-12 rounded-xl"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-3">
            {recentUsers.map((u) => (
              <div key={u.id} className="p-4 rounded-2xl bg-secondary/20 flex items-center justify-between hover:bg-secondary/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                    u.role === 'Doctor' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {u.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold">{u.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {u.role === 'Doctor' ? u.specialization : u.village}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">{u.role}</Badge>
                      <span className="text-xs text-muted-foreground">• {u.joined}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={u.status === 'Active' ? 'default' : 'secondary'}>
                    {u.status}
                  </Badge>
                  <Button variant="ghost" size="icon" className="rounded-xl">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-2 hover:border-primary">
          <BarChart3 className="w-6 h-6 text-primary" />
          <span className="font-bold text-sm">Analytics</span>
        </Button>
        <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-2 hover:border-primary">
          <Database className="w-6 h-6 text-primary" />
          <span className="font-bold text-sm">Database</span>
        </Button>
        <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-2 hover:border-primary">
          <Settings className="w-6 h-6 text-primary" />
          <span className="font-bold text-sm">Settings</span>
        </Button>
        <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-2 hover:border-primary">
          <Shield className="w-6 h-6 text-primary" />
          <span className="font-bold text-sm">Security</span>
        </Button>
      </div>
    </div>
  );
};

export default AdminDashboard;
