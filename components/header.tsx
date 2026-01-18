"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { SunMediumIcon } from "@/components/Animatedicon/sun"
import { MoonIcon } from "@/components/Animatedicon/moon"

export function Header() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    // Avoid hydration mismatch
    useEffect(() => {
        setMounted(true)
    }, [])

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark")
    }

    return (
        <motion.header
            className="fixed top-0 left-0 right-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60"
            initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        >
            <div className="container flex h-14 items-center justify-between mx-auto px-4">
                <div className="flex items-center gap-6">
                    <a href="/" className="font-semibold text-lg">
                        Scraper
                    </a>
                </div>

                <nav className="flex items-center gap-4">
                    <a
                        href="/about"
                        className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        About
                    </a>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="cursor-pointer"
                    >
                        {mounted && (
                            theme === "dark" ? (
                                <SunMediumIcon size={20} />
                            ) : (
                                <MoonIcon size={20} />
                            )
                        )}
                        <span className="sr-only">Toggle theme</span>
                    </Button>
                </nav>
            </div>
        </motion.header>
    )
}
