"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, ArrowRight } from "lucide-react";
import { fadeInUp } from "@/lib/animations";

export function CTA() {
    return (
        <section id="contact" className="py-32 px-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-neon-purple/10 to-transparent pointer-events-none" />

            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="z-10 max-w-3xl"
            >
                <motion.h2
                    variants={fadeInUp}
                    className="text-5xl md:text-7xl font-bold mb-8 tracking-tight"
                >
                    Let’s build something that <span className="text-neon-purple italic">moves</span>.
                </motion.h2>

                <motion.div
                    variants={fadeInUp}
                    className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12"
                >
                    <a
                        href="mailto:hello@samuel.dev"
                        className="px-8 py-4 bg-foreground text-background font-bold text-lg rounded-full hover:scale-105 transition-transform flex items-center gap-3"
                    >
                        <Mail className="w-5 h-5" /> Say Hello
                    </a>
                    <div className="flex gap-4">
                        <a href="#" className="p-4 rounded-full border border-border hover:bg-muted transition-colors" aria-label="GitHub">
                            <Github className="w-6 h-6" />
                        </a>
                        <a href="#" className="p-4 rounded-full border border-border hover:bg-muted transition-colors" aria-label="LinkedIn">
                            <Linkedin className="w-6 h-6" />
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    variants={fadeInUp}
                    className="mt-24 text-muted-foreground text-sm"
                >
                    © {new Date().getFullYear()} Samuel Onoriode. Built with Next.js & Motion.
                </motion.div>
            </motion.div>
        </section>
    );
}
