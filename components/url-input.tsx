"use client"

import { motion } from "motion/react"
import { Input } from "@/components/ui/input"

interface UrlInputProps {
    value: string
    onChange: (value: string) => void
    placeholder?: string
}

export function UrlInput({ value, onChange, placeholder = "yourSite.com" }: UrlInputProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="flex overflow-hidden rounded-xl bg-zinc-100 dark:bg-white/5 ring-zinc-200 dark:ring-white/20 focus-within:ring-1 focus-within:ring-zinc-400 dark:focus-within:ring-white/50 border-[1.5px] border-zinc-200 dark:border-white/40 focus-within:border-zinc-400 dark:focus-within:border-white/40 backdrop-blur-sm transition-all duration-200 relative z-10"
        >
            <Input
                type="text"
                placeholder={placeholder}
                required
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full border-0 bg-transparent text-foreground placeholder:text-muted-foreground focus:ring-0 focus:border-transparent focus-visible:border-transparent focus:outline-none active:ring-0 active:outline-none focus-visible:ring-0 focus-visible:outline-none active:border-transparent focus-visible:ring-offset-0"
            />
        </motion.div>
    )
}
