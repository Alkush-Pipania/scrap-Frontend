"use client"

import { motion } from "motion/react"

export function SpotlightBackground() {
    return (
        <motion.div
            className="absolute inset-0 z-0 pointer-events-none dark:block hidden"
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
            style={{
                background: `
                    radial-gradient(
                        circle at top,
                        rgba(255, 255, 255, 0.08) 0%,
                        rgba(255, 255, 255, 0.08) 20%,
                        rgba(0, 0, 0, 0.0) 60%
                    )
                `,
            }}
        />
    )
}
