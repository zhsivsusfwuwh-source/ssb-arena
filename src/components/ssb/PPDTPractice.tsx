import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, ArrowRight, Save, User, Edit3, MessageSquare, Sparkles, Loader2, Brain, UploadCloud, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { getStoryFeedback } from '@/src/lib/gemini-service';

const OIR_QUESTIONS = [
  { question: "Find the odd one out: 3, 5, 11, 14, 17, 21", options: ["11", "14", "17", "21"], answer: "14" },
  { question: "If 'A' is 1, 'B' is 2, what is 'FACE'?", options: ["6135", "6134", "5124", "6245"], answer: "6135" },
  { question: "Choose the word which is least like the other words in the group:", options: ["Zebra", "Lion", "Tiger", "Horse", "Giraffe"], answer: "Horse" },
  { question: "Look at this series: 2, 1, (1/2), (1/4)... What number should come next?", options: ["(1/3)", "(1/8)", "(2/8)", "(1/16)"], answer: "(1/8)" },
  { question: "Odometer is to mileage as compass is to:", options: ["Speed", "Hiking", "Needle", "Direction"], answer: "Direction" }
];

export default function PPDTPractice() {
  const [phase, setPhase] = useState<'intro' | 'perception' | 'writing' | 'submission' | 'oir_test' | 'oir_result'>('intro');
  const [timeLeft, setTimeLeft] = useState(0);
  const [story, setStory] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentImage, setCurrentImage] = useState('/tat-1.jpg');

  // OIR state
  const [currentOirQ, setCurrentOirQ] = useState(0);
  const [oirAnswers, setOirAnswers] = useState<Record<number, string>>({});

  const fetchFeedback = async () => {
    if (!story) return;
    setIsAnalyzing(true);
    const result = await getStoryFeedback(story, 'PPDT');
    setFeedback(result || 'No feedback received.');
    setIsAnalyzing(false);
  };
  
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && phase !== 'intro' && phase !== 'submission' && phase !== 'oir_result') {
      if (phase === 'perception') startWriting();
      else if (phase === 'writing') setPhase('submission');
      else if (phase === 'oir_test') setPhase('oir_result');
    }
    return () => clearInterval(timer);
  }, [timeLeft, phase]);

  const startPPDT = () => {
    if (!currentImage.startsWith('blob:') && !currentImage.startsWith('data:')) {
      const images = [
        "/tat-1.jpg", 
        "/tat-2.jpg", 
        "/tat-3.jpg", 
        "/tat-4.jpg"
      ];
      setCurrentImage(images[Math.floor(Math.random() * images.length)]);
    }
    setPhase('perception');
    setTimeLeft(30);
  };

  const startOIR = () => {
    setPhase('oir_test');
    setCurrentOirQ(0);
    setOirAnswers({});
    setTimeLeft(120); // 2 minutes for 5 mock questions
  };

  const handleOirAnswer = (ans: string) => {
    setOirAnswers(prev => ({ ...prev, [currentOirQ]: ans }));
    if (currentOirQ < OIR_QUESTIONS.length - 1) {
       setCurrentOirQ(prev => prev + 1);
    } else {
       setPhase('oir_result');
    }
  };

  const handleCustomImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCurrentImage(url);
    }
  };

  const startWriting = () => {
    setPhase('writing');
    setTimeLeft(240); // 4 minutes for writing
  };

  const calculateOirScore = () => {
    let score = 0;
    OIR_QUESTIONS.forEach((q, i) => {
      if (oirAnswers[i] === q.answer) score++;
    });
    return score;
  };

  const getOirRating = (score: number) => {
    if (score === 5) return "OIR-1 (Outstanding)";
    if (score === 4) return "OIR-2 (Excellent)";
    if (score === 3) return "OIR-3 (Above Average)";
    return "OIR-4 (Average)";
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {phase === 'intro' && (
        <div className="text-center py-12 space-y-8 animate-in zoom-in-95 duration-500">
           <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto ring-4 ring-primary/10">
              <User className="w-12 h-12 text-primary" />
           </div>
           <div className="space-y-4">
              <h2 className="text-4xl font-heading font-black">SSB SCREENING HUB</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Day 1 Screening involves two main hurdles: The Officer Intelligence Rating (OIR) test and the Picture Perception & Discussion Test (PPDT).
              </p>
           </div>
           
           <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
             <Button size="lg" className="px-12 py-6 text-lg rounded-2xl h-auto" onClick={startOIR}>
                <Target className="w-5 h-5 mr-2" /> TAKE OIR TEST
             </Button>
             <Button size="lg" variant="secondary" className="px-12 py-6 text-lg rounded-2xl h-auto" onClick={startPPDT}>
                <Edit3 className="w-5 h-5 mr-2" /> BEGIN PPDT DRILL
             </Button>
           </div>

           <div className="pt-8 border-t border-border max-w-sm mx-auto">
             <p className="text-xs text-muted-foreground mb-4 uppercase font-bold tracking-wider">Or practice with a real PPDT/TAT picture</p>
             <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-primary/20 rounded-2xl bg-card hover:bg-muted/50 cursor-pointer transition-colors">
               <div className="flex flex-col items-center justify-center pt-5 pb-6">
                 <UploadCloud className="w-8 h-8 mb-2 text-primary/50" />
                 <p className="mb-2 text-sm text-foreground"><span className="font-semibold">Click to upload</span> local image</p>
                 <p className="text-xs text-muted-foreground">PNG, JPG, JPEG (Max 5MB)</p>
               </div>
               <input type="file" className="hidden" accept="image/*" onChange={handleCustomImageUpload} />
             </label>
             {currentImage.startsWith('blob:') && (
                <div className="mt-4 p-3 bg-primary/10 rounded-xl border border-primary/20 text-xs text-primary font-medium flex justify-between items-center">
                  <span>Custom image loaded</span>
                  <div className="w-8 h-8 rounded-md overflow-hidden bg-black/20">
                     <img src={currentImage} className="w-full h-full object-cover grayscale" />
                  </div>
                </div>
             )}
           </div>
        </div>
      )}

      {/* OIR TEST PHASE */}
      {phase === 'oir_test' && (
         <div className="max-w-3xl mx-auto space-y-8 py-8 animate-in slide-in-from-right-8 duration-500">
            <div className="flex items-center justify-between">
              <Badge variant="outline" className={`font-mono text-xl py-2 px-4 ${timeLeft < 30 ? 'border-red-500 text-red-500 animate-pulse' : 'border-primary text-primary'}`}>
                 <Timer className="w-5 h-5 mr-2" />
                 {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </Badge>
              <div className="text-right">
                 <p className="text-xs font-bold text-primary uppercase tracking-widest">OIR Test</p>
                 <p className="text-sm text-muted-foreground">Question {currentOirQ + 1} of {OIR_QUESTIONS.length}</p>
              </div>
            </div>
            <Progress value={((currentOirQ) / OIR_QUESTIONS.length) * 100} className="h-2" />
            
            <Card className="bg-card shadow-xl border-primary/20">
               <CardContent className="p-8 space-y-8">
                  <h3 className="text-2xl font-bold leading-tight">{OIR_QUESTIONS[currentOirQ].question}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {OIR_QUESTIONS[currentOirQ].options.map((opt, i) => (
                        <button 
                           key={i} 
                           onClick={() => handleOirAnswer(opt)}
                           className="p-4 text-left border border-border rounded-xl hover:border-primary hover:bg-primary/5 transition-all font-medium text-lg"
                        >
                           {opt}
                        </button>
                     ))}
                  </div>
               </CardContent>
            </Card>
         </div>
      )}

      {/* OIR RESULT PHASE */}
      {phase === 'oir_result' && (
         <div className="text-center py-12 space-y-8 animate-in zoom-in-95 duration-500">
            <div className="max-w-lg mx-auto p-12 bg-card rounded-3xl border border-border shadow-2xl space-y-6">
               <Target className="w-16 h-16 mx-auto text-primary" />
               <h2 className="text-3xl font-black font-heading">OIR RESULTS</h2>
               <div className="p-6 bg-primary/10 rounded-2xl border border-primary/20 space-y-2">
                  <p className="text-4xl font-black font-mono text-primary">{calculateOirScore()} / {OIR_QUESTIONS.length}</p>
                  <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Your Rating</p>
                  <p className="text-2xl font-bold">{getOirRating(calculateOirScore())}</p>
               </div>
               
               <div className="grid grid-cols-5 gap-2 pb-6">
                 {OIR_QUESTIONS.map((q, i) => (
                    <div key={i} className={`h-2 rounded-full ${oirAnswers[i] === q.answer ? 'bg-green-500' : 'bg-red-500'}`} />
                 ))}
               </div>

               <Button className="w-full font-bold" onClick={() => setPhase('intro')}>RETURN TO HUB</Button>
            </div>
         </div>
      )}

      {/* TIMERS FOR PPDT */}
      {phase !== 'intro' && phase !== 'submission' && phase !== 'oir_test' && phase !== 'oir_result' && (
        <div className="flex items-center justify-between mb-4">
           <Badge variant="outline" className={`font-mono text-xl py-2 px-4 ${timeLeft < 30 ? 'border-red-500 text-red-500 animate-pulse' : 'border-primary text-primary'}`}>
              <Timer className="w-5 h-5 mr-2" />
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
           </Badge>
           <div className="text-right">
              <p className="text-xs font-bold text-primary uppercase tracking-widest">{phase === 'perception' ? 'Observation Phase' : 'Writing Phase'}</p>
              <p className="text-sm text-muted-foreground">{phase === 'perception' ? 'Analyzing Details...' : 'Focus on the Action/Result'}</p>
           </div>
        </div>
      )}

      {/* PPDT SPECIFIC STAGES */}
      {phase === 'perception' && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="relative rounded-3xl overflow-hidden aspect-video shadow-2xl border-4 border-card bg-slate-200"
        >
          <img 
            src={currentImage} 
            className="w-full h-full object-contain grayscale sepia-[.1] contrast-125 mix-blend-multiply" 
            referrerPolicy="no-referrer"
            alt="PPDT Display"
          />
          <div className="absolute inset-0 bg-transparent pointer-events-none" />
          <div className="absolute top-4 right-4 md:bottom-8 md:top-auto md:left-8">
            <Badge className="bg-primary/90 backdrop-blur text-primary-foreground text-sm font-mono px-3 py-1 shadow-md">AUTHENTIC PPDT ACTIVE</Badge>
          </div>
        </motion.div>
      )}

      {phase === 'writing' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[600px] animate-in slide-in-from-right-8 duration-500">
          <Card className="lg:col-span-1 border-primary/20 bg-card/80 backdrop-blur">
            <CardContent className="p-6 space-y-4">
               <h3 className="font-bold text-primary flex items-center gap-2">
                 <Edit3 className="w-4 h-4" /> BOX PARAMETERS
               </h3>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                     <label className="text-[10px] font-bold text-muted-foreground uppercase">Characters</label>
                     <input type="number" className="w-full bg-background border border-border rounded-md p-2 text-sm" placeholder="e.g. 2" />
                  </div>
                  <div className="space-y-1">
                     <label className="text-[10px] font-bold text-muted-foreground uppercase">Age Group</label>
                     <input type="text" className="w-full bg-background border border-border rounded-md p-2 text-sm" placeholder="e.g. 20-25" />
                  </div>
               </div>
               <div className="space-y-4 pt-4">
                 <div className="p-4 bg-muted/50 rounded-xl border border-border text-xs text-muted-foreground italic leading-relaxed">
                   "Your story should ideally consist of what led to the situation, what is happening now, and what is the outcome."
                 </div>
                 <div className="bg-slate-200 rounded-lg overflow-hidden border border-border mt-4">
                   <img src={currentImage} className="w-full h-32 object-contain opacity-50 grayscale sepia-[.1] contrast-125 mix-blend-multiply" referrerPolicy="no-referrer" alt="PPDT Reference" />
                 </div>
               </div>
            </CardContent>
          </Card>
          
          <div className="lg:col-span-2 flex flex-col gap-4">
            <textarea
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="Write your story here..."
              className="flex-1 bg-card border-none rounded-3xl p-8 text-lg font-sans resize-none focus:ring-2 ring-primary/20 shadow-xl"
            />
            <div className="flex justify-end">
               <Button size="lg" className="px-12" onClick={() => setPhase('submission')}>
                 SUBMIT RESPONSE <ArrowRight className="w-4 h-4 ml-2" />
               </Button>
            </div>
          </div>
        </div>
      )}

      {phase === 'submission' && (
        <div className="text-center py-12 space-y-8 animate-in zoom-in-95 duration-500">
           <div className="max-w-2xl mx-auto p-12 bg-primary rounded-3xl text-primary-foreground space-y-6">
              <Save className="w-16 h-16 mx-auto opacity-50" />
              <h2 className="text-3xl font-black">DRILL COMPLETED</h2>
              <p className="opacity-80">Your PPDT story has been captured. In the actual SSB, you will now go for individual narration and group discussion.</p>
              <div className="bg-background/20 p-6 rounded-2xl text-left font-sans italic text-sm border border-white/10">
                "{story || 'No story recorded'}"
              </div>

              {!feedback ? (
                <Button 
                  onClick={fetchFeedback} 
                  disabled={isAnalyzing || !story}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  {isAnalyzing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                  ANALYZE STORY WITH AI PSYCHOLOGIST
                </Button>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 bg-background/40 backdrop-blur rounded-2xl text-left text-sm border border-white/20 whitespace-pre-line"
                >
                  <h4 className="font-bold mb-4 flex items-center gap-2 text-accent">
                    <Brain className="w-4 h-4" /> OFFICER ASSESSMENT
                  </h4>
                  {feedback}
                </motion.div>
              )}

              <Button variant="secondary" className="w-full py-6 font-bold" onClick={() => { setPhase('intro'); setFeedback(null); setStory(''); }}>RESTART MISSION</Button>
           </div>
        </div>
      )}
    </div>
  );
}
