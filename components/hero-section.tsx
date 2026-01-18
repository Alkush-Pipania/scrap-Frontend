"use client"

import { motion } from "motion/react"

interface HeroSectionProps {
    title: string
    description: string
}

export function HeroSection({ title, description }: HeroSectionProps) {
    return (
        <div className="text-center max-w-4xl mx-auto">
            <motion.h1
                initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-br from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-500"
            >
                {title}
            </motion.h1>
            <motion.p
                initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.4, 0.25, 1] }}
                className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
            >
                {description}
            </motion.p>
        </div>
    )
}
