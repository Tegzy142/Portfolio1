"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function About() {
    return (
        <section id="about" className="py-24 md:py-32 px-6">
            <div className="container mx-auto">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-10%" }}
                    className="max-w-4xl"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-sm uppercase tracking-widest text-neon-purple mb-8"
                    >
                        About Me
                    </motion.h2>

                    <motion.p
                        variants={fadeInUp}
                        className="text-3xl md:text-5xl font-bold leading-tight"
                    >
                        I’m a frontend developer based in <span className="text-gray-500 line-through decoration-neon-purple/50">Lagos</span> the cloud. I specialize in building motion-driven interfaces that bridge the gap between
                        <span className="relative inline-block mx-2 text-neon-purple">
                            corporate clean
                            <motion.span
                                initial={{ width: 0 }}
                                whileInView={{ width: "100%" }}
                                transition={{ delay: 0.5, duration: 0.8 }}
                                className="absolute bottom-0 left-0 h-[2px] bg-neon-purple"
                            />
                        </span>
                        and creative chaos.
                    </motion.p>

                    <motion.p
                        variants={fadeInUp}
                        className="mt-8 text-xl text-muted-foreground leading-relaxed max-w-2xl"
                    >
                        With a focus on performance and accessibility, I create digital experiences that don't just look good—they feel right. No fluff, just precision engineering and thoughtful design.
                    </motion.p>
                </motion.div>
            </div>
        </section>
    );
}
