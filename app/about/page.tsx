"use client"

import { motion } from "motion/react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MermaidDiagram } from "@/components/mermaid-diagram"
import { SpotlightBackground } from "@/components/spotlight-background"
import { Github } from "lucide-react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export default function AboutPage() {
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    // Define colors based on theme
    const isDark = !mounted || resolvedTheme === 'dark'
    const serviceFill = isDark ? '#000' : '#fff'
    const serviceStroke = isDark ? '#fff' : '#000'
    const textMain = isDark ? '#fff' : '#000'
    const textSub = isDark ? '#888' : '#666'

    // Dynamic diagram definition
    const diagram = `
graph TD
    %% Styling - Adaptive
    classDef service fill:${serviceFill},stroke:${serviceStroke},stroke-width:1px,color:${textMain},rx:8,ry:8
    classDef store fill:${isDark ? '#111' : '#f4f4f5'},stroke:${textSub},stroke-width:1px,color:${textSub},rx:4,ry:4
    classDef external fill:${isDark ? '#000' : '#fff'},stroke:${textSub},stroke-width:1px,stroke-dasharray:3 3,color:${textSub},rx:4,ry:4
    
    linkStyle default stroke:${textSub},stroke-width:1px,fill:none

    %% Nodes
    subgraph Core
        style Core fill:transparent,stroke:none

        API[API Server]:::service
        Worker[Background Worker]:::service
        
        MQ((RabbitMQ)):::store
        Cache[(Redis)]:::store
    end

    Target[🌐 Target Website]:::external

    %% Flow Relationships
    API -->|1. Job| MQ
    MQ -->|2. Consume| Worker
    
    Worker -->|3. Fetch| Target
    
    %% State Relationships (Dotted)
    API -.-|Status| Cache
    Worker -.-|Result| Cache

    %% Layout Hints
    Cache ~~~ MQ
`

    return (

        <main className="flex-1 pt-24 md:pt-32 pb-20 px-4 md:px-6 flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
            <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-start">

                {/* Diagram (Left on Desktop) */}
                <motion.section
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-black/5 overflow-hidden p-2 lg:p-4 order-2 lg:order-1 transition-colors"
                >
                    <MermaidDiagram chart={diagram} />
                </motion.section>

                {/* Text Content (Right on Desktop) */}
                <motion.section
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-8 text-left my-6 order-1 lg:order-2"
                >
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
                            Under the Hood
                        </h1>
                        <div className="prose prose-lg text-zinc-600 dark:text-muted-foreground leading-relaxed space-y-6">
                            <p>
                                The scraper is built in <strong className="text-zinc-900 dark:text-white">Go</strong> to handle high concurrency, capable of processing over
                                <strong className="text-zinc-900 dark:text-white"> 1 million requests</strong>. It leverages a distributed architecture with
                                <strong className="text-zinc-900 dark:text-white"> RabbitMQ</strong> for job queuing and <strong className="text-zinc-900 dark:text-white">Redis</strong> for state management and caching.
                            </p>
                            <p>
                                We use <strong className="text-zinc-900 dark:text-white">GoQuery</strong> for efficient DOM parsing and <strong className="text-zinc-900 dark:text-white">Go Readability</strong> for intelligent content extraction, ensuring fast and reliable results.
                            </p>
                        </div>
                    </div>

                    <div className="pt-2">
                        <Link
                            href="https://github.com/Alkush-Pipania/Scrapper"
                            target="_blank"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-white/5 dark:hover:bg-white/10 transition-colors border border-zinc-200 dark:border-white/10 text-sm font-medium group text-zinc-900 dark:text-white"
                        >
                            <Github className="h-5 w-5 text-zinc-600 group-hover:text-zinc-900 dark:text-white/70 dark:group-hover:text-white transition-colors" />
                            <span>View on GitHub</span>
                        </Link>
                    </div>
                </motion.section>

            </div>
        </main>
    )
}
