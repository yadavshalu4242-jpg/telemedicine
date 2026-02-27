import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { User, Phone, Lock, MapPin, AlertCircle, Mic, Eye, EyeOff, CheckCircle2, Stethoscope, UserCog, Heart } from 'lucide-react';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const roles = [
  { 
    value: 'patient' as UserRole, 
    label: 'Patient', 
    icon: Heart,
    description: 'Access healthcare services',
    color: 'text-blue-600 bg-blue-50 border-blue-200'
  },
  { 
    value: 'doctor' as UserRole, 
    label: 'Doctor', 
    icon: Stethoscope,
    description: 'Provide medical consultations',
    color: 'text-green-600 bg-green-50 border-green-200'
  },
  { 
    value: 'admin' as UserRole, 
    label: 'Admin', 
    icon: UserCog,
    description: 'Manage system and users',
    color: 'text-purple-600 bg-purple-50 border-purple-200'
  },
];

const Register: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>('patient');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    village: '',
    specialization: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name || !formData.phone || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    if (selectedRole === 'patient' && !formData.village) {
      setError('Village is required for patients');
      return;
    }

    if (selectedRole === 'doctor' && !formData.specialization) {
      setError('Specialization is required for doctors');
      return;
    }

    if (formData.phone.length !== 10) {
      setError('Phone number must be 10 digits');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    const additionalData = selectedRole === 'patient' 
      ? { village: formData.village }
      : selectedRole === 'doctor'
      ? { specialization: formData.specialization }
      : {};

    const success = await register(formData.name, formData.phone, formData.password, selectedRole, additionalData);
    setLoading(false);

    if (success) {
      toast.success(`Registration successful! Please login to continue.`);
      // Redirect to login page after successful registration
      navigate('/login');
    } else {
      setError('Phone number already registered');
      toast.error('Registration failed. Phone number may already exist.');
    }
  };

  const handleVoiceInput = (field: string) => {
    toast.info(`Voice input: Say your ${field}`);
    setTimeout(() => {
      if (field === 'name') {
        setFormData(prev => ({ ...prev, name: 'Ramesh Rao' }));
      } else if (field === 'village') {
        setFormData(prev => ({ ...prev, village: 'Malegaon' }));
      } else if (field === 'specialization') {
        setFormData(prev => ({ ...prev, specialization: 'General Medicine' }));
      }
      toast.success(`${field} captured`);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-primary via-background to-accent" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl space-y-6 z-10"
      >
        <div className="text-center space-y-2">
          <div className="w-20 h-20 bg-primary rounded-3xl mx-auto flex items-center justify-center text-primary-foreground font-bold text-3xl shadow-2xl mb-4">
            GS
          </div>
          <h1 className="text-3xl font-bold text-primary">Join GraminSeva</h1>
          <p className="text-muted-foreground">Create your account for healthcare access</p>
        </div>

        <Card className="rounded-3xl border-none shadow-xl bg-card">
          <CardHeader>
            <CardTitle>Select Your Role</CardTitle>
            <CardDescription>Choose how you want to use GraminSeva</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Role Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {roles.map((role) => (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => setSelectedRole(role.value)}
                  className={cn(
                    "p-4 rounded-2xl border-2 transition-all text-left space-y-2 hover:shadow-md",
                    selectedRole === role.value 
                      ? `${role.color} border-current shadow-lg scale-105` 
                      : "bg-muted/30 border-muted hover:border-muted-foreground/30"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      selectedRole === role.value ? role.color : "bg-muted"
                    )}>
                      <role.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold">{role.label}</h3>
                      <p className="text-xs text-muted-foreground">{role.description}</p>
                    </div>
                    {selectedRole === role.value && (
                      <CheckCircle2 className="w-5 h-5 text-current" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    className="pl-10 pr-12 h-12 rounded-xl"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 rounded-lg"
                    onClick={() => handleVoiceInput('name')}
                  >
                    <Mic className="h-5 w-5 text-primary" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    className="pl-10 h-12 rounded-xl"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    maxLength={10}
                  />
                </div>
              </div>

              {/* Conditional Fields Based on Role */}
              {selectedRole === 'patient' && (
                <div className="space-y-2">
                  <Label htmlFor="village">Village / Town *</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="village"
                      type="text"
                      placeholder="Enter your village name"
                      className="pl-10 pr-12 h-12 rounded-xl"
                      value={formData.village}
                      onChange={(e) => handleChange('village', e.target.value)}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 rounded-lg"
                      onClick={() => handleVoiceInput('village')}
                    >
                      <Mic className="h-5 w-5 text-primary" />
                    </Button>
                  </div>
                </div>
              )}

              {selectedRole === 'doctor' && (
                <div className="space-y-2">
                  <Label htmlFor="specialization">Specialization *</Label>
                  <div className="relative">
                    <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="specialization"
                      type="text"
                      placeholder="e.g., General Medicine, Pediatrics"
                      className="pl-10 pr-12 h-12 rounded-xl"
                      value={formData.specialization}
                      onChange={(e) => handleChange('specialization', e.target.value)}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 rounded-lg"
                      onClick={() => handleVoiceInput('specialization')}
                    >
                      <Mic className="h-5 w-5 text-primary" />
                    </Button>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password (min 6 characters)"
                    className="pl-10 pr-12 h-12 rounded-xl"
                    value={formData.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 rounded-lg"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password *</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    className="pl-10 h-12 rounded-xl"
                    value={formData.confirmPassword}
                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-destructive/10 text-destructive text-sm">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-12 rounded-xl text-lg font-bold"
                disabled={loading}
              >
                {loading ? 'Creating Account...' : `Register as ${roles.find(r => r.value === selectedRole)?.label}`}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <div className="text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link to="/login" className="text-primary font-bold hover:underline">
                Login Here
              </Link>
            </div>
          </CardFooter>
        </Card>

        <div className="text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary">
            ← Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
