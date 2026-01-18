import { config } from "@/lib/config"

// API endpoints
const ENDPOINTS = {
    submitJob: "/api/v1/scrape/",
    getJob: (jobId: string) => `/api/v1/scrape/${jobId}`,
} as const

// Types matching backend Go structs

export interface SubmitScrapeRequest {
    url: string
}

export interface ScrapedData {
    url: string
    title: string
    description: string
    image_url: string
    site_name: string
    content_text: string
    content_html: string
    author: string
    published_at: string
}

// Response from POST /api/v1/scrape/
export interface SubmitJobResponse {
    job_id: string
}

// Response from GET /api/v1/scrape/{id}
export interface ScrapeStatusResponse {
    id: string
    url: string
    status: "pending" | "processing" | "completed" | "failed"
    result?: ScrapedData
    error?: string
}

// API functions

export async function submitScrapeJob(url: string, turnstileToken: string): Promise<SubmitJobResponse> {
    const response = await fetch(`${config.api.baseUrl}${ENDPOINTS.submitJob}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Turnstile-Token": turnstileToken,
        },
        body: JSON.stringify({
            url,
        } as SubmitScrapeRequest),
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `Failed to submit job: ${response.statusText}`)
    }

    return response.json()
}

export async function getJobStatus(jobId: string): Promise<ScrapeStatusResponse> {
    const response = await fetch(`${config.api.baseUrl}${ENDPOINTS.getJob(jobId)}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    })

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `Failed to get job: ${response.statusText}`)
    }

    return response.json()
}

// Polling helper
export async function pollJobUntilComplete(
    jobId: string,
    options: {
        interval?: number
        maxAttempts?: number
        onProgress?: (result: ScrapeStatusResponse) => void
    } = {}
): Promise<ScrapeStatusResponse> {
    const { interval = 2000, maxAttempts = 30, onProgress } = options
    let attempts = 0

    while (attempts < maxAttempts) {
        const result = await getJobStatus(jobId)

        onProgress?.(result)

        if (result.status === "completed" || result.status === "failed") {
            return result
        }

        await new Promise((resolve) => setTimeout(resolve, interval))
        attempts++
    }

    throw new Error("Polling timeout: Job did not complete in time")
}
