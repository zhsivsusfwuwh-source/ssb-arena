import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, Brain, ArrowRight, RotateCcw, Image as ImageIcon, MessageSquare, HelpCircle, Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { TAT_IMAGE_PROMPTS, WAT_WORDS, SRT_SITUATIONS } from '@/src/lib/ssb-data';

type PsychTest = 'TAT' | 'WAT' | 'SRT';

export default function PsychPractice() {
  const [activeTest, setActiveTest] = useState<PsychTest | null>(null);
  const [customTatImages, setCustomTatImages] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isTestRunning, setIsTestRunning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTest = (type: PsychTest) => {
    setActiveTest(type);
    setCurrentStep(0);
    setIsTestRunning(true);
    setupTimer(type);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages: string[] = [];
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setCustomTatImages(prev => [...prev, event.target!.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeCustomImage = (index: number) => {
    setCustomTatImages(prev => prev.filter((_, i) => i !== index));
  };

  const setupTimer = (type: PsychTest) => {
    if (type === 'TAT') setTimeLeft(240); // 4 mins for story
    if (type === 'WAT') setTimeLeft(15);  // 15 secs for word
    if (type === 'SRT') setTimeLeft(30);  // 30 secs for situation
  };

  useEffect(() => {
    if (isTestRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTestRunning) {
      handleNext();
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timeLeft, isTestRunning]);

  const imagesToUse = customTatImages.length > 0 ? customTatImages : TAT_IMAGE_PROMPTS;

  const handleNext = () => {
    const dataSize = activeTest === 'TAT' ? imagesToUse.length : 
                     activeTest === 'WAT' ? WAT_WORDS.length : SRT_SITUATIONS.length;
    
    if (currentStep < dataSize - 1) {
      setCurrentStep(s => s + 1);
      setupTimer(activeTest!);
    } else {
      setIsTestRunning(false);
    }
  };

  const resetTest = () => {
    setIsTestRunning(false);
    setActiveTest(null);
    setCurrentStep(0);
  };

  if (!activeTest) {
    return (
      <div className="space-y-8 animate-in zoom-in-95 duration-500">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col gap-4">
            <PsychCard 
              title="TAT" 
              desc="Thematic Apperception Test" 
              info={`${imagesToUse.length} Slides | 4 Minutes Each`} 
              icon={ImageIcon} 
              onClick={() => startTest('TAT')}
            />
            {/* Custom Upload UI */}
            <Card className="bg-card/30 border-dashed border-primary/20">
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">Custom Slides</span>
                  <Button size="xs" variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="w-3 h-3 mr-1" /> Upload
                  </Button>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    multiple 
                    accept="image/*" 
                    onChange={handleFileUpload} 
                  />
                </div>
                {customTatImages.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {customTatImages.map((img, i) => (
                      <div key={i} className="relative w-10 h-10 rounded overflow-hidden border border-border group">
                        <img src={img} className="w-full h-full object-cover" />
                        <button 
                          onClick={() => removeCustomImage(i)}
                          className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3 text-white" />
                        </button>
                      </div>
                    ))}
                    <button 
                      onClick={() => setCustomTatImages([])}
                      className="text-[10px] text-destructive hover:underline"
                    >
                      Clear All
                    </button>
                  </div>
                ) : (
                  <p className="text-[10px] text-muted-foreground italic">Using {TAT_IMAGE_PROMPTS.length} standard military slides.</p>
                )}
              </CardContent>
            </Card>
          </div>

          <PsychCard 
            title="WAT" 
            desc="Word Association Test" 
            info="60 Words | 15 Seconds Each" 
            icon={MessageSquare} 
            onClick={() => startTest('WAT')}
          />
          <PsychCard 
            title="SRT" 
            desc="Situation Reaction Test" 
            info="60 Situations | 30 Seconds Each" 
            icon={HelpCircle} 
            onClick={() => startTest('SRT')}
          />
        </div>
      </div>
    );
  }

  const currentContent = activeTest === 'TAT' ? imagesToUse[currentStep] :
                         activeTest === 'WAT' ? WAT_WORDS[currentStep] : SRT_SITUATIONS[currentStep];

  const totalItems = activeTest === 'TAT' ? imagesToUse.length : 
                     activeTest === 'WAT' ? WAT_WORDS.length : SRT_SITUATIONS.length;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <Button variant="ghost" className="text-muted-foreground" onClick={resetTest}>
          <RotateCcw className="w-4 h-4 mr-2" /> Abort Drill
        </Button>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="font-mono text-lg py-1 px-3 border-primary text-primary">
            <Timer className="w-4 h-4 mr-2" />
            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </Badge>
          <span className="text-sm font-mono text-muted-foreground">Item {currentStep + 1} / {totalItems}</span>
        </div>
      </div>

      <Progress value={(currentStep / totalItems) * 100} className="h-1" />

      <AnimatePresence mode="wait">
        <motion.div
           key={currentStep}
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           exit={{ opacity: 0, scale: 1.05 }}
           className="min-h-[400px] flex items-center justify-center p-8 bg-card rounded-3xl border border-border overflow-hidden relative shadow-2xl"
        >
          {activeTest === 'TAT' ? (
             <div className="w-full h-full bg-slate-200 rounded-xl overflow-hidden flex items-center justify-center p-4">
               <img 
                 src={currentContent} 
                 className="w-full h-full object-contain grayscale sepia-[.1] contrast-100 mix-blend-multiply drop-shadow-sm" 
                 referrerPolicy="no-referrer"
               />
             </div>
          ) : (
            <div className="text-center p-12 max-w-3xl">
               <h3 className={`font-heading font-black tracking-tight mb-4 leading-tight ${activeTest === 'WAT' ? 'text-5xl md:text-7xl uppercase' : 'text-2xl md:text-4xl'}`}>
                 {currentContent}
               </h3>
               <p className="text-muted-foreground italic">Write your reaction immediately...</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-end gap-4">
        {activeTest === 'TAT' && currentStep > 0 && <Button variant="outline" onClick={() => setCurrentStep(s => s - 1)}>Previous</Button>}
        <Button className="px-8 bg-primary hover:bg-primary/90" onClick={handleNext}>
          {currentStep === totalItems - 1 ? 'Finish Drill' : 'Next Item'}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      <Card className="bg-muted/30 border-dashed">
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground font-mono flex items-center gap-2">
            <Brain className="w-4 h-4" />
            OFFICER TIP: Observe the surroundings and characters carefully before writing. Focus on the positive outcome.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function PsychCard({ title, desc, info, icon: Icon, onClick }: { title: string, desc: string, info: string, icon: any, onClick: () => void }) {
  return (
    <Card 
      onClick={onClick}
      className="group cursor-pointer hover:border-primary transition-all bg-card/50 hover:bg-card hover:-translate-y-2 duration-300"
    >
      <CardHeader className="text-center pb-2">
        <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
          <Icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
        <CardTitle className="text-2xl font-black">{title}</CardTitle>
        <CardDescription>{desc}</CardDescription>
      </CardHeader>
      <CardContent className="text-center pb-8">
        <Badge variant="secondary" className="font-mono">{info}</Badge>
      </CardContent>
    </Card>
  );
}
