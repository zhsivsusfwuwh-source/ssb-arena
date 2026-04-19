import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  BookOpen, 
  Brain, 
  Target, 
  MessageSquare, 
  Calendar, 
  LayoutDashboard,
  Box,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Award,
  Medal,
  Activity,
  Save
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { toast } from 'sonner';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger,
  DropdownMenuGroup
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SSB_SCHEDULE } from '@/src/lib/ssb-data';

// Component Imports (To be created)
import GTOVisualizer from '@/src/components/ssb/GTOVisualizer';
import PsychPractice from '@/src/components/ssb/PsychPractice';
import PPDTPractice from '@/src/components/ssb/PPDTPractice';
import ScheduleViewer from '@/src/components/ssb/ScheduleViewer';

import ExpandableGTOCard from '@/src/components/ssb/ExpandableGTOCard';
import { LayoutGroup } from 'motion/react';

type View = 'dashboard' | 'schedule' | 'psych' | 'gto' | 'ppdt' | 'profile';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  
  // Load from localStorage or use defaults
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('ssb_user_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved profile', e);
      }
    }
    return {
      name: 'Abhimanyu Singh',
      rank: 'Cadet Captain',
      chestNumber: '24',
      service: 'Army',
      avatar: 'https://picsum.photos/seed/soldier/200/200',
    };
  });

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Command Room' },
    { id: 'schedule', icon: Calendar, label: '5-Day Roadmap' },
    { id: 'psych', icon: Brain, label: 'Psych Practice' },
    { id: 'ppdt', icon: MessageSquare, label: 'PPDT Trainer' },
    { id: 'gto', icon: Box, label: 'GTO Simulator' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card/50 flex flex-col z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-14 h-14 flex-shrink-0">
            <img 
              src="/logo.png" 
              alt="SSB Arena Logo" 
              className="w-full h-full object-contain filter drop-shadow-lg drop-shadow-primary/20"
            />
          </div>
          <h1 className="font-heading font-black text-xl tracking-tight leading-none text-primary">SSB <br/>ARENA</h1>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id as View)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                currentView === item.id 
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                  : 'hover:bg-muted text-muted-foreground'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="bg-muted p-4 rounded-xl border border-primary/20">
            <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Cadet Rank</p>
            <p className="font-heading text-lg">NDA Aspirant</p>
            <div className="mt-2 h-1.5 w-full bg-background rounded-full overflow-hidden">
              <div className="h-full bg-accent w-1/3" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">34% of SSB Prep Complete</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden flex flex-col">
        {/* Header */}
        <header className="h-20 border-bottom border-border px-8 flex items-center justify-between bg-background/80 backdrop-blur-md z-10">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em]">Deployment Phase</h2>
            <p className="text-2xl font-heading font-bold capitalize">{currentView}</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="border-accent text-accent font-mono hidden md:inline-flex">LIVE: SSB PREP</Badge>
            
            <DropdownMenu>
              <DropdownMenuTrigger>
                <div className="flex items-center gap-3 cursor-pointer hover:bg-muted p-1 pr-2 rounded-full transition-colors">
                  <Avatar className="w-8 h-8 border border-primary/20">
                    <AvatarImage src={userProfile.avatar} />
                    <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="hidden lg:block">
                    <p className="text-xs font-bold leading-none">{userProfile.name}</p>
                    <p className="text-[10px] text-muted-foreground">{userProfile.rank}</p>
                  </div>
                  <ChevronDown className="w-3 h-3 text-muted-foreground" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Mission Settings</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setCurrentView('profile')}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Dossier Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Configurations</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Abort Session</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Dynamic Canvas Area */}
        <div className="flex-1 overflow-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {currentView === 'dashboard' && <Dashboard setCurrentView={setCurrentView} />}
              {currentView === 'schedule' && <ScheduleViewer />}
              {currentView === 'psych' && <PsychPractice />}
              {currentView === 'ppdt' && <PPDTPractice />}
              {currentView === 'gto' && <GTOVisualizer />}
              {currentView === 'profile' && <ProfileView userProfile={userProfile} setUserProfile={setUserProfile} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function ProfileView({ userProfile, setUserProfile }: { userProfile: any, setUserProfile: any }) {
  const handleSave = () => {
    localStorage.setItem('ssb_user_profile', JSON.stringify(userProfile));
    toast.success('Dossier Updated', {
      description: 'Your cadet profile has been securely saved to the records.',
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-full md:w-1/3 space-y-6">
          <Card className="bg-card border-border overflow-hidden">
            <div className="h-24 bg-primary" />
            <div className="px-6 pb-6 relative">
              <Avatar className="w-24 h-24 border-4 border-card absolute -top-12 left-6">
                <AvatarImage src={userProfile.avatar} />
                <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="pt-16 space-y-1">
                <h3 className="text-2xl font-heading font-bold">{userProfile.name}</h3>
                <p className="text-primary font-medium flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  {userProfile.rank}
                </p>
                <Badge variant="secondary" className="mt-2">Chest #{userProfile.chestNumber}</Badge>
              </div>
            </div>
          </Card>
          
          <Card className="bg-card border-border">
            <CardHeader className="p-4 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Statistics</CardTitle>
              <Activity className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-xs text-muted-foreground">Drills Completed</span>
                <span className="text-xl font-heading font-bold">142</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-xs text-muted-foreground">Hours Trained</span>
                <span className="text-xl font-heading font-bold">48.5</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-xs text-muted-foreground">Current OLQ Score</span>
                <span className="text-xl font-heading font-bold text-accent">B+</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex-1 space-y-6 w-full">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Cadet Dossier</CardTitle>
              <CardDescription>Keep your profile information accurate for consistent evaluation.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    value={userProfile.name} 
                    onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="chestNo">Chest Number</Label>
                  <Input 
                    id="chestNo" 
                    value={userProfile.chestNumber}
                    onChange={(e) => setUserProfile({...userProfile, chestNumber: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rank">Current Prep Rank</Label>
                  <Select 
                    value={userProfile.rank} 
                    onValueChange={(val) => setUserProfile({...userProfile, rank: val})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Rank" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="NDA Aspirant">NDA Aspirant</SelectItem>
                      <SelectItem value="Cadet Corporal">Cadet Corporal</SelectItem>
                      <SelectItem value="Cadet Sergeant">Cadet Sergeant</SelectItem>
                      <SelectItem value="Cadet Captain">Cadet Captain</SelectItem>
                      <SelectItem value="Officer Candidate">Officer Candidate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service">Preferred Service</Label>
                  <Select 
                    value={userProfile.service}
                    onValueChange={(val) => setUserProfile({...userProfile, service: val})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Army">Indian Army</SelectItem>
                      <SelectItem value="Navy">Indian Navy</SelectItem>
                      <SelectItem value="AirForce">Indian Air Force</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <Button className="font-bold" onClick={handleSave}>
                  <Save className="mr-2 h-4 w-4" /> 
                  Update Dossier
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20 flex items-center gap-4">
                <div className="p-3 bg-primary rounded-xl">
                   <Medal className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-primary">Achievements</p>
                  <p className="text-sm font-medium">Screened In (Mock #4)</p>
                </div>
             </div>
             <div className="p-4 bg-accent/10 rounded-2xl border border-accent/20 flex items-center gap-4">
                <div className="p-3 bg-accent rounded-xl">
                   <Target className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-accent">Current Goal</p>
                  <p className="text-sm font-medium">Recommended in Mock SSB</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function Dashboard({ setCurrentView }: { setCurrentView: (v: View) => void }) {
  return (
    <div className="space-y-8 pb-12">
      {/* Hero */}
      <section className="relative h-64 rounded-3xl overflow-hidden group">
        <img 
          src="https://picsum.photos/seed/army/1200/400" 
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.4] group-hover:scale-105 transition-transform duration-700" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 p-12 flex flex-col justify-end">
          <Badge className="w-fit mb-4 bg-accent text-accent-foreground font-bold">MISSION: RECOMMENDATION</Badge>
          <h1 className="text-4xl font-heading font-black text-white max-w-2xl leading-tight">
            BECOME THE OFFICER YOU WERE BORN TO BE.
          </h1>
        </div>
      </section>

      {/* Grid */}
      <LayoutGroup>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="bg-card/50 border-primary/20 group hover:border-primary transition-all">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Day-Wise Strategy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm mb-4">Master every stage from Reporting to Board Conference with our detailed guide.</p>
            <Button onClick={() => setCurrentView('schedule')} variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">Open Roadmap</Button>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-primary/20 group hover:border-primary transition-all">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-accent" />
              Psychometric Simulator
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm mb-4">Practice TAT, WAT, and SRT with standard military-grade timers and prompts.</p>
            <Button onClick={() => setCurrentView('psych')} variant="outline" className="w-full group-hover:bg-accent group-hover:text-accent-foreground">Start Drill</Button>
          </CardContent>
        </Card>

        <ExpandableGTOCard onEnterField={() => setCurrentView('gto')} />
        </div>
      </LayoutGroup>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="space-y-4">
          <h3 className="font-heading font-bold text-xl flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Current Training Status
          </h3>
          <div className="space-y-4">
            {[
              { label: 'OIR Ability', val: 78 },
              { label: 'Psychology Fit', val: 45 },
              { label: 'Physical Endurance', val: 92 },
            ].map(s => (
              <div key={s.label} className="bg-card p-4 rounded-xl border border-border">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">{s.label}</span>
                  <span className="text-sm font-mono text-primary">{s.val}%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${s.val}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="font-heading font-bold text-xl flex items-center gap-2">
            <Shield className="w-5 h-5 text-accent" />
            Daily Tasks
          </h3>
          <div className="bg-card rounded-2xl border border-border divide-y divide-border overflow-hidden">
             {[
               'Read 5 Current Affairs articles',
               'Complete 1 PPDT Practice set',
               'Solve 20 OIR patterns',
               '15 minute self-lecturette'
             ].map((task, i) => (
                <div key={i} className="p-4 flex items-center gap-4 hover:bg-muted/30 transition-colors">
                  <input type="checkbox" className="w-5 h-5 rounded border-primary text-primary focus:ring-primary" />
                  <span className="text-sm text-foreground/80">{task}</span>
                </div>
             ))}
          </div>
        </section>
      </div>
    </div>
  );
}
