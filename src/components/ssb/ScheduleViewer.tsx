import { SSB_SCHEDULE } from '@/src/lib/ssb-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export default function ScheduleViewer() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-heading font-black tracking-tight">THE 5-DAY SSB BLUEPRINT</h2>
        <p className="text-muted-foreground">Every step from Reporting to Recommendation detailed for your success.</p>
      </div>

      <Accordion defaultValue={[`item-0`]} className="space-y-4">
        {SSB_SCHEDULE.map((step) => (
          <AccordionItem key={step.day} value={`item-${step.day}`} className="border-none">
            <Card className="bg-card overflow-hidden border-border/50 hover:border-primary/50 transition-colors shadow-none">
              <div className="flex">
                <div className="w-24 bg-muted flex flex-col items-center justify-center border-r border-border shrink-0">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Day</span>
                  <span className="text-3xl font-heading font-black text-primary">{step.day}</span>
                </div>
                <div className="flex-1">
                  <AccordionTrigger className="px-6 py-4 hover:no-underline items-center hover:bg-muted/30">
                    <div className="flex flex-col items-start gap-1 text-left">
                      <span className="text-lg font-bold text-foreground">{step.title}</span>
                      <span className="text-xs text-muted-foreground">{step.description}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {step.activities.map((activity, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-background border border-border group hover:border-primary/30 transition-colors">
                          <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm font-medium text-foreground/80">{activity}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="border-primary/20 text-primary uppercase text-[10px]">Strategic Tip</Badge>
                        <p className="text-xs text-primary font-medium">Be confident, original, and strictly follow officer briefings.</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-primary opacity-50" />
                    </div>
                  </AccordionContent>
                </div>
              </div>
            </Card>
          </AccordionItem>
        ))}
      </Accordion>

      <Card className="bg-primary border-none text-primary-foreground shadow-2xl shadow-primary/20">
        <CardHeader className="text-center">
            <CardTitle className="text-2xl font-heading font-black">READY TO PRACTICE?</CardTitle>
            <CardDescription className="text-primary-foreground/70">Knowledge is nothing without action. Start your first drill now.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
