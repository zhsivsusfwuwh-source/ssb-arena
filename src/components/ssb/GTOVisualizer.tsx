import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Text, Float, Grid, ContactShadows, TransformControls, Edges, Sparkles } from '@react-three/drei';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Info, Maximize2, Move } from 'lucide-react';

function GTOStructure({ type, plankPlaced, bullyPlaced, transformMode }: { type: 'PGT' | 'CT' | 'IO', plankPlaced: boolean, bullyPlaced: boolean, transformMode: 'translate' | 'rotate' }) {
  return (
    <group>
      {/* Ground (Out of bounds area) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#3a4a2a" roughness={0.9} />
      </mesh>
      
      {/* Start Line */}
      <mesh position={[0, 0.01, 8]}>
        <planeGeometry args={[12, 0.2]} />
        <meshStandardMaterial color="white" />
      </mesh>
      
      {/* Finish Line */}
      <mesh position={[0, 0.01, -8]}>
        <planeGeometry args={[12, 0.2]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* The Obstacle Problem */}
      {type === 'PGT' && (
        <group>
          {/* Starting Platform (White - Safe) */}
          <mesh position={[0, 0.5, 6]}>
            <boxGeometry args={[4, 1, 2]} />
            <meshStandardMaterial color="#f0f0f0" />
          </mesh>

          {/* Intermediate Structure 1 (Red and White combination) */}
          <mesh position={[-2, 1, 2]}>
            <cylinderGeometry args={[0.3, 0.3, 2]} />
            <meshStandardMaterial color="#d32f2f" /> {/* Red - Out of bound */}
          </mesh>
          <mesh position={[-2, 2.1, 2]}>
            <cylinderGeometry args={[0.3, 0.3, 0.2]} />
            <meshStandardMaterial color="#f0f0f0" /> {/* White top - Safe */}
          </mesh>

          {/* Intermediate Structure 2 (Blue/Red combination) */}
          <mesh position={[2, 1.5, 0]}>
            <boxGeometry args={[1, 3, 1]} />
            <meshStandardMaterial color="#1976d2" /> {/* Blue - Candidate can touch, material cannot */}
          </mesh>
          <mesh position={[2, 1.5, -0.6]}>
            <boxGeometry args={[0.2, 0.5, 0.2]} />
            <meshStandardMaterial color="#d32f2f" /> {/* Red peg */}
          </mesh>

          {/* Heavy Drum Structure */}
          <mesh position={[-1, 1, -3]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1, 1, 1.5, 32]} />
            <meshStandardMaterial color="#d32f2f" />
          </mesh>
          <mesh position={[-1, 2, -3]}>
            <boxGeometry args={[2, 0.2, 2]} />
            <meshStandardMaterial color="#f0f0f0" /> {/* White platform on red drum */}
          </mesh>

          {/* Finish Platform (White - Safe) */}
          <mesh position={[0, 0.5, -6]}>
            <boxGeometry args={[4, 1, 2]} />
            <meshStandardMaterial color="#f0f0f0" />
          </mesh>

          {/* Dynamically Placed Help Materials */}
          {/* Plank bridging Start to Structure 1 */}
          {plankPlaced ? (
            <TransformControls mode={transformMode} position={[-1, 1.5, 4]} rotation={[Math.PI / 8, -Math.PI / 8, 0]}>
              <mesh>
                <boxGeometry args={[0.3, 4.5, 0.1]} />
                <meshStandardMaterial color="#8b5a2b" />
                <Edges scale={1.02} color="#00ffff" />
                <axesHelper args={[1.5]} />
              </mesh>
            </TransformControls>
          ) : (
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
              <mesh position={[0, 4, 0]}>
                <boxGeometry args={[0.3, 4.5, 0.1]} />
                <meshStandardMaterial color="#8b5a2b" opacity={0.5} transparent />
              </mesh>
            </Float>
          )}

          {/* Bully (Wooden Log) as a cantilever */}
          {bullyPlaced ? (
             <TransformControls mode={transformMode} position={[0.5, 2.1, -1.5]} rotation={[Math.PI / 2, 0, -Math.PI / 6]}>
               <mesh>
                 <cylinderGeometry args={[0.15, 0.15, 3.5]} />
                 <meshStandardMaterial color="#a0522d" />
                 <Edges scale={1.02} color="#ff00ff" />
                 <axesHelper args={[2]} />
               </mesh>
             </TransformControls>
          ) : (
            <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.5}>
              <mesh position={[3, 4, 3]} rotation={[Math.PI / 2, 0, 0]}>
                 <cylinderGeometry args={[0.15, 0.15, 3.5]} />
                 <meshStandardMaterial color="#a0522d" opacity={0.5} transparent />
              </mesh>
            </Float>
          )}
        </group>
      )}

      {/* Helpful Labels */}
      <Text position={[0, 6, 0]} fontSize={0.8} color="#ffffff" outlineWidth={0.02} outlineColor="#000000" anchorX="center" anchorY="middle" fontWeight="bold">
        {type} SIMULATION FIELD
      </Text>
    </group>
  );
}

export default function GTOVisualizer() {
  const [selectedTask, setSelectedTask] = useState<'PGT' | 'CT' | 'IO'>('PGT');
  const [plankPlaced, setPlankPlaced] = useState(false);
  const [bullyPlaced, setBullyPlaced] = useState(false);
  const [transformMode, setTransformMode] = useState<'translate' | 'rotate'>('translate');

  return (
    <div className="h-full flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div className="space-y-1">
            <h2 className="text-2xl font-heading font-black tracking-tight">VIRTUAL GTO FIELD</h2>
            <p className="text-sm text-muted-foreground italic">Use 3D visualization to plan your moves through the structures.</p>
         </div>
         
         <Tabs value={selectedTask} onValueChange={(v) => setSelectedTask(v as 'PGT' | 'CT' | 'IO')} className="shrink-0">
           <TabsList className="flex gap-2 p-1.5 bg-muted/60 border border-border/50 rounded-xl">
             <TabsTrigger value="PGT" className="font-bold px-6 py-2 rounded-lg transition-all">PGT</TabsTrigger>
             <TabsTrigger value="CT" className="font-bold px-6 py-2 rounded-lg transition-all">CT</TabsTrigger>
             <TabsTrigger value="IO" className="font-bold px-6 py-2 rounded-lg transition-all">IO</TabsTrigger>
           </TabsList>
         </Tabs>
      </div>

      <div className="flex-1 min-h-[500px] relative rounded-3xl bg-black overflow-hidden border-2 border-primary/20 shadow-2xl">
        <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
           <Badge className="bg-primary/80 backdrop-blur w-fit">INTERACTIVE 3D CAM</Badge>
           <div className="flex gap-2 p-2 bg-black/40 backdrop-blur rounded-lg border border-white/10 text-[10px] text-white font-mono uppercase">
              <span className="flex items-center gap-1"><Move className="w-3 h-3" /> Orbit</span>
           </div>
        </div>

        <Canvas shadows>
          <color attach="background" args={['#020813']} />
          <fog attach="fog" args={['#020813', 10, 45]} />
          <PerspectiveCamera makeDefault position={[10, 10, 10]} fov={50} />
          <Suspense fallback={null}>
            <GTOStructure type={selectedTask} plankPlaced={plankPlaced} bullyPlaced={bullyPlaced} transformMode={transformMode} />
            <Environment preset="forest" />
            <ContactShadows position={[0, -0.1, 0]} opacity={0.4} scale={20} blur={2.4} far={4.5} />
            <Grid infiniteGrid fadeDistance={20} cellColor="#primary" />
            <Sparkles count={500} scale={40} size={1.2} speed={0.4} opacity={0.2} color="#aaddff" position={[0, 4, 0]} />
          </Suspense>
          <OrbitControls makeDefault enablePan={false} maxPolarAngle={Math.PI / 2.1} />
        </Canvas>

        {/* Legend */}
        <div className="absolute bottom-6 right-6 z-10 max-w-xs">
           <Card className="bg-black/60 backdrop-blur border-white/10 text-white">
              <CardHeader className="p-4 pb-0">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Info className="w-4 h-4 text-primary" />
                  Structure Intel
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 text-xs space-y-2 opacity-80 leading-relaxed">
                 <p>• White objects are HELP MATERIAL (Plank/Bully).</p>
                 <p>• Structures with <span className="text-red-400">RED</span> sections are OUT OF BOUNDS for both man and material.</p>
                 <p>• Objects on the ground can be used as stepping stones.</p>
              </CardContent>
           </Card>
        </div>
      </div>

      <div className="flex flex-col gap-4 pb-8">
        {selectedTask === 'PGT' && (
          <div className="flex flex-col sm:flex-row gap-4 p-5 bg-muted/50 rounded-2xl border border-border sm:items-start justify-between">
            <div className="max-w-md">
              <h3 className="font-bold text-sm">Interactive Problem Solving</h3>
              <p className="text-xs text-muted-foreground mt-1">Spawn the materials and use the gizmo axes to perfectly position your solution. Click and drag the material directly in 3D space.</p>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              <div className="flex items-center justify-end gap-2 text-xs font-mono">
                <span className={transformMode === 'translate' ? 'text-primary' : 'text-muted-foreground'}>MOVE</span>
                <button 
                  onClick={() => setTransformMode(m => m === 'translate' ? 'rotate' : 'translate')}
                  className="w-12 h-6 bg-background rounded-full p-1 relative border border-border cursor-pointer flex items-center"
                >
                   <div className={`w-4 h-4 bg-primary rounded-full transition-transform ${transformMode === 'rotate' ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
                <span className={transformMode === 'rotate' ? 'text-primary' : 'text-muted-foreground'}>ROTATE</span>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant={plankPlaced ? "secondary" : "default"} onClick={() => setPlankPlaced(!plankPlaced)}>
                  {plankPlaced ? "Remove Plank" : "Spawn Plank"}
                </Button>
                <Button size="sm" variant={bullyPlaced ? "secondary" : "default"} onClick={() => setBullyPlaced(!bullyPlaced)}>
                  {bullyPlaced ? "Remove Bully" : "Spawn Bully"}
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {selectedTask === 'PGT' && [
            { label: 'Rule of Color', val: 'White is safe for all. Blue is safe for candidates only, not materials. Red is strictly out of bounds.' },
            { label: 'Rule of Rigidity', val: 'Two rigid materials (plank/bully) cannot be tied together, but can be tied to a structure.' },
            { label: 'Rule of Distance', val: 'Gaps exceeding 4 feet cannot be jumped directly and must be bridged using materials.' },
            { label: 'Rule of Infinity', val: 'The Start and Finish lines extend to infinity. You cannot cross the boundaries.' },
          ].map(tip => (
            <div key={tip.label} className="p-4 bg-card rounded-xl border border-border">
              <h4 className="text-xs font-bold text-primary uppercase mb-1">{tip.label}</h4>
              <p className="text-xs text-muted-foreground">{tip.val}</p>
            </div>
          ))}

          {selectedTask === 'CT' && [
            { label: 'Commander Authority', val: 'Only the Commander can direct operations. Subordinates cannot speak or offer solutions.' },
            { label: 'Subordinate Selection', val: 'The Commander selects 2 or 3 subordinates based on the complexity of the task.' },
            { label: 'Time Constraint', val: 'A strict 15-minute time limit is enforced for completing the assigned obstacle.' },
            { label: 'Universal Rules', val: 'Standard PGT rules (Color, Rigidity, Distance, Infinity) apply to the Command Task.' },
          ].map(tip => (
            <div key={tip.label} className="p-4 bg-card rounded-xl border border-border">
              <h4 className="text-xs font-bold text-primary uppercase mb-1">{tip.label}</h4>
              <p className="text-xs text-muted-foreground">{tip.val}</p>
            </div>
          ))}

          {selectedTask === 'IO' && [
            { label: 'Scoring System', val: '10 obstacles worth 1 to 10 points based on difficulty, totaling a maximum of 55 points.' },
            { label: 'Time Limit', val: 'Candidates have exactly 3 minutes to attempt and complete as many obstacles as possible.' },
            { label: 'Repetition Rule', val: 'You may repeat obstacles for bonus points, but ONLY after attempting all 10 obstacles once.' },
            { label: 'Foul Penalties', val: 'Touching the ground prematurely or failing an obstacle results in a penalty on that attempt.' },
          ].map(tip => (
            <div key={tip.label} className="p-4 bg-card rounded-xl border border-border">
              <h4 className="text-xs font-bold text-primary uppercase mb-1">{tip.label}</h4>
              <p className="text-xs text-muted-foreground">{tip.val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
