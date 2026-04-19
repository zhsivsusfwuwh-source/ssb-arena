import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Box, Expand, Shrink, ChevronRight } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Grid, ContactShadows, Sparkles } from '@react-three/drei';

function MiniatureGTOField() {
  return (
    <Canvas className="w-full h-full cursor-grab active:cursor-grabbing rounded-xl bg-slate-900/50">
      <color attach="background" args={['#0f172a']} />
      <fog attach="fog" args={['#0f172a', 15, 30]} />
      <PerspectiveCamera makeDefault position={[10, 6, 10]} fov={40} />
      <OrbitControls autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 2 - 0.1} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 20, 5]} intensity={1.5} castShadow />
      <Environment preset="forest" />
      
      <Grid infiniteGrid fadeDistance={20} sectionColor="#4ade80" cellColor="#86efac" position={[0, 0, 0]} />
      <ContactShadows resolution={512} scale={20} blur={2} opacity={0.6} far={10} color="#000000" />
      <Sparkles count={150} scale={20} size={1} speed={0.3} opacity={0.15} color="#4ade80" position={[0, 3, 0]} />
      
      {/* Obstacle 1: Spider Web / Rope Bridge */}
      <group position={[-3, 0, -2]}>
         {/* Posts */}
         <mesh position={[-1, 1, 0]} castShadow><cylinderGeometry args={[0.08, 0.08, 2]} /><meshStandardMaterial color="#8b4513" /></mesh>
         <mesh position={[1, 1, 0]} castShadow><cylinderGeometry args={[0.08, 0.08, 2]} /><meshStandardMaterial color="#8b4513" /></mesh>
         {/* Ropes */}
         <mesh position={[0, 1.8, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.02, 0.02, 2]} /><meshStandardMaterial color="#e5e5e5" /></mesh>
         <mesh position={[0, 0.5, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.02, 0.02, 2]} /><meshStandardMaterial color="#e5e5e5" /></mesh>
      </group>

      {/* Obstacle 2: Command Task Planks & Drums */}
      <group position={[3, 0, 1]}>
         <mesh position={[0, 0.6, -1]} castShadow><cylinderGeometry args={[0.4, 0.4, 1.2]} /><meshStandardMaterial color="#dc2626" /></mesh>
         <mesh position={[0, 0.6, 1]} castShadow><cylinderGeometry args={[0.4, 0.4, 1.2]} /><meshStandardMaterial color="#2563eb" /></mesh>
         <mesh position={[0, 1.25, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><boxGeometry args={[0.2, 2.5, 0.05]} /><meshStandardMaterial color="#cd853f" /></mesh>
      </group>

      {/* Obstacle 3: Group Obstacle Race (Wall) */}
      <group position={[-1, 0, 4]}>
        <mesh position={[0, 1.5, 0]} castShadow><boxGeometry args={[3, 3, 0.2]} /><meshStandardMaterial color="#64748b" /></mesh>
      </group>
      
      {/* Obstacle 4: Cantilever */}
      <group position={[0, 0, -5]}>
         <mesh position={[0, 1, 0]} castShadow><boxGeometry args={[1.5, 2, 1.5]} /><meshStandardMaterial color="#a8a29e" /></mesh>
         <mesh position={[0, 2.5, 0]} rotation={[0, 0, Math.PI/4]} castShadow><cylinderGeometry args={[0.1, 0.1, 4]} /><meshStandardMaterial color="#d2b48c" /></mesh>
      </group>

    </Canvas>
  );
}

export default function ExpandableGTOCard({ onEnterField }: { onEnterField: () => void }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div 
      layout
      data-expanded={isExpanded}
      className={`bg-card/50 border border-primary/20 hover:border-primary transition-colors overflow-hidden flex flex-col justify-between ${
        isExpanded ? 'col-span-1 md:col-span-2 lg:col-span-3 rounded-2xl shadow-xl' : 'rounded-xl h-[220px]'
      }`}
    >
      <motion.div layout className="p-6 flex flex-col h-full cursor-pointer" onClick={() => !isExpanded && setIsExpanded(true)}>
        <div className="flex justify-between items-start mb-2">
           <div className="flex items-center gap-2">
             <Box className="w-5 h-5 text-primary" />
             <h3 className="font-semibold text-lg">GTO Tasks</h3>
           </div>
           <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}>
             {isExpanded ? <Shrink className="w-4 h-4" /> : <Expand className="w-4 h-4" />}
           </Button>
        </div>
        
        {!isExpanded && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col justify-end mt-2">
             <p className="text-muted-foreground text-sm mb-4">Click to expand military training ground map.</p>
             <div className="flex items-center text-primary text-sm font-medium">View map <ChevronRight className="w-4 h-4 ml-1" /></div>
          </motion.div>
        )}

        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} 
              animate={{ opacity: 1, height: '400px' }} 
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="mt-4 relative rounded-xl overflow-hidden border border-border"
            >
              <MiniatureGTOField />
              <div className="absolute bottom-4 right-4 z-10 flex gap-2">
                <Button onClick={(e) => { e.stopPropagation(); onEnterField(); }} className="bg-primary text-primary-foreground font-bold shadow-lg">
                  ENTER FIELD FULLSCREEN
                </Button>
              </div>
              <div className="absolute top-4 left-4 z-10">
                 <div className="bg-background/80 backdrop-blur px-3 py-1.5 rounded text-xs font-mono border border-border text-foreground">
                   MINIATURE GTO GROUND
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
