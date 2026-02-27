import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { QrCode, Search, MapPin, Share2, Scan, Download, Phone, Info, MessageSquare, Printer, CheckCircle2, MoreVertical } from 'lucide-react';
import QRCode from 'react-qr-code';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Html5QrcodeScanner } from 'html5-qrcode';

const Prescription: React.FC = () => {
  const { t } = useTranslation();
  const [view, setView] = useState<'list' | 'qr' | 'scan'>('list');
  const [selectedPrescription, setSelectedPrescription] = useState<any>(null);

  const prescriptions = [
    { id: 'RX12345', doctor: 'Dr. Anita Desai', date: '24 Feb 2026', items: [
      { name: 'Paracetamol', dosage: '500mg', frequency: '3 times/day', duration: '5 days' },
      { name: 'Cetirizine', dosage: '10mg', frequency: 'Before sleep', duration: '3 days' },
    ], status: 'Active' },
    { id: 'RX12098', doctor: 'Dr. Rajiv More', date: '10 Feb 2026', items: [
      { name: 'Amoxicillin', dosage: '250mg', frequency: '2 times/day', duration: '7 days' },
    ], status: 'Expired' },
  ];

  const handleQR = (p: any) => {
    setSelectedPrescription(p);
    setView('qr');
  };

  const handleShare = (p: any) => {
    const text = `Prescription from GraminSeva - Dr. ${p.doctor}\nMedicines: ${p.items.map((i: any) => i.name).join(', ')}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const startScanning = () => {
    setView('scan');
    setTimeout(() => {
      const scanner = new Html5QrcodeScanner("reader", { fps: 10, qrbox: { width: 250, height: 250 } }, false);
      scanner.render((decodedText: string) => {
         console.log(decodedText);
         scanner.clear();
         setView('list');
      }, (error: any) => {
         console.error(error);
      });
    }, 500);
  };

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">{t('prescription')}</h1>
          <p className="text-muted-foreground">Manage your digital prescriptions</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" size="icon" className="rounded-xl h-10 w-10 border-primary text-primary" onClick={startScanning}>
              <Scan className="h-5 w-5" />
           </Button>
           <Button variant="outline" size="icon" className="rounded-xl h-10 w-10 border-primary text-primary">
              <Plus className="h-5 w-5" />
           </Button>
        </div>
      </header>

      {view === 'list' && (
        <div className="grid grid-cols-1 gap-4">
          {prescriptions.map((p) => (
            <Card key={p.id} className="rounded-3xl border-none shadow-sm overflow-hidden bg-card">
              <CardHeader className="bg-secondary/10 flex flex-row items-center justify-between py-4">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <QrCode className="h-5 w-5" />
                   </div>
                   <div>
                      <CardTitle className="text-sm font-bold">Dr. {p.doctor}</CardTitle>
                      <CardDescription className="text-xs">{p.date}</CardDescription>
                   </div>
                </div>
                <Badge className={cn(p.status === 'Active' ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>
                  {p.status}
                </Badge>
              </CardHeader>
              <CardContent className="p-6">
                 <div className="space-y-3 mb-6">
                    {p.items.map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                         <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                         <div>
                            <p className="font-bold text-sm">{item.name} ({item.dosage})</p>
                            <p className="text-xs text-muted-foreground">{item.frequency} • {item.duration}</p>
                         </div>
                      </div>
                    ))}
                 </div>
                 <div className="flex gap-2">
                    <Button variant="secondary" className="flex-1 rounded-xl h-10 text-xs font-bold gap-2" onClick={() => handleQR(p)}>
                       <QrCode className="h-4 w-4" />
                       View QR
                    </Button>
                    <Button variant="outline" className="flex-1 rounded-xl h-10 text-xs font-bold gap-2" onClick={() => handleShare(p)}>
                       <MessageSquare className="h-4 w-4" />
                       Share WA
                    </Button>
                 </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {view === 'qr' && selectedPrescription && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
           <Card className="rounded-3xl border-none shadow-xl bg-card overflow-hidden">
              <CardHeader className="text-center p-8 bg-secondary/10">
                 <CardTitle className="text-2xl font-bold mb-2">Digital Prescription</CardTitle>
                 <CardDescription className="text-md">Scan this at any pharmacy near you</CardDescription>
              </CardHeader>
              <CardContent className="p-12 flex flex-col items-center justify-center gap-8">
                 <div className="bg-white p-6 rounded-3xl shadow-lg border-8 border-primary/10">
                    <QRCode value={JSON.stringify(selectedPrescription)} size={200} />
                 </div>
                 <div className="text-center">
                    <h3 className="text-xl font-bold text-primary mb-1">{selectedPrescription.id}</h3>
                    <p className="text-muted-foreground font-medium">Valid until March 2026</p>
                 </div>
                 <div className="flex gap-4 w-full">
                    <Button className="flex-1 h-14 rounded-2xl text-lg font-bold gap-2">
                       <Download className="h-6 w-6" />
                       Save
                    </Button>
                    <Button variant="secondary" className="flex-1 h-14 rounded-2xl text-lg font-bold gap-2" onClick={() => setView('list')}>
                       Back
                    </Button>
                 </div>
              </CardContent>
           </Card>

           <Card className="rounded-3xl border-none shadow-sm bg-primary/5 p-6">
              <div className="flex items-center gap-4 mb-6">
                 <div className="p-3 rounded-full bg-primary text-primary-foreground">
                    <MapPin className="h-6 w-6" />
                 </div>
                 <div>
                    <h4 className="font-bold text-lg">Nearest Pharmacies</h4>
                    <p className="text-sm text-muted-foreground">3 locations found in your village</p>
                 </div>
              </div>
              <div className="space-y-4">
                 {[
                   { name: 'Seva Medico', dist: '200m away', open: 'Open now' },
                   { name: 'Gramin Health Store', dist: '1.2km away', open: 'Closes soon' }
                 ].map((ph, i) => (
                   <div key={i} className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm">
                      <div>
                         <p className="font-bold">{ph.name}</p>
                         <p className="text-xs text-muted-foreground">{ph.dist} • {ph.open}</p>
                      </div>
                      <Button variant="ghost" size="icon" className="text-primary rounded-xl">
                         <Phone className="h-5 w-5" />
                      </Button>
                   </div>
                 ))}
                 <Button variant="link" className="w-full text-primary font-bold">
                    View on Google Maps
                 </Button>
              </div>
           </Card>
        </motion.div>
      )}

      {view === 'scan' && (
        <div className="space-y-6">
           <Card className="rounded-3xl border-none shadow-xl bg-card overflow-hidden">
              <CardHeader>
                 <CardTitle>Scan Prescription QR</CardTitle>
                 <CardDescription>Scan other prescriptions to add to your record</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                 <div id="reader" className="w-full rounded-2xl overflow-hidden border-4 border-muted"></div>
              </CardContent>
              <CardFooter>
                 <Button variant="secondary" className="w-full h-12 rounded-xl font-bold" onClick={() => setView('list')}>
                    Cancel
                 </Button>
              </CardFooter>
           </Card>
        </div>
      )}

      <div className="p-4 rounded-2xl bg-secondary/10 flex items-center gap-3 text-xs text-muted-foreground">
        <Info className="h-4 w-4 text-primary shrink-0" />
        Show this QR code to the pharmacist. They can scan it to see your prescribed medicines and instructions.
      </div>
    </div>
  );
};

const Plus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

export default Prescription;
