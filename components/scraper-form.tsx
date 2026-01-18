"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
import { motion } from "motion/react"
import { Turnstile } from "next-turnstile"
import { UrlInput } from "@/components/url-input"
import { ScrapeButton } from "@/components/scrape-button"
import { ResultDialog } from "@/components/result-dialog"
import { config } from "@/lib/config"
import { submitScrapeJob, pollJobUntilComplete, type ScrapeStatusResponse } from "@/server/api"

// Helper to normalize URL - adds https:// if missing
function normalizeUrl(url: string): string {
    let normalized = url.trim()

    // Remove any existing protocol
    normalized = normalized.replace(/^(https?:\/\/)?/, '')

    // Add https://
    return `https://${normalized}`
}

// Validate URL format (basic domain check)
function isValidUrl(url: string): boolean {
    const trimmed = url.trim()
    if (!trimmed) return false

    // Remove protocol if present for validation
    const withoutProtocol = trimmed.replace(/^(https?:\/\/)?/, '')

    // Basic domain pattern: something.something (e.g., google.com, sub.example.co.uk)
    const domainPattern = /^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)+(\/.*)?\s*$/
    return domainPattern.test(withoutProtocol)
}

export function ScraperForm() {
    const { resolvedTheme } = useTheme()
    const [url, setUrl] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)

    // Dialog state
    const [dialogOpen, setDialogOpen] = useState(false)
    const [isPolling, setIsPolling] = useState(false)
    const [result, setResult] = useState<ScrapeStatusResponse | null>(null)

    // Cache: store scraped results by normalized URL
    const [cache, setCache] = useState<Map<string, ScrapeStatusResponse>>(new Map())

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        if (!url) {
            setError("Please enter a URL")
            return
        }

        if (!isValidUrl(url)) {
            setError("Please enter a valid URL (e.g., example.com)")
            return
        }

        if (!turnstileToken) {
            setError("Please complete the verification")
            return
        }

        const normalizedUrl = normalizeUrl(url)

        // Check cache first - if we already have a completed result, show it
        const cachedResult = cache.get(normalizedUrl)
        if (cachedResult && cachedResult.status === "completed") {
            setResult(cachedResult)
            setDialogOpen(true)
            setIsPolling(false)
            return
        }

        setIsLoading(true)
        setDialogOpen(true)
        setIsPolling(true)
        setResult(null)

        try {
            // Normalize URL (add https://)
            const normalizedUrl = normalizeUrl(url)

            // Submit the scrape job
            const submitResponse = await submitScrapeJob(normalizedUrl, turnstileToken)
            console.log("POST Response:", submitResponse)  // Debug: see what's returned

            // Set initial pending state
            setResult({
                id: submitResponse.job_id,
                url: normalizedUrl,
                status: "pending",
            })

            // Poll until complete
            const finalResult = await pollJobUntilComplete(submitResponse.job_id, {
                interval: 2000,
                maxAttempts: 30,
                onProgress: (progressResult) => {
                    setResult(progressResult)
                },
            })

            setResult(finalResult)

            // Save to cache if completed successfully
            if (finalResult.status === "completed") {
                setCache(prev => new Map(prev).set(normalizedUrl, finalResult))
            }
        } catch (error) {
            console.error("Scrape error:", error)

            // Convert raw errors to user-friendly messages
            let errorMessage = "Something went wrong. Please try again."

            if (error instanceof Error) {
                const rawMessage = error.message.toLowerCase()

                if (rawMessage.includes("failed to fetch") || rawMessage.includes("network")) {
                    errorMessage = "Unable to connect to the server. Please check your internet connection."
                } else if (rawMessage.includes("timeout")) {
                    errorMessage = "The request took too long. Please try again."
                } else if (rawMessage.includes("404") || rawMessage.includes("not found")) {
                    errorMessage = "The page could not be found. Please check the URL."
                } else if (rawMessage.includes("403") || rawMessage.includes("forbidden")) {
                    errorMessage = "Access to this page is restricted."
                } else if (rawMessage.includes("500") || rawMessage.includes("internal server")) {
                    errorMessage = "Server error. Please try again later."
                } else if (rawMessage.includes("polling timeout")) {
                    errorMessage = "Scraping is taking longer than expected. Please try again."
                }
            }

            setResult({
                id: "",
                url: normalizeUrl(url),
                status: "failed",
                error: errorMessage,
            })
        } finally {
            setIsLoading(false)
            setIsPolling(false)
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-4">
                <div className="space-y-2">
                    <UrlInput value={url} onChange={setUrl} />
                    {error && (
                        <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-sm text-red-400 text-center"
                        >
                            {error}
                        </motion.p>
                    )}
                </div>

                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2"
                    initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={{ duration: 0.6, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
                >
                    <Turnstile
                        siteKey={config.turnstile.siteKey}
                        onVerify={(token: string) => setTurnstileToken(token)}
                        onError={() => setTurnstileToken(null)}
                        onExpire={() => setTurnstileToken(null)}
                        theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
                        size="flexible"
                    />

                    <ScrapeButton isLoading={isLoading} disabled={!turnstileToken} />
                </motion.div>
            </form>

            <ResultDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                result={result}
                isPolling={isPolling}
            />
        </>
    )
}
