import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Activity, Thermometer, ShieldCheck, WifiOff, AlertTriangle, ArrowRight, CheckCircle2, Search, Info } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

const SymptomChecker: React.FC = () => {
  const { t } = useTranslation();
  const [symptoms, setSymptoms] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const mockAnalyze = () => {
    setAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      setResult({
        condition: 'Malaria Risk',
        severity: 'Moderate',
        confidence: 85,
        data: [
          { name: 'Malaria', value: 85, color: 'hsl(var(--primary))' },
          { name: 'Flu', value: 10, color: 'hsl(var(--secondary))' },
          { name: 'Dengue', value: 5, color: 'hsl(var(--accent))' },
        ],
        advice: 'Please consult a doctor within 24 hours. Use mosquito nets and stay hydrated.',
      });
      setAnalyzing(false);
    }, 2000);
  };

  const commonSymptoms = [
    'Fever', 'Cough', 'Headache', 'Vomiting', 'Fatigue', 'Joint Pain', 'Loss of Taste'
  ];

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">{t('symptom_checker')}</h1>
          <p className="text-muted-foreground">Self-check for common illnesses</p>
        </div>
        <Badge variant="secondary" className="flex gap-1 items-center bg-secondary/50 text-primary px-3 py-1">
          <WifiOff className="w-3 h-3" />
          Offline Mode Active
        </Badge>
      </header>

      <Card className="rounded-3xl border-none shadow-sm overflow-hidden bg-card">
        <CardHeader className="bg-secondary/10">
          <CardTitle className="text-sm flex items-center gap-2">
            <Search className="h-4 w-4 text-primary" />
            Enter Your Symptoms
          </CardTitle>
          <CardDescription>Type or select from the list below</CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="space-y-2">
            <Input
              className="h-14 rounded-2xl text-lg border-2"
              placeholder="e.g. High fever with chills..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {commonSymptoms.map((s) => (
              <Badge
                key={s}
                variant="outline"
                className="cursor-pointer hover:bg-primary/10 transition-colors py-2 px-3 text-sm rounded-lg"
                onClick={() => setSymptoms(prev => prev ? `${prev}, ${s}` : s)}
              >
                {s}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="bg-secondary/5 p-6 border-t flex gap-4">
          <Button
            className="flex-1 h-12 rounded-xl text-md font-bold"
            disabled={!symptoms || analyzing}
            onClick={mockAnalyze}
          >
            {analyzing ? 'Analyzing...' : 'Check Now'}
          </Button>
        </CardFooter>
      </Card>

      <AnimatePresence>
        {analyzing && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center p-8 gap-4"
          >
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-primary font-bold">Checking Local ML Models...</p>
          </motion.div>
        )}

        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <Card className="rounded-3xl border-none shadow-sm bg-card overflow-hidden">
              <CardHeader className="bg-red-50 border-b border-red-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-red-700">
                    <AlertTriangle className="h-5 w-5" />
                    <CardTitle>{result.condition}</CardTitle>
                  </div>
                  <Badge variant="destructive">{result.severity}</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-full h-[200px] flex-1">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={result.data}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {result.data.map((entry: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="p-4 rounded-2xl bg-secondary/20 border-l-4 border-primary">
                      <p className="text-sm font-medium text-foreground">{result.advice}</p>
                    </div>
                    <Button variant="outline" className="w-full h-12 rounded-xl border-2 flex items-center justify-center gap-2">
                      <ShieldCheck className="h-4 w-4" />
                      Save for Doctor
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="p-4 rounded-2xl bg-primary/5 flex items-center gap-3 text-xs text-muted-foreground">
              <Info className="h-4 w-4 text-primary shrink-0" />
              This is an AI-based assessment for preliminary guidance. Always consult a qualified medical professional for diagnosis.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SymptomChecker;
