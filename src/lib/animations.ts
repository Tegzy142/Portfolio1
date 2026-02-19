export const transition = {
    duration: 0.8,
    ease: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number], // cubic-bezier for smooth cinematic feel
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

export const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
        opacity: 1,
        y: 0,
        transition: { ...transition },
    },
};

export const fadeIn = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { ...transition },
    },
};

export const slideInLeft = {
    hidden: { x: -100, opacity: 0 },
    show: {
        x: 0,
        opacity: 1,
        transition: { ...transition },
    },
};

export const textReveal = {
    hidden: { y: "100%" },
    show: {
        y: "0%",
        transition: { ...transition }
    },
};

export const viewportConfig = {
    once: true,
    margin: "-100px",
};
