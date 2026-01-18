// Environment configuration
// Centralized config for all environment variables

export const config = {
    // Cloudflare Turnstile
    turnstile: {
        siteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "",
        secretKey: process.env.TURNSTILE_SECRET_KEY || "",
    },

    // Backend API
    api: {
        baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080",
    },

    // App metadata
    app: {
        name: "Scraper",
        description: "Scrape any website with ease",
    },
} as const

// Type-safe config accessors
export const getTurnstileSiteKey = () => config.turnstile.siteKey
export const getApiBaseUrl = () => config.api.baseUrl
