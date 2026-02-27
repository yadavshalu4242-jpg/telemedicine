import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mic, Phone, PhoneOff, MessageSquare, Languages, Play, Square, Volume2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const VoiceConsult: React.FC = () => {
  const { t } = useTranslation();
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState<string[]>([]);
  const [isCalling, setIsCalling] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'hi-IN'; // Default to Hindi

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            setTranscript((prev) => [...prev, event.results[i][0].transcript]);
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
      };

      recognitionRef.current.onend = () => {
        if (isRecording) {
          recognitionRef.current.start();
        }
      };
    }
    return () => {
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, [isRecording]);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      setTranscript([]);
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  const handleCall = () => {
    setIsCalling(true);
    // Mock call logic
    setTimeout(() => {
      setTranscript((prev) => [...prev, "Doctor: Namaste Ramesh Rao, how can I help you today?"]);
    }, 2000);
  };

  const endCall = () => {
    setIsCalling(false);
    setIsRecording(false);
    if (recognitionRef.current) recognitionRef.current.stop();
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] gap-4">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">{t('voice_consult')}</h1>
          <p className="text-muted-foreground">Talk directly to medical experts</p>
        </div>
        <Badge variant="outline" className="flex gap-1 items-center px-3 py-1">
          <Languages className="w-3 h-3" />
          Hindi
        </Badge>
      </header>

      <Card className="flex-1 flex flex-col relative overflow-hidden rounded-3xl border-none shadow-sm bg-card">
        <CardHeader className="bg-secondary/20 py-4">
          <CardTitle className="text-sm flex items-center gap-2">
            <Volume2 className="h-4 w-4 text-primary" />
            Live Transcription
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 p-6 flex flex-col gap-4 overflow-y-auto">
          {transcript.length === 0 && !isRecording && (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-muted-foreground gap-4">
              <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center">
                <Mic className="h-10 w-10 text-muted-foreground" />
              </div>
              <p>Press the microphone button and start speaking your concerns.</p>
            </div>
          )}
          
          <AnimatePresence>
            {transcript.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "p-3 rounded-2xl max-w-[85%] text-sm shadow-sm",
                  line.startsWith("Doctor:") ? "bg-primary text-primary-foreground self-start rounded-bl-none" : "bg-muted self-end rounded-br-none"
                )}
              >
                {line}
              </motion.div>
            ))}
          </AnimatePresence>

          {isRecording && (
            <div className="flex items-center gap-2 text-primary font-medium animate-pulse mt-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {t('listening')}
            </div>
          )}
        </CardContent>

        <div className="p-6 bg-secondary/10 flex flex-col gap-4 items-center">
          {!isCalling ? (
            <div className="flex items-center gap-4 w-full justify-center">
              <Button
                variant={isRecording ? "destructive" : "secondary"}
                size="lg"
                className="h-16 w-16 rounded-full shadow-lg"
                onClick={toggleRecording}
              >
                {isRecording ? <Square className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
              </Button>
              <Button
                size="lg"
                className="h-16 flex-1 gap-2 rounded-2xl shadow-lg font-bold"
                onClick={handleCall}
                disabled={isRecording}
              >
                <Phone className="h-6 w-6" />
                {t('start_call')}
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 w-full">
              <div className="text-center">
                <p className="text-primary font-bold text-xl mb-1">In Call: Dr. Anita Desai</p>
                <p className="text-muted-foreground text-sm">00:45</p>
              </div>
              <Button
                variant="destructive"
                size="lg"
                className="h-16 w-full gap-2 rounded-2xl shadow-lg font-bold"
                onClick={endCall}
              >
                <PhoneOff className="h-6 w-6" />
                End Consultation
              </Button>
            </div>
          )}
        </div>
      </Card>

      <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center">
        <MessageSquare className="w-3 h-3" />
        AI fallback available if experts are busy
      </div>
    </div>
  );
};

export default VoiceConsult;
