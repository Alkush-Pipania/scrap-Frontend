"use client"

import { motion } from "motion/react"
import { Github, Linkedin, Twitter } from "lucide-react"

export function Footer() {
    return (
        <motion.footer
            className="fixed bottom-0 left-0 right-0 z-50 w-full border-t bg-background/95 backdrop-blur"
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        >
            <div className="container flex h-14 items-center justify-between mx-auto px-4">
                <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Scraper. All rights reserved.
                </p>

                <div className="flex items-center gap-4">
                    <a
                        href="https://x.com/alkushx"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <Twitter className="h-5 w-5" />
                        <span className="sr-only">Twitter / X</span>
                    </a>
                    <a
                        href="https://www.linkedin.com/in/alkushpipania/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <Linkedin className="h-5 w-5" />
                        <span className="sr-only">LinkedIn</span>
                    </a>
                    <a
                        href="https://github.com/Alkush-Pipania"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <Github className="h-5 w-5" />
                        <span className="sr-only">GitHub</span>
                    </a>
                </div>
            </div>
        </motion.footer>
    )
}
