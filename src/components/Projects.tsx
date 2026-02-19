"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import Image from "next/image";

const projects = [
    {
        title: "Pi's Craft & Fashion",
        category: "E-COMMERCE • ARTISAN RETAIL",
        description:
            "A fully functional e-commerce platform for an artisan fashion brand. Built with WordPress and WooCommerce, featuring product listings, a shopping cart, and secure checkout — designed to give handcrafted goods a premium online presence.",
        image: "/Pi'sCraftFashion.jpeg",
        isPhoto: true,
        tech: ["WordPress", "WooCommerce", "PHP"],
        link: "https://picraftfashion.byethost14.com/?i=1",
    },
    {
        title: "Black Edition: Elite Car Rentals",
        category: "LUXURY RENTAL • FULL-STACK APP",
        description:
            "A sleek, high-end car rental platform with a dark, premium aesthetic. Users can browse luxury vehicles, make bookings, and manage reservations — built with a full-stack React and Supabase architecture for real-time data.",
        image: "/Luxury Car Rentals.png",
        isPhoto: true,
        tech: ["React", "Tailwind CSS", "Supabase"],
        link: "https://black-edition-rentals.vercel.app/",
    },
    {
        title: "Valentine: A Beautiful Way to Say I Love You",
        category: "SAAS • PERSONALIZED GIFTING",
        description:
            "A personalized gifting SaaS where users create custom Valentine's messages with photo uploads and share a unique link with their loved ones. Integrated with Paystack for payments and Cloudinary for media management.",
        image: "/Valentines.png",
        isPhoto: true,
        tech: ["Next.js", "TypeScript", "Paystack API", "Cloudinary", "Tailwind CSS"],
        link: "https://valentine-link-d.vercel.app/",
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
                                {/* Project Image */}
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block"
                                >
                                    <div className={`w-full aspect-video rounded-xl overflow-hidden relative mb-6 group-hover:scale-[1.02] transition-transform duration-500 ${!project.isPhoto ? project.image : "bg-zinc-900"}`}>
                                        {project.isPhoto && (
                                            <Image
                                                src={project.image}
                                                alt={project.title}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                                            />
                                        )}
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />

                                        {/* Tech Badges */}
                                        <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
                                            {project.tech.map((t) => (
                                                <span key={t} className="px-3 py-1 text-xs font-mono bg-black/60 backdrop-blur-md rounded-full text-white border border-white/10">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </a>

                                {/* Info Row: Description + Title/Link side by side */}
                                <div className="flex flex-col sm:flex-row gap-6 border-b border-border pb-8">
                                    {/* Left: Description */}
                                    <div className="sm:w-1/2">
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            {project.description}
                                        </p>
                                    </div>

                                    {/* Right: Category, Title, Link */}
                                    <div className="sm:w-1/2 flex justify-between items-start">
                                        <div>
                                            <span className="block text-xs text-neon-purple uppercase tracking-widest mb-2">
                                                {project.category}
                                            </span>
                                            <h3 className="text-xl font-bold group-hover:text-neon-purple transition-colors leading-snug">
                                                {project.title}
                                            </h3>
                                        </div>
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="ml-4 flex-shrink-0 p-3 rounded-full border border-border hover:bg-neon-purple hover:border-neon-purple hover:text-white transition-all"
                                        >
                                            <ArrowUpRight className="w-5 h-5" />
                                        </a>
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
