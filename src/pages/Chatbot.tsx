import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Mic, Send, Bot, User, Volume2, Languages, Sparkles, MessageSquare, Plus, Activity, AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const Chatbot: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [messages, setMessages] = useState<any[]>([
    { role: 'bot', text: 'Namaste! I am your GraminSeva Assistant. How are you feeling today?', time: '10:00 AM' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      const botMsg = { 
        role: 'bot', 
        text: getMockResponse(input), 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const getMockResponse = (txt: string) => {
    const t = txt.toLowerCase();
    if (t.includes('fever') || t.includes('bukhar') || t.includes('tap')) 
      return "I understand you have a fever. Are you also feeling chills or joint pain? It's important to drink plenty of water and rest.";
    if (t.includes('pain') || t.includes('dard'))
      return "Where exactly is the pain? In the abdomen, joints, or head?";
    return "Thank you for sharing. Based on your symptoms, I suggest using the Symptom Checker or starting a Voice Consult with our experts.";
  };

  const handleVoice = () => {
     // Mock voice to text
     setInput("I have a fever and body pain");
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] gap-4">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-lg">
             <Bot className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary">{t('chatbot')}</h1>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
               <span className="w-2 h-2 rounded-full bg-green-500" />
               Always online for you
            </p>
          </div>
        </div>
        <Badge variant="outline" className="flex gap-1 items-center px-3 py-1 text-primary border-primary">
          <Languages className="w-3 h-3" />
          {i18n.language.toUpperCase()}
        </Badge>
      </header>

      <Card className="flex-1 flex flex-col relative overflow-hidden rounded-3xl border-none shadow-sm bg-card">
        <CardContent ref={scrollRef} className="flex-1 p-6 flex flex-col gap-4 overflow-y-auto scrollbar-hide">
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex flex-col gap-1 max-w-[85%]",
                m.role === 'bot' ? "self-start" : "self-end"
              )}
            >
              <div className={cn(
                "p-4 rounded-2xl shadow-sm text-sm font-medium leading-relaxed",
                m.role === 'bot' ? "bg-secondary/50 text-foreground rounded-bl-none" : "bg-primary text-primary-foreground rounded-br-none"
              )}>
                {m.text}
              </div>
              <p className={cn("text-[10px] text-muted-foreground px-1", m.role === 'bot' ? "text-left" : "text-right")}>
                {m.time}
              </p>
            </motion.div>
          ))}
          {isTyping && (
            <div className="self-start flex gap-2 items-center p-3 rounded-2xl bg-secondary/30">
               <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
               <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
               <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          )}
        </CardContent>

        <CardFooter className="p-4 bg-secondary/10 flex flex-col gap-3">
          {/* Quick Suggestions */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide w-full">
             {["डॉक्टर जी, पेट दर्द हो रहा", "Fever and cough", "Check Symptoms"].map((s, i) => (
               <Badge
                 key={i}
                 variant="outline"
                 className="cursor-pointer whitespace-nowrap px-4 py-2 rounded-full bg-white border-primary/20 hover:border-primary transition-all text-xs font-bold"
                 onClick={() => setInput(s)}
               >
                 {s}
               </Badge>
             ))}
          </div>
          
          <div className="flex items-center gap-2 w-full">
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-2xl border-2 border-primary/20 text-primary shadow-sm hover:bg-primary/5 shrink-0"
              onClick={handleVoice}
            >
              <Mic className="h-6 w-6" />
            </Button>
            <Input
              className="h-12 rounded-2xl border-2 focus-visible:ring-primary shadow-sm text-sm"
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <Button
              size="icon"
              className="h-12 w-12 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shrink-0"
              onClick={handleSend}
              disabled={!input.trim()}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </CardFooter>
      </Card>

      <div className="flex items-center gap-2 p-3 rounded-2xl bg-primary/5 text-xs text-muted-foreground">
        <Sparkles className="h-4 w-4 text-primary shrink-0" />
        Supported in Hindi, Marathi, and English. Speak or type naturally.
      </div>
    </div>
  );
};

export default Chatbot;
