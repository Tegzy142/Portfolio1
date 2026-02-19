"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const projects = [
    {
        title: "Motion-Driven SaaS Dashboard",
        category: "SaaS • Dashboard",
        image: "bg-gradient-to-br from-gray-900 to-gray-800", // Placeholder
        tech: ["Next.js", "Tailwind", "Recharts"],
        link: "#",
    },
    {
        title: "Luxury Rental Platform",
        category: "E-commerce • Real Estate",
        image: "bg-gradient-to-bl from-blue-900 to-indigo-900", // Placeholder
        tech: ["React", "Stripe", "Framer Motion"],
        link: "#",
    },
    {
        title: "Interactive Marketing Page",
        category: "Marketing • WebGL",
        image: "bg-gradient-to-tr from-purple-900 to-pink-900", // Placeholder
        tech: ["Three.js", "GSAP", "WebGL"],
        link: "#",
    },
];

export function Projects() {
    return (
        <section id="projects" className="py-24 md:py-32 px-6 bg-secondary/5 dark:bg-white/5">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Sticky Title */}
                    <div className="lg:w-1/3">
                        <div className="lg:sticky lg:top-32">
                            <motion.h2
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className="text-4xl md:text-6xl font-bold mb-6"
                            >
                                Selected <br /><span className="text-neon-purple">Works</span>
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.2, duration: 0.8 }}
                                viewport={{ once: true }}
                                className="text-muted-foreground text-lg"
                            >
                                A curated selection of projects that demonstrate my passion for motion and usability.
                            </motion.p>
                        </div>
                    </div>

                    {/* Project List */}
                    <div className="lg:w-2/3 space-y-24">
                        {projects.map((project, index) => (
                            <motion.article
                                key={index}
                                initial={{ opacity: 0, y: 100 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                className="group relative cursor-pointer"
                            >
                                {/* Image Placeholder */}
                                <div className={`w-full aspect-video rounded-xl overflow-hidden ${project.image} relative mb-8 group-hover:scale-[1.02] transition-transform duration-500`}>
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />

                                    {/* Tech Badges */}
                                    <div className="absolute bottom-6 left-6 flex gap-2">
                                        {project.tech.map((t) => (
                                            <span key={t} className="px-3 py-1 text-xs font-mono bg-black/50 backdrop-blur-md rounded-full text-white border border-white/10">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-between items-start border-b border-border pb-8">
                                    <div>
                                        <span className="block text-sm text-neon-purple uppercase tracking-widest mb-2">{project.category}</span>
                                        <h3 className="text-3xl font-bold group-hover:text-neon-purple transition-colors">{project.title}</h3>
                                    </div>
                                    <div className="p-3 rounded-full border border-border group-hover:bg-neon-purple group-hover:border-neon-purple group-hover:text-white transition-all">
                                        <ArrowUpRight className="w-6 h-6" />
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
