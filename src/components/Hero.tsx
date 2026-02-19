"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeInUp, staggerContainer, textReveal } from "@/lib/animations";
import dynamic from "next/dynamic";
import { useRef, useEffect } from "react";
import Image from "next/image";

const ThreeAccent = dynamic(() => import("./ThreeAccent"), { ssr: false });

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse Tracking Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX / innerWidth - 0.5) * 40);
      mouseY.set((clientY / innerHeight - 0.5) * 40);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 100]);
  const yImage = useTransform(scrollY, [0, 500], [0, -40]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-[#030303]"
    >
      {/* 3D Background - We will link mouse move to this next */}
      <motion.div style={{ x: springX, y: springY }} className="absolute inset-0 z-0">
        {/* Change this line in Hero.tsx */}
        <ThreeAccent mouseX={mouseX} mouseY={mouseY} />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
      </motion.div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">

        {/* LEFT CONTENT */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          style={{ y: yText }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="space-y-4">
            <motion.div variants={fadeInUp} className="flex items-center gap-2">
              <span className="h-[1px] w-8 bg-neon-purple" />
              <p className="text-xs md:text-sm font-bold tracking-[0.3em] text-neon-purple uppercase">
                Frontend Developer • 2026
              </p>
            </motion.div>

            <motion.h1
              variants={textReveal}
              className="text-6xl md:text-8xl lg:text-[110px] font-black tracking-tighter leading-[0.85] uppercase"
            >
              Samuel <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/70 to-white/10">
                Onoriode
              </span>
            </motion.h1>
          </div>

          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground max-w-lg font-light leading-relaxed">
            I craft <span className="text-white font-medium">high-fidelity interfaces</span> where
            corporate precision meets cinematic fluidity.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap gap-6 pt-4">
            <a href="#projects" className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-transform active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              <span className="relative z-10 flex items-center gap-3">
                EXPLORE WORK <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT CONTENT: THE IMAGE */}
        <motion.div
          style={{ y: yImage }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end w-full"
        >
          <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-2 shadow-2xl overflow-hidden">
            <div className="relative w-full h-full overflow-hidden rounded-xl bg-zinc-900">
              <Image
                src="/Face.png"
                alt="Samuel Onoriode"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
            </div>

            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/40 backdrop-blur-md border border-white/5 z-20">
              <p className="text-xs uppercase tracking-widest text-white/50 mb-1">Based in</p>
              <p className="text-sm font-medium tracking-tight">Lagos, Nigeria</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}





























// "use client";

// import { motion } from "framer-motion";
// import { ArrowRight } from "lucide-react";
// import { fadeInUp, staggerContainer, textReveal } from "@/lib/animations";
// import dynamic from "next/dynamic";
//             <ThreeAccent />

//             <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
//                 <motion.div
//                     variants={staggerContainer}
//                     initial="hidden"
//                     animate="show"
//                     className="space-y-6"
//                 >
//                     <div className="overflow-hidden">
//                         <motion.p
//                             variants={textReveal}
//                             className="text-sm md:text-base font-medium tracking-widest text-neon-purple uppercase"
//                         >
//                             Frontend Developer • Motion-Driven Interfaces
//                         </motion.p>
//                     </div>

//                     <div className="space-y-2 overflow-hidden">
//                         <motion.h1
//                             variants={textReveal}
//                             className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight"
//                         >
//                             Samuel
//                         </motion.h1>
//                         <motion.h1
//                             variants={textReveal}
//                             className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gray-500/50 dark:text-gray-400/30 leading-tight"
//                         >
//                             Onoriode
//                         </motion.h1>
//                     </div>

//                     <div className="overflow-hidden pt-2">
//                         <motion.p
//                             variants={fadeInUp}
//                             className="text-xl md:text-2xl text-muted-foreground max-w-lg"
//                         >
//                             I build interfaces that feel alive. Combining clean corporate aesthetics with cinematic motion.
//                         </motion.p>
//                     </div>

//                     <motion.div
//                         variants={fadeInUp}
//                         className="flex flex-wrap gap-4 pt-4"
//                     >
//                         <a
//                             href="#projects"
//                             className="group relative px-6 py-3 bg-foreground text-background font-medium rounded-full overflow-hidden transition-all hover:scale-105"
//                         >
//                             <span className="relative z-10 flex items-center gap-2">
//                                 View My Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//                             </span>
//                             <div className="absolute inset-0 bg-neon-purple opacity-0 group-hover:opacity-10 transition-opacity" />
//                         </a>

//                         <a
//                             href="#contact"
//                             className="px-6 py-3 border border-border rounded-full font-medium hover:bg-muted transition-colors flex items-center gap-2"
//                         >
//                             Let's Connect
//                         </a>
//                     </motion.div>
//                 </motion.div>

//                 {/* Right side placeholder / parallax element */}
//                 <motion.div
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     transition={{ duration: 1, delay: 0.5 }}
//                     className="relative hidden lg:block"
//                 >
//                     {/* Abstract geometric composition placeholder */}
//                     <div className="relative w-full aspect-square max-w-md mx-auto">
//                         <div className="absolute inset-0 bg-gradient-to-tr from-neon-purple/20 to-transparent rounded-full blur-3xl" />
//                         <div className="absolute top-1/4 right-1/4 w-32 h-32 border border-neon-purple/30 rounded-full" />
//                         <div className="absolute bottom-1/4 left-1/4 w-48 h-48 border border-white/10 rounded-full" />
//                     </div>
//                 </motion.div>
//             </div>

//             {/* Scroll indicator */}
//             <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 2, duration: 1 }}
//                 className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
//             >
//                 <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
//                 <div className="w-[1px] h-12 bg-gradient-to-b from-neon-purple to-transparent" />
//             </motion.div>
//         </section>
//     );
// }
