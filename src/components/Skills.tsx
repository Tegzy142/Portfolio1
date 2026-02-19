"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const skills = [
    {
        category: "Frontend",
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
        category: "Business & E-commerce",
        items: ["WordPress", "WooCommerce", "Custom CSS", "PHP"],
    },
    {
        category: "Backend & Tools",
        items: ["Supabase (Database & Auth)", "Java", "Git/GitHub", "Figma"],
    },
];

export function Skills() {
    return (
        <section className="py-24 px-6 relative overflow-hidden">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-12"
                >
                    {skills.map((skillGroup, idx) => (
                        <motion.div
                            key={idx}
                            variants={fadeInUp}
                            className="space-y-6 p-8 rounded-2xl border border-border bg-card/30 backdrop-blur-sm hover:border-neon-purple/50 transition-colors group"
                        >
                            <h3 className="text-xl font-bold flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-neon-purple shadow-[0_0_10px_theme('colors.neon-purple')]" />
                                {skillGroup.category}
                            </h3>
                            <ul className="space-y-3">
                                {skillGroup.items.map((item) => (
                                    <li key={item} className="text-muted-foreground group-hover:text-foreground transition-colors flex items-center gap-2">
                                        <span className="text-neon-purple opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
