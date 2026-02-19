"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeInUp, staggerContainer, textReveal } from "@/lib/animations";
import dynamic from "next/dynamic";

const ThreeAccent = dynamic(() => import("./ThreeAccent"), { ssr: false });

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
            <ThreeAccent />

            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="show"
                    className="space-y-6"
                >
                    <div className="overflow-hidden">
                        <motion.p
                            variants={textReveal}
                            className="text-sm md:text-base font-medium tracking-widest text-neon-purple uppercase"
                        >
                            Frontend Developer • Motion-Driven Interfaces
                        </motion.p>
                    </div>

                    <div className="space-y-2 overflow-hidden">
                        <motion.h1
                            variants={textReveal}
                            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight"
                        >
                            Samuel
                        </motion.h1>
                        <motion.h1
                            variants={textReveal}
                            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gray-500/50 dark:text-gray-400/30 leading-tight"
                        >
                            Onoriode
                        </motion.h1>
                    </div>

                    <div className="overflow-hidden pt-2">
                        <motion.p
                            variants={fadeInUp}
                            className="text-xl md:text-2xl text-muted-foreground max-w-lg"
                        >
                            I build interfaces that feel alive. Combining clean corporate aesthetics with cinematic motion.
                        </motion.p>
                    </div>

                    <motion.div
                        variants={fadeInUp}
                        className="flex flex-wrap gap-4 pt-4"
                    >
                        <a
                            href="#projects"
                            className="group relative px-6 py-3 bg-foreground text-background font-medium rounded-full overflow-hidden transition-all hover:scale-105"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                View My Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-neon-purple opacity-0 group-hover:opacity-10 transition-opacity" />
                        </a>

                        <a
                            href="#contact"
                            className="px-6 py-3 border border-border rounded-full font-medium hover:bg-muted transition-colors flex items-center gap-2"
                        >
                            Let's Connect
                        </a>
                    </motion.div>
                </motion.div>

                {/* Right side placeholder / parallax element */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="relative hidden lg:block"
                >
                    {/* Abstract geometric composition placeholder */}
                    <div className="relative w-full aspect-square max-w-md mx-auto">
                        <div className="absolute inset-0 bg-gradient-to-tr from-neon-purple/20 to-transparent rounded-full blur-3xl" />
                        <div className="absolute top-1/4 right-1/4 w-32 h-32 border border-neon-purple/30 rounded-full" />
                        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 border border-white/10 rounded-full" />
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-neon-purple to-transparent" />
            </motion.div>
        </section>
    );
}
