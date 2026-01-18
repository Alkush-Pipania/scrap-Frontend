"use client"

import { motion, AnimatePresence } from "motion/react"
import { Loader2, CheckCircle, XCircle, ExternalLink, Copy, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import type { ScrapeStatusResponse } from "@/server/api"

interface ResultDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    result: ScrapeStatusResponse | null
    isPolling: boolean
}

export function ResultDialog({ open, onOpenChange, result, isPolling }: ResultDialogProps) {
    const [copied, setCopied] = useState(false)

    const copyToClipboard = async (text: string) => {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    if (!open) return null

    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => !isPolling && onOpenChange(false)}
                        className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm dark:bg-black/50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 lg:p-8"
                    >
                        <div className="relative w-full max-w-3xl max-h-[80vh] mx-4 rounded-xl border border-zinc-200 dark:border-white/20 shadow-2xl flex flex-col overflow-hidden bg-background">

                            {/* Header */}
                            <div className="flex items-center justify-between p-4 md:p-6 border-b">
                                <h2 className="text-xl font-semibold flex items-center gap-2">
                                    {isPolling ? (
                                        <>
                                            <Loader2 className="h-5 w-5 animate-spin" />
                                            Scraping in progress...
                                        </>
                                    ) : result?.status === "completed" ? (
                                        <>
                                            <CheckCircle className="h-5 w-5 text-green-500" />
                                            Scrape Complete
                                        </>
                                    ) : result?.status === "failed" ? (
                                        <>
                                            <XCircle className="h-5 w-5 text-red-500" />
                                            Scrape Failed
                                        </>
                                    ) : (
                                        "Processing..."
                                    )}
                                </h2>

                                {!isPolling && (
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => onOpenChange(false)}
                                        className="cursor-pointer"
                                    >
                                        <X className="h-5 w-5" />
                                    </Button>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 overflow-y-auto p-4 md:p-6">
                                <AnimatePresence mode="wait">
                                    {isPolling && (
                                        <motion.div
                                            key="loading"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="flex flex-col items-center justify-center h-full min-h-[300px]"
                                        >
                                            <Loader2 className="h-16 w-16 animate-spin text-muted-foreground mb-6" />
                                            <p className="text-lg text-muted-foreground">
                                                Fetching content from {result?.url}...
                                            </p>
                                            <p className="text-sm text-muted-foreground/60 mt-2">
                                                Status: {result?.status || "pending"}
                                            </p>
                                        </motion.div>
                                    )}

                                    {!isPolling && result?.status === "failed" && (
                                        <motion.div
                                            key="error"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="bg-red-500/10 border border-red-500/20 rounded-lg p-6"
                                        >
                                            <p className="text-red-400 text-lg">{result.error || "An error occurred"}</p>
                                        </motion.div>
                                    )}

                                    {!isPolling && result?.status === "completed" && result.result && (
                                        <motion.div
                                            key="result"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="space-y-6"
                                        >
                                            {/* Title & Site */}
                                            <div className="space-y-2">
                                                <h3 className="text-2xl md:text-3xl font-bold">{result.result.title}</h3>
                                                {result.result.site_name && (
                                                    <p className="text-muted-foreground">{result.result.site_name}</p>
                                                )}
                                            </div>

                                            {/* Image */}
                                            {result.result.image_url && (
                                                <div className="rounded-xl overflow-hidden border">
                                                    <img
                                                        src={result.result.image_url}
                                                        alt={result.result.title}
                                                        className="w-full max-h-[400px] object-cover"
                                                    />
                                                </div>
                                            )}

                                            {/* Description */}
                                            {result.result.description && (
                                                <div className="bg-muted/50 rounded-xl p-6">
                                                    <p className="text-lg">{result.result.description}</p>
                                                </div>
                                            )}

                                            {/* Author & Date */}
                                            {(result.result.author || result.result.published_at) && (
                                                <div className="flex gap-6 text-muted-foreground">
                                                    {result.result.author && <span>By {result.result.author}</span>}
                                                    {result.result.published_at && <span>{result.result.published_at}</span>}
                                                </div>
                                            )}

                                            {/* Content */}
                                            {result.result.content_text && (
                                                <div className="space-y-3">
                                                    <div className="flex items-center justify-between">
                                                        <h4 className="text-lg font-semibold">Content</h4>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() => copyToClipboard(result.result!.content_text)}
                                                            className="cursor-pointer"
                                                        >
                                                            {copied ? (
                                                                <>
                                                                    <Check className="h-4 w-4 mr-2 text-green-500" />
                                                                    Copied!
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <Copy className="h-4 w-4 mr-2" />
                                                                    Copy
                                                                </>
                                                            )}
                                                        </Button>
                                                    </div>
                                                    <div className="bg-muted/50 rounded-xl p-6 max-h-[400px] overflow-y-auto">
                                                        <p className="whitespace-pre-wrap leading-relaxed">
                                                            {result.result.content_text}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            {/* URL */}
                                            <div className="flex items-center gap-3 pt-6 border-t">
                                                <ExternalLink className="h-5 w-5 text-muted-foreground" />
                                                <a
                                                    href={result.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-muted-foreground hover:text-foreground transition-colors"
                                                >
                                                    {result.url}
                                                </a>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
