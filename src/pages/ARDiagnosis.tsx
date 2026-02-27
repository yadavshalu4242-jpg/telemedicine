import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Camera, CameraOff, Sparkles, AlertTriangle, ShieldCheck, Thermometer, Info, RefreshCw, Layers } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const ARDiagnosis: React.FC = () => {
  const { t } = useTranslation();
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream;
    stream?.getTracks().forEach(track => track.stop());
    setIsCameraActive(false);
  };

  const analyzeWound = () => {
    setAnalyzing(true);
    setResult(null);
    // Simulate AR overlay processing
    setTimeout(() => {
      setResult({
        type: 'Venous Ulcer',
        severity: 'Stage 2',
        recommendation: 'Clean with saline solution. Apply sterile dressing. Elevate the limb. Consult a nurse.',
        heatmap: true,
      });
      setAnalyzing(false);
    }, 3000);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-140px)]">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">{t('ar_diagnosis')}</h1>
          <p className="text-muted-foreground">Camera-based wound assessment</p>
        </div>
        <Badge variant="outline" className="flex gap-1 items-center px-3 py-1 text-primary border-primary">
          <Sparkles className="w-3 h-3" />
          AI Powered
        </Badge>
      </header>

      <div className="flex-1 relative rounded-3xl overflow-hidden bg-black border-4 border-muted shadow-2xl">
        {!isCameraActive ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 gap-4 bg-muted/20">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
              <Camera className="h-12 w-12 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Allow Camera Access</h3>
              <p className="text-sm text-muted-foreground mb-6">Point your camera at a wound or skin condition for instant guidance.</p>
              <Button onClick={startCamera} className="h-14 w-full max-w-[200px] rounded-2xl text-lg font-bold gap-2">
                <Camera className="h-6 w-6" />
                Open Camera
              </Button>
            </div>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            
            {/* AR Overlays */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Target Reticle */}
              {!analyzing && !result && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 border-2 border-primary/50 rounded-full border-dashed animate-pulse flex items-center justify-center">
                    <div className="w-4 h-4 bg-primary rounded-full" />
                  </div>
                  <p className="absolute bottom-20 text-white bg-black/50 px-4 py-2 rounded-full text-sm font-bold">
                    Align wound in center
                  </p>
                </div>
              )}

              {/* Heatmap Simulation */}
              {result && result.heatmap && (
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-48 h-48 rounded-full bg-red-500/30 border-4 border-red-500 blur-sm animate-pulse" />
                   <div className="absolute text-red-500 font-bold bg-white/80 px-3 py-1 rounded-lg text-xs shadow-lg top-[30%] left-[30%]">
                     Inflammation Detected
                   </div>
                </div>
              )}

              {/* Analyzing Animation */}
              {analyzing && (
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-4">
                  <RefreshCw className="h-12 w-12 text-primary animate-spin" />
                  <p className="text-white font-bold text-xl">Analyzing Skin Textures...</p>
                  <div className="w-[80%] h-2 bg-white/20 rounded-full overflow-hidden mt-4">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 3 }}
                      className="h-full bg-primary"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="absolute bottom-6 left-0 right-0 flex justify-center px-6 gap-4">
               {!result ? (
                 <Button
                   size="lg"
                   className="h-16 flex-1 rounded-2xl shadow-xl font-bold text-lg gap-2"
                   onClick={analyzeWound}
                   disabled={analyzing}
                 >
                   <Sparkles className="h-6 w-6" />
                   Analyze Now
                 </Button>
               ) : (
                 <Button
                   size="lg"
                   variant="secondary"
                   className="h-16 flex-1 rounded-2xl shadow-xl font-bold text-lg gap-2"
                   onClick={() => setResult(null)}
                 >
                   <RefreshCw className="h-6 w-6" />
                   Retake
                 </Button>
               )}
               <Button
                 variant="destructive"
                 size="icon"
                 className="h-16 w-16 rounded-2xl shadow-xl"
                 onClick={stopCamera}
               >
                 <CameraOff className="h-6 w-6" />
               </Button>
            </div>
          </>
        )}
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-4 right-4 z-50 pointer-events-auto"
          >
            <Card className="rounded-3xl border-none shadow-2xl bg-card overflow-hidden">
               <CardHeader className="bg-primary/10 py-3">
                 <div className="flex items-center justify-between">
                   <div className="flex items-center gap-2 text-primary font-bold">
                     <Layers className="h-5 w-5" />
                     {result.type}
                   </div>
                   <Badge variant="destructive">{result.severity}</Badge>
                 </div>
               </CardHeader>
               <CardContent className="p-4">
                 <p className="text-sm font-medium mb-4">{result.recommendation}</p>
                 <div className="flex gap-2">
                   <Button className="flex-1 h-12 rounded-xl text-sm font-bold gap-2">
                     <ShieldCheck className="h-4 w-4" />
                     Book Visit
                   </Button>
                   <Button variant="outline" className="flex-1 h-12 rounded-xl text-sm font-bold gap-2">
                     <Info className="h-4 w-4" />
                     Learn More
                   </Button>
                 </div>
               </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2 p-3 rounded-2xl bg-secondary/20 text-xs text-muted-foreground">
        <AlertTriangle className="h-4 w-4 text-primary shrink-0" />
        Ensure good lighting and keep the camera steady for 3 seconds for accurate results.
      </div>
    </div>
  );
};

export default ARDiagnosis;
