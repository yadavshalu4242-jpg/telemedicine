import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mic, Languages, ShieldCheck, HeartPulse } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const languages = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिंदी' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
];

const features = [
  {
    icon: Mic,
    title: 'Voice Consult',
    desc: 'Talk to doctors in your language. No typing needed.',
  },
  {
    icon: ShieldCheck,
    title: 'Offline Ready',
    desc: 'Check symptoms even without internet connection.',
  },
  {
    icon: HeartPulse,
    title: 'AR Diagnosis',
    desc: 'Point your camera at wounds for instant guidance.',
  },
];

const Onboarding: React.FC = () => {
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const selectLanguage = (code: string) => {
    i18n.changeLanguage(code);
    setStep(1);
  };

  const handleStart = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-primary via-background to-accent" />
      <AnimatePresence mode="wait">
        {step === 0 ? (
          <motion.div
            key="lang"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md space-y-8 text-center z-10"
          >
            <div className="space-y-2 mb-8">
              <div className="w-24 h-24 bg-primary rounded-3xl mx-auto flex items-center justify-center text-primary-foreground font-bold text-4xl shadow-2xl rotate-3 mb-6">GS</div>
              <h1 className="text-4xl font-bold text-primary">GraminSeva</h1>
              <p className="text-muted-foreground font-medium">Healthcare for every village</p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {languages.map((lang) => (
                <Button
                  key={lang.code}
                  variant="outline"
                  className="h-16 text-lg justify-between px-6 border-2 hover:border-primary hover:bg-primary/5 rounded-2xl shadow-sm"
                  onClick={() => selectLanguage(lang.code)}
                >
                  <span className="font-bold">{lang.label}</span>
                  <span className="text-primary font-bold text-xl">{lang.native}</span>
                </Button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="features"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md space-y-8 z-10"
          >
            <div className="relative h-64 w-full rounded-3xl overflow-hidden shadow-2xl mb-8 group">
               <img src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_cf00cb9b-c699-4d94-aa57-5a69cf9619fa.jpg" alt="Smiling farmer with phone" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                  <h1 className="text-2xl font-bold text-white mb-1">{t('welcome')}</h1>
                  <p className="text-white/80 text-sm">{t('slogan')}</p>
               </div>
            </div>

            <div className="space-y-4">
              {features.map((f, i) => (
                <Card key={i} className="border-none bg-secondary/30">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                      <f.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold">{f.title}</h3>
                      <p className="text-sm text-muted-foreground">{f.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button className="w-full h-14 text-lg rounded-xl" onClick={handleStart}>
              Get Started
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              By continuing, you allow camera, microphone and location access.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Onboarding;
