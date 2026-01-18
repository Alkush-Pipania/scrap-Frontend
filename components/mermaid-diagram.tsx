"use client"

import { useEffect, useRef, useState } from "react"
import mermaid from "mermaid"
import { useTheme } from "next-themes"

interface MermaidDiagramProps {
    chart: string
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
    const ref = useRef<HTMLDivElement>(null)
    const { theme, resolvedTheme } = useTheme()
    const [isMounted, setIsMounted] = useState(false)
    const [init, setInit] = useState(false)

    useEffect(() => {
        setIsMounted(true)
    }, [])

    useEffect(() => {
        if (!init && isMounted) {
            mermaid.initialize({
                startOnLoad: false,
                theme: resolvedTheme === 'dark' ? 'dark' : 'base',
                securityLevel: 'loose',
                fontFamily: 'inherit',
                themeVariables: {
                    background: 'transparent',
                }
            })
            setInit(true)
        }
    }, [init, isMounted, resolvedTheme])

    useEffect(() => {
        if (isMounted && init && ref.current) {
            const render = async () => {
                // Ensure the chart string is clean
                if (!chart) return

                // Unique ID to avoid DOM conflicts
                const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`

                try {
                    // Reset content before rendering
                    if (ref.current) ref.current.innerHTML = ''

                    const { svg } = await mermaid.render(id, chart)
                    if (ref.current) {
                        ref.current.innerHTML = svg
                    }
                } catch (error) {
                    console.error("Mermaid render error:", error)
                    if (ref.current) {
                        // In production/light mode we want minimal error
                        ref.current.innerHTML = `<div class="text-xs text-red-500/50">Diagram render error</div>`
                        console.error(error)
                    }
                }
            }
            render()
        }
    }, [chart, theme, isMounted, init])

    if (!isMounted) return <div className="animate-pulse bg-zinc-100 dark:bg-white/5 h-64 rounded-xl w-full border border-zinc-200 dark:border-white/10" />

    return (
        <div
            ref={ref}
            className="w-full flex justify-center p-6 rounded-xl overflow-x-auto"
        />
    )
}
